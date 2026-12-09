---
title: "Location Pages SEO With AI: The QC That Actually Mattered"
seo_title: "Location Pages SEO With AI: 6 Checks From a Multi-Site Build"
seo_description: "Generating location pages with AI is easy; keeping them valid is hard. Six real defects we caught on a multi-site Next.js build: lengths, placeholders, 404s."
slug: location-pages-seo-ai
target_query: location pages seo
service: technical-seo
case_study: insurance-lead-gen-sites
status: published
published: 2026-12-15
updated: null
---

> **Short answer**
> - On a multi-site Next.js and Supabase platform (**19 lead-generation sites** from one template, plus the agency's client websites), generating location pages with an LLM was the easy part. Keeping them valid, renderable, and properly linked took six separate quality checks.
> - Schema-valid JSON still ships broken pages: our first real run produced a **64-character title** (over the 60-char limit), a **247-character meta description**, and a literal `"Since 20XX"` placeholder.
> - Real defects caught in production data included **~250 saved pages** with sections the renderer silently dropped, **~560 area-coverage pages** generated on city sites where that route returns 404 by design, and **~650 broken internal links** pointing to them.
> - As of November 2026, **1,233 of 1,914 URLs (64%)** were indexed and weekly impressions climbed from **533 to 6,271**—but organic clicks and leads were still near zero. Quality control prevents technical failure; it does not replace domain authority.

Most guides on **location pages SEO** with AI stop at generic advice: "add E-E-A-T, check similarity scores, and have a human review 5–10% of pages." That sounds reasonable until you actually run a multi-site pipeline and watch an LLM pass JSON schema validation while quietly breaking titles, links, and entire routes.

Between September and November 2026, I worked on a shared Next.js and Supabase platform for a US marketing agency: **19 lead-generation sites** rendered from one template, plus the websites it builds for its clients. We generated location, area, and policy pages with AI. Here are the six concrete failure modes we hit—with the real counts—and the checks we added for each.

## Why isn't JSON schema validation enough for AI location pages?

Every generation pipeline starts with a JSON schema so the model returns fields the frontend expects. Our first lesson was that **valid JSON does not mean a valid page**.

On the very first real run of the client-site location page generator (23 September 2026), the model returned clean JSON that passed structural checks—and contained three defects we would never want indexed:

- A `meta_title` of **64 characters** (against a 60-character cap).
- A `meta_description` of **247 characters** (against a 140–160 character target).
- A literal placeholder string, **`"...Since 20XX"`**, in the intro title and tagline.

Fixing this required a **validate-and-correct loop** that checks content rules on top of JSON structure:

1. Generate one section at a time (location landing, home, and about pages).
2. Run a strict validator that enforces character bounds, rejects placeholder patterns (`20XX`, `TBD`, `lorem ipsum`), and checks every field the renderer expects.
3. If validation fails, send the model its own output with the exact faults named and allow a bounded number of correction retries.
4. If retries are exhausted, **throw an error and write nothing**—never save a `null` or half-broken section.

We also allowed truly optional fields to remain blank rather than forcing the model to invent filler, which cut wasted correction round trips on the self-hosted open-weight model that generated some of the pages.

The same day, we relaxed the length ceilings to what that model could actually hit: titles to 70 characters, descriptions to 240 with no floor, because it almost never landed in 140–160 and every rejection cost another slow round trip. The 247-character description still fails.

## Check 1: Keep your validator at least as strict as your renderer

In October 2026, an audit of saved content on the lead-generation sites turned up **about 250 pages across 17 sites** containing sections that were saved in Supabase—and silently dropped by the Next.js renderer because their shape did not match what the UI component expected.

Two weaknesses in the generator's Ajv check let this through: it ran with `strict: false`, so a misspelled schema keyword was silently ignored, and the compiled schema was cached for the life of the process, so an edited schema was not used until a restart. We switched on strict mode, recompiled when the schema changed, and narrowed the page writers' schemas to **exactly the section shapes the renderer can show**—verified against **~25,700 saved sections** with 0 differences between the two rules.

On the client-site template, we also made a missing location section render as missing and log a setup gap, instead of failing the whole site build or silently substituting agency-wide homepage copy on a city page.

## Check 2: Never generate pages for routes the site disables

Not every site in a multi-site network has the same URL structure. Sixteen of the 19 sites were single-city sites; three were statewide.

On the 16 city sites, area-coverage routes return **404 by design**. The generator did not know that. It had already created **about 560 area-coverage pages** on city sites along with **about 650 internal links** pointing to them. Worse, a planned rerun was about to generate another **~895 dead pages**—roughly half the run's AI time and cost spent producing 404s.

> **Tip:** Before running a batch generator, check the site's route config (city vs statewide, enabled page types) and filter the job queue first. Never rely on the model or a post-hoc crawl to catch disabled routes.

## Check 3: Guard every internal link before saving

LLMs invent plausible URLs. In AI-written blog posts on the client sites, generated links failed in four predictable ways:

- Uppercase characters in slugs (`/Auto-Insurance` instead of `/auto-insurance`).
- Missing or doubled leading slashes.
- State-suffixed policy slugs that did not exist on that domain.
- Completely invented pages that sounded right for the niche.

We added a deterministic **link guard** backed by **50 fixture assertions**. For every link in generated markdown, it resolves against the site's published blog and policy slugs: known variants are normalized to the canonical URL, and invented targets are unwrapped back to plain text so a made-up link is never saved. On the test run after shipping the guard, **8 of 8** internal links returned HTTP 200.

For existing pages already in the database, we wrote a repair script that runs in **dry-run mode by default**, takes a backup before writing, and supports a restore mode if anything looks off.

## Check 4: Catch leftover markdown and broken formatting

Even when sections are supposed to be plain text or clean HTML, models leak raw markdown (`**bold**`, `###` headings, `- ` list lines) into fields that don't parse it.

On 19 October 2026, a production dry-run scan of **about 480 published blog posts** found **about 40 repair candidates** showing literal markdown. The dry run wrote nothing; an apply run refuses to start without writing a backup of every candidate first.

## Check 5: Lock concurrency and add redirects when URLs change

Two operational problems surfaced after generation:

- **Duplicate runs colliding**: Dozens of identical policy-page runs could race on one location and insert duplicate slugs. We added claim columns so only one generation run can process a location at a time, and scoped policy-link rewrites so they only touch sections that actually link to a changed page.
- **Renamed URLs losing equity**: When we cleaned up city-suffixed policy slugs (1 October 2026), **about 170 old suffixed URLs** that Google had indexed were returning 404. We added permanent (301) redirects from each to the page it was meant to reach. Pages whose old addresses had never been public were simply renamed.

## Check 6: Inspect indexing by page type, not just site totals

To measure what actually made it into Google, we ran the URL Inspection API against every URL in the sitemaps on 9 November 2026. Out of **1,914 URLs**, **1,233 (64%)** were indexed. By the week to 13 November, weekly impressions had grown from **533 to 6,271**, and by 15 November 27 of 142 tracked keywords ranked on page 1.

Breaking indexing down by page type told a much clearer story than the site average:

| Page type | Indexed rate (Nov 2026 snapshot) |
|---|---|
| Blogs | 71% |
| Service areas | 64% |
| Glossary | 58% |
| Guides | 57% |
| Coverage pages | 54% |
| Tools | 49% |

We also found **4 sites** that looked nearly absent from Google—not because the pages were broken, but because of stale Google records. On 13 November 2026 we added hourly IndexNow pings for changed pages, so Bing hears about updates within the hour instead of waiting to re-read a sitemap.

> **Note:** Be honest about what technical QC can and cannot do. In mid-November 2026, despite 1,233 indexed pages and 6,271 weekly impressions, **organic clicks and real leads from Google were still near zero** across these sites. Clean location pages get you into the index without self-inflicted penalties, but ranking on page 1 for commercial local terms still requires domain authority, local proof, and time.

## A practical checklist before you generate AI location pages

1. **Enforce bounds and ban placeholders** in a validate-and-correct loop—throw on exhaustion instead of writing `null`.
2. **Validate against the exact schema the renderer consumes**, and fail gracefully if a section is missing.
3. **Filter the generation queue by enabled routes** so city sites never generate statewide-only URLs.
4. **Normalize or unwrap every generated internal link** against a canonical route list.
5. **Run repair scripts dry-run first**, with a backup written before any change.
6. **Track indexing by page type** via URL Inspection rather than assuming a submitted sitemap means every page is live.

## Building or cleaning up programmatic location pages?

If you are scaling local SEO pages across one domain or twenty, the difference between an indexed asset and a maintenance headache is the validation pipeline around the model. My [technical SEO service](/services/technical-seo) covers Next.js rendering, structured data, link hygiene, and indexing diagnostics.

You can read more about this platform in the [multi-site lead-gen case study](/work/insurance-lead-gen-sites), or see how we fixed [Google seeing an empty React page](/blog/react-js-seo-empty-page) and [a theme rebuild that took Lighthouse from 60 to 98](/blog/beaver-builder-to-custom-theme). If your location pages aren't indexing—or your AI pipeline is shipping quiet defects—[get in touch](/contact).
