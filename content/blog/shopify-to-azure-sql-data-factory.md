---
title: "Shopify to Azure SQL: A Production ADF Pipeline"
seo_title: "Shopify to Azure SQL with Data Factory: A Production Guide"
seo_description: "Load Shopify into Azure SQL with Data Factory: Link-header paging, a 2-per-second request pace, a watermark table, and GraphQL for what REST doesn't return."
slug: shopify-to-azure-sql-data-factory
target_query: shopify to azure sql
service: data-engineering
case_study: shopify-retail-data-warehouse
status: published
published: 2026-12-08
updated: 2026-12-12
---

> **Short answer**
> - Azure Data Factory can load Shopify into Azure SQL without a paid connector: a REST copy that follows Shopify's `Link` headers, one request every 0.5 seconds, and a watermark table so each night loads only what changed.
> - Shopify's REST API doesn't return everything. Incoming stock comes only from GraphQL, and so does the order-change history that explains gift-card refunds.
> - Data Factory creates text columns as `nvarchar(max)`, which you can't index. Resize them to the lengths you measure, and give product tags their own table.
> - Split long load procedures into logged steps (ours went from over two hours to about 30 minutes). Alert on failed runs, but watch the alert's own price: Azure bills about $0.10 per monitored time series, and our first rule, split by every pipeline, activity and failure type, came to roughly 290,000 series. The rule form estimated it at about $29,000 a month before we saved it; we cut it to about $5, and it never billed.

I built this pipeline for a US children's clothing brand that sells through 10+ shops, online and wholesale. Shopify ran the shops and the website. Apparel Magic ran the warehouse. Neither system agreed with the other, and the team was putting reports together by hand. This post covers the Shopify half (the warehouse half is in [ApparelMagic API to SQL](/blog/apparelmagic-api-to-sql)): how the data gets into Azure SQL, where the REST API falls short, and what I would set up the same way again.

## What does a Shopify to Azure SQL pipeline look like?

There are four layers, and each one does one job:

1. **Extract.** Data Factory copy activities call the Shopify Admin API and write the raw JSON to Blob storage. Keeping the raw response means you can reload a table without calling Shopify again.
2. **Flatten.** Data flows turn the nested JSON (orders, line items, refunds, fulfillments, transactions) into flat base tables in Azure SQL. Shopify tables and Apparel Magic tables sit side by side, each with its own prefix.
3. **Model.** Stored procedures build the reporting tables from the base tables, including rules for which warehouses and shop locations count as stock in each system.
4. **Report.** Views feed Power BI, including stock valued at cost, retail and wholesale price for each location.

A parent pipeline runs a `ForEach` over the list of tables and then refreshes the views. Each table has its own child pipeline, so you can rerun one endpoint on its own.

## How do you page through the Shopify REST API in Data Factory?

Shopify's REST API returns at most 250 records per call and pages with cursors in the `Link` response header, not with page numbers. Data Factory's REST source supports that format (RFC 5988) out of the box, so you switch it on instead of building a loop:

```json
"source": {
  "type": "RestSource",
  "requestMethod": "GET",
  "requestInterval": "00.00:00:00.500",
  "httpRequestTimeout": "00:01:40",
  "paginationRules": { "supportRFC5988": "true" }
}
```

The relative URL is built from pipeline parameters. For orders it asks for the largest page, includes every status (by default, Shopify only returns open orders), and adds `updated_at_min` when there is a previous load to continue from:

```text
@concat(
  pipeline().parameters.endpoint,
  '?limit=250',
  '&status=any',
  if(equals(pipeline().parameters.updated_at, null), '',
     concat('&updated_at_min=',
            formatDateTime(pipeline().parameters.updated_at, 'yyyy-MM-ddTHH:mm:ss')))
)
```

> **Tip:** Write the raw pages to storage first and flatten them in a second step. When a data flow mapping is wrong, you fix it and rerun from storage instead of paging through every order again.

## Shopify API rate limits in Data Factory

Shopify's REST Admin API gives each app a bucket of 40 requests per store that drains at 2 requests a second on a standard plan. Go over it and you get `429 Too Many Requests` with a `Retry-After` header. The `requestInterval` of 0.5 seconds above is exactly the drain rate, so a long copy never empties the bucket.

The GraphQL calls run as Web activities, and those have their own retry policy: two retries, 30 seconds apart. GraphQL limits work differently: they are based on query cost, not request count. So test a parallel loop (we ran up to 15 locations at once) against your own store before trusting it.

## Incremental loads with a load-control table

Reloading every order every night gets slower each month. Instead, one small table holds a timestamp per table, and the pipeline reads it before each load:

```sql
-- 1. Lookup: when did this table last load?
SELECT updated_at FROM load_watermark WHERE table_name = @table_name;

-- 2. The child pipeline gets updated_at and passes it as updated_at_min.

-- 3. After a successful copy, move the watermark forward.
UPDATE load_watermark
SET updated_at = FORMAT(GETUTCDATE(), 'yyyy-MM-ddTHH:mm:ss') + 'Z'
WHERE table_name = @table_name;
```

In Data Factory this is a Lookup, then a Switch on the table name that calls the right child pipeline with `updated_at`, then a stored-procedure activity. The watermark only moves after the copy succeeds, so a failed night is picked up again the next night.

> **Warning:** Our procedure stamps the time it runs, which is after the copy finishes. A record changed in Shopify while the copy was running could fall between the two. The safer version sets a variable to `utcnow()` before the copy starts and passes that to the procedure. Re-reading a few minutes of orders costs nothing; missing one costs a reconciliation.

Weekly full-sync pipelines sit next to the incremental ones. They catch anything an incremental window missed. Keep them simple: on the Apparel Magic side we had to switch the order and invoice full syncs off, because a truncate followed by a data flow that ran out of memory left Saturday's data half-loaded.

## REST vs GraphQL: what Shopify's REST API doesn't return

Shopify now calls its REST Admin API legacy, and the data shows why. Two gaps changed this project.

**Incoming inventory.** The REST `inventory_levels` endpoint returns one quantity per item and location: `available`. Stock on its way to a shop is not in it. That only exists in GraphQL, where an inventory level has named quantities (the whole inventory model is in [Shopify inventory API: reading incoming stock](/blog/shopify-inventory-api-incoming)):

```graphql
query getInventoryLevels($locationId: ID!, $first: Int!, $after: String) {
  location(id: $locationId) {
    inventoryLevels(first: $first, after: $after) {
      pageInfo { hasNextPage endCursor }
      edges { node {
        quantities(names: ["available", "incoming", "committed"]) { name quantity }
        item { id sku tracked }
      } }
    }
  }
}
```

GraphQL pages with a cursor in the response body, not in a header, so the REST pagination switch doesn't help here. The inventory pipeline gets every location first, then runs a child pipeline per location. That child pipeline is an `Until` loop: post the query, save the response to storage, read `hasNextPage` and `endCursor`, and repeat. A data flow then truncates the inventory table and reloads it from the GraphQL quantities, and the staged files are deleted at the end. Check that the delete really happened: one week our per-file delete reported success, left several thousand old files behind, and the next load read them again as duplicate stock. Clearing the whole folder is safer than deleting file by file.

**Order changes and gift cards.** Monthly sales in the warehouse were close to Shopify's own reports but never exact, and single days were further off. Shopify dates each line of an edited, exchanged or refunded order by when it happened, and refunds paid onto gift cards didn't always appear in REST. The only full record of both is the order-change history, which REST doesn't expose. That story has [its own post](/blog/shopify-sales-dont-match-warehouse), so here is the lesson for the pipeline: if your numbers have to match Shopify's reports, plan for GraphQL from day one.

## Why do Data Factory's nvarchar(max) columns slow down Shopify reports?

When the copy activity creates the target table for you, every text column becomes `nvarchar(max)`. SQL Server can't use those as index keys, so every filter on vendor, product type or size scans the whole table. The type's limits, and how a pipeline can quietly undo a resize, are in [nvarchar(max) can't be an index key](/blog/nvarchar-max-azure-data-factory).

Before adding indexes to the main product view, I checked every column it used. Almost half were `max` types and couldn't be indexed. The fix is to measure what each column actually holds and resize it with headroom. If a column's longest value today is 40 characters, `nvarchar(128)` is plenty and indexable:

```sql
SELECT MAX(LEN(product_type)) AS max_len,
       AVG(CAST(LEN(product_type) AS float)) AS avg_len
FROM shopify_products;
```

Product tags needed more than a resize. A product can carry 40 tags, the longest tags value ran past 750 characters, and the two systems store tags differently: Shopify as one comma-separated string, Apparel Magic as JSON. So tags moved into their own table, one row per tag, indexed both ways:

```sql
CREATE TABLE product_tags (
  id         bigint IDENTITY PRIMARY KEY,
  source     nvarchar(20)  NOT NULL,   -- 'Shopify' or 'ApparelMagic'
  product_id bigint        NOT NULL,
  tag_name   nvarchar(100) NOT NULL,
  CONSTRAINT uq_product_tag UNIQUE (source, product_id, tag_name)
);
CREATE INDEX ix_tags_by_tag     ON product_tags (tag_name, source) INCLUDE (product_id);
CREATE INDEX ix_tags_by_product ON product_tags (source, product_id) INCLUDE (tag_name);

-- Shopify: comma-separated string
INSERT INTO product_tags (source, product_id, tag_name)
SELECT DISTINCT 'Shopify', p.id, LTRIM(RTRIM(value))
FROM shopify_products p CROSS APPLY STRING_SPLIT(p.tags, ',')
WHERE LTRIM(RTRIM(value)) <> '';

-- Apparel Magic: JSON array of {"text": ...}
INSERT INTO product_tags (source, product_id, tag_name)
SELECT DISTINCT 'ApparelMagic', a.product_id, JSON_VALUE(j.value, '$.text')
FROM am_products a CROSS APPLY OPENJSON(a.tags) j
WHERE ISJSON(a.tags) = 1 AND JSON_VALUE(j.value, '$.text') <> '';
```

## Splitting a slow load procedure

One stored procedure built the main reporting table. It loaded products, sales, refunds, tags, vendors and pricing in one go. It started at 30 minutes. Then it took 40 minutes, then an hour. After one more requested change added a table or two, one run was still going after more than two hours.

The fix was to stop doing everything at once. We split it into steps, and kept adding steps as new requests came in. One base table holds the core product and sales rows, and 19 smaller procedures each fill in one or two things: first the Apparel Magic and Shopify base rows, then gift cards and locations, then stock and the remaining details. Each step writes a log row when it finishes:

```sql
INSERT INTO proc_step_log (procedure_name, step_name, message, execution_time_ms, rows_affected, created_at)
VALUES ('refresh_product_info', 'STEP_2_SHOPIFY_BASE', 'Shopify base rows inserted',
        DATEDIFF(MILLISECOND, @step_start, GETUTCDATE()), @rows, GETUTCDATE());
```

The whole load now runs in about 30 minutes. When it does slow down, the log shows which step to look at.

> **Note:** You can't step through a stored procedure while Data Factory runs it. A log table is the only way to see how far a two-hour run got before it failed.

## The failure alert Azure priced at $29,000 a month

When we needed to hear about failed loads before the client did, I set up one Azure Monitor alert on failed activity runs and split it by every pipeline, activity and failure type, so the email would say exactly what broke. Azure bills metric alerts at about $0.10 per time series a month, and that split made one rule into roughly 290,000 series. The estimate on the rule form, shown before the rule was saved, was about $29,000 a month.

One series covering the whole factory showed $0.10 a month. The next morning two failure emails arrived and neither said which pipeline had failed, so I split the rule by pipeline name only: about $5 a month. The expensive version never billed. Check the estimate on the alert form before you save it, and split by as few dimensions as you need to act. The meter and the cheaper monitoring that replaced most of it are in [Azure Data Factory pricing: why alerts cost more than pipelines](/blog/azure-data-factory-pricing).

A failure alert also can't see a run that succeeds with nothing in it. The stock snapshot came in empty one night and no email went out, so a small daily check now emails the team when today's snapshot has fewer than 10 rows.

## When is a paid Shopify to Azure SQL connector enough?

Most results for this search are connector landing pages, and for many stores a connector is the right answer. Check three things before you build:

| Question | Connector is fine if… | Build it if… |
|---|---|---|
| Which data? | Orders, customers and products are enough | You need incoming stock, order-change history or other GraphQL-only fields |
| Which systems? | Shopify is the only source | You must join Shopify to a warehouse or ERP system and stop double counting |
| Must it match Shopify's reports? | Close is good enough | Finance reconciles to the cent, gift cards and refunds included |

This brand needed the right-hand column on all three, so a custom Data Factory pipeline paid for itself. If you're in the left-hand column, buy the connector. Then compare one month of its numbers against Shopify's own sales report before you trust it.

## Work with me

I build Shopify, ERP and warehouse pipelines on Azure that finance can reconcile against the source system. See my [data engineering service](/services/data-engineering) and the [full case study for this children's clothing brand](/work/shopify-retail-data-warehouse). If your Shopify numbers and your warehouse numbers don't match, send me what you have and we'll find out why.
