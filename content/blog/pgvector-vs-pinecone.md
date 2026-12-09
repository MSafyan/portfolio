---
title: "pgvector vs Pinecone: Namespaces, Embeddings, and What Broke"
seo_title: "pgvector vs Pinecone: Namespaces, Embeddings, and Tradeoffs"
seo_description: "Choosing pgvector vs Pinecone? Lessons from a 6-namespace Pinecone matching app: why whole-profile embeddings score ~90, delete gaps, and when Postgres wins."
slug: pgvector-vs-pinecone
target_query: pgvector vs pinecone
service: ai-integration
case_study: wesion-ai-matching
status: published
published: 2026-12-18
updated: null
---

> **Short answer**
> - If you already run PostgreSQL and have under a few million vectors, **pgvector** usually wins: you get transactional deletes (useful for GDPR erasure), SQL joins with user metadata, and one less database to sync.
> - **Pinecone** makes sense when you want a managed vector service isolated from your primary database—and its **namespaces** let you store multiple vectors for the same `user-<id>` without inventing composite IDs.
> - On a community matching app using Pinecone (`text-embedding-3-small`, 1,536 dims), **embedding whole profiles failed**: one member's top 20 matches on staging all clustered around **~89/100** (88–96), most likely because of shared template wording. Embedding extracted keywords and attributes in separate namespaces pulled scores off that ceiling (keywords: ~65–76), leaving room to tell people apart.
> - Running 6 namespaces per user created real operational traps: 6 sequential embedding calls per save, silent partial writes, 3 never-queried namespaces, and account deletes that have to reach every namespace.

Most **pgvector vs Pinecone** comparisons benchmark million-vector latency charts that almost no early-stage product will ever hit. In practice, the decision rarely comes down to millisecond query speed. It comes down to **how you structure embeddings per record, how you keep vectors in sync with your main database, and what happens when a user deletes their account**.

Here is what we learned running a multi-namespace Pinecone architecture in production for a community and mentoring app—including why whole-profile embeddings piled up near 90, the operational bugs we hit across six namespaces, and when I would choose `pgvector` instead.

## Why did whole-profile embeddings all score ~90?

Before picking a vector database, you have to get the embeddings right—neither `pgvector` nor Pinecone can rescue flat similarity scores.

In this app, members answer a 10-question assessment formatted with shared prefixes (`I NEED HELP WITH:`, `I CAN HELP WITH:`, `I CAN TEACH:`) and ratings (`(rated n/5)`). When we embedded that full formatted profile (`text-embedding-3-small`, 1,536 dimensions) and queried one member's top 20 matches in staging (December 2025), **every single score piled up at the top**:

| Namespace | Mean top-20 score (×100, rounded) | Spread (×100, rounded) | What happened |
|---|---|---|---|
| `profiles` (full formatted answers) | ~89 | 88–96 | Shared template prefixes and filler words likely made everyone look similar |
| `values` | ~78 | 43–100 | Exact 100s, likely from single-choice answers many members shared |
| `keywords` (extracted) | ~68 | 65–76 | Off the ceiling, slightly wider band |
| `strengths` (extracted) | ~60 | 56–74 | Lower, wider band |
| `interests` (extracted) | ~49 | 44–60 | Lower, wider band |
| `weaknesses` (extracted) | ~38 | 36–44 | Lowest band |

An automated experiment script actually recommended *"use `profiles`, highest average ~88"*—the exact opposite of what you want in a ranking system. When everyone scores between 88 and 96, your similarity score has almost no discriminative power.

The fix was an LLM extraction step before embedding: pull out 5 strengths, 3 weaknesses, 3 interests, 3 values, a short summary, and 30–40 clean keywords (`"I like cricket"` → `"cricket"`), stripping out pronouns and template boilerplate. The same rule applied to video transcripts: extract keywords first rather than embedding raw transcripts.

## How the 6-namespace Pinecone pattern works

A Pinecone vector index stores **one dense vector per record ID** inside a namespace. Pinecone's own docs suggest namespaces for multitenancy (one namespace per customer). We used namespaces differently—**one namespace per attribute**, reusing the exact same ID (`user-<id>`) in each:

- `profiles`
- `strengths`
- `weaknesses`
- `interests`
- `values`
- `keywords`

Across the wider platform, we also split data types into four separate Pinecone indexes (coach videos, user profiles, chatbot knowledge base, and user postings).

The upside of namespace-per-attribute is clean cross-attribute queries: you can take a member's weaknesses vector and query the `strengths` namespace directly to find complementary mentors, or fetch `user-42` from `keywords` without metadata filters. (The matching formula itself is covered in [Matching People by What They Lack, Not What They Share](/blog/complementary-matching-embeddings).)

## Four operational traps we hit with Pinecone namespaces

Splitting one user across six namespaces solved the query design—and introduced four maintenance headaches that would have been simpler in Postgres:

1. **Six sequential embedding calls per save**: Writing a member profile ran six OpenAI embedding calls one after another instead of batching them.
2. **Silent partial writes**: If any attribute upsert failed, the fallback path silently wrote only the `profiles` namespace. That user looked "saved" in the app, but disappeared from complementary matching.
3. **Three namespaces written on every save, never queried**: A grep of production code showed `weaknesses`, `interests`, and `values` were embedded and upserted on every profile update, yet production matching only queried `keywords`, `strengths`, and `profiles` (re-embedding weakness text from `profiles` metadata at query time).
4. **Deletes have to cover every namespace**: Because `user-<id>` lived in six namespaces, a delete aimed only at the default namespace leaves all six copies behind. So account deletion needs its own method that deletes from the default namespace and then loops through every attribute namespace, with per-namespace error handling:

```ts
const ATTRIBUTE_NAMESPACES = [
  "profiles",
  "strengths",
  "weaknesses",
  "interests",
  "values",
  "keywords",
];

async function deleteUserVectors(index: PineconeIndex, userId: string) {
  const vectorId = `user-${userId}`;
  await index.deleteOne(vectorId); // default namespace
  for (const ns of ATTRIBUTE_NAMESPACES) {
    try {
      await index.namespace(ns).deleteOne(vectorId);
    } catch (err) {
      logger.warn({ userId, namespace: ns, err }, "Vector delete failed");
    }
  }
}
```

> **Warning:** In Pinecone, changing embedding dimensions (for example, moving from `text-embedding-3-small` at 1,536 dims to `text-embedding-3-large` at its default 3,072) requires creating a **brand-new index** and re-ingesting every namespace. Plan your re-indexing script before you lock the schema.

## pgvector vs Pinecone: when should you pick each?

If I were starting a similar matching or RAG feature today, here is how I would decide between `pgvector` and Pinecone:

| Factor | Choose `pgvector` (Postgres) | Choose Pinecone |
|---|---|---|
| **Multiple vectors per user** | One row with multiple `vector(1536)` columns (or a child table with `ON DELETE CASCADE`) | One namespace per attribute with shared `user-<id>`, or composite IDs |
| **GDPR & account deletion** | **Single `DELETE` inside a SQL transaction**—no second store to leave orphan vectors in | Must loop across every namespace and handle partial failures |
| **Filtering & joins** | Full SQL joins (active status, subscription tier, blocked users, location) | Metadata filters only; relational state must be synced into metadata |
| **Scale & ops** | Great up to millions of rows on a tuned Postgres instance (HNSW index) | Purpose-built for very large scale, high QPS, or teams separating vector infra |
| **Cost & moving parts** | Zero extra infrastructure if you already run Postgres/Supabase | Separate managed service, API keys, and sync pipeline to monitor |

**Rule of thumb**: Start with **`pgvector`** if your app already uses PostgreSQL and your vector count is in the thousands or low millions. Transactional deletes and real SQL joins eliminate an entire class of sync bugs. Move to **Pinecone** when vector workload isolation, multi-million-scale latency, or dedicated search infrastructure becomes a real bottleneck—not on day one.

## Designing an AI search or matching backend?

Getting vector search right is mostly data modeling (what you embed, how you keep it in sync, and how you clean it up) and only partly picking the store. My [AI integration service](/services/ai-integration) covers embedding pipelines, hybrid/complementary matching, and production architecture on both `pgvector` and Pinecone.

You can read the full build in the [AI member-matching case study](/work/wesion-ai-matching) and the scoring breakdown in [Matching People by What They Lack](/blog/complementary-matching-embeddings). If your embeddings are returning flat scores or your vector sync is drifting, [get in touch](/contact).
