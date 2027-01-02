# Next tasks

Backlog for muhammadsafyan.com, in priority order. Tick items off here and record the change in
that day's log. Current setup: [../refined/seo-and-analytics.md](../refined/seo-and-analytics.md) and
[../refined/design.md](../refined/design.md).

## 0. After the redesign (published 2027-01-01)

Safyan:

- [ ] Send a real test message from `/contact` and check it arrives. Only the error messages were tested.
- [ ] AI video on YouTube: replace the thumbnail. It says "AI bill cut by 95%", which has no proof behind it. Check
      whether the video says it too.
- [ ] Optional: send star ratings and dates for the five reviews (Upwork, Fiverr), to show beside each name.
- [ ] Decide whether The Gala and Helpicon should show their public home pages (the work there was mainly back end) or a
      drawing instead.

Claude:

- [ ] Check the 2 Jan interaction layer in Safari (Mac and iPhone) and Firefox; only Chrome was tested.
- [ ] Run Lighthouse on production for the eight pages measured locally, and record it in `seo-and-analytics.md`.
- [ ] Open all 41 sitemap pages on production once (8 were checked after publishing).
- [ ] Around 15 Jan: compare `cta_click`, `generate_lead` and time on page with December in GA, and watch Clarity
      recordings of the new homepage. `footer-panel` changed meaning on 1 Jan.
- [ ] Around 15 Jan: Search Console check that rankings held. Titles, headings and schema did not change.
- [ ] The BrickDistrict chart stops at 7 Dec. At the next monthly refresh, decide whether to extend it past the peak.
- [ ] Re-capture the Tarmac Tailors cover when its own redesign is live (brief:
      `~/dev/_me/tarmactailors/web/knowledge-base/plans/homepage-redesign.md`).

## 1. Get found under the name (owner: Safyan)

- [x] LinkedIn: Contact info → Website (type Portfolio) and a Featured link card — 2026-11-20.
- [x] GitHub: website field, bio, profile README with a banner and case-study cards linking the
      site (`MSafyan/MSafyan`) — 2026-11-20.
- [x] Upwork: **no link in profile text** (Upwork forbids outside links and contact details);
      clients reach the site through the linked GitHub account — decided 2026-11-20.
- [ ] CV PDF and email signature. Re-export the CV first: it still has the contractor 50+ pipelines,
      CVR from 2022 and Wesion "Present" (correct: about 10, Feb 2023, ended Aug 2026).
- [ ] LinkedIn Wesion entry: end Aug 2026 (shows "May 2023 – Present"); settle Apr vs May 2023.
- [ ] GitHub: pin the `portfolio` repo; add LinkedIn under Social accounts.
- [ ] GitHub README "Recent writing" is static — refresh it as posts release.
- [ ] Make the six YouTube walkthroughs **public** (unlisted videos are not searchable) and link the
      matching case study in each description. Registry: `~/dev/_me/acquisition/upwork/knowledge-base/videos/`.
- [ ] BrickDistrict backlink: run the bd-theme prompt (portfolio link on `/site-credits/`, GA4
      `designer_portfolio_click`; making the page indexable needs Shawn's OK).
- [ ] Ask The Gala and CVR for a "built by" credit linking to the site.

## 2. Blog: problem-solution articles (highest ranking value)

Plan, researched topic list and on-page checklist: **[blog-plan.md](blog-plan.md)**.

- [x] Build `/blog` (index, post page, BlogPosting + BreadcrumbList schema, sitemap with lastmod, OG images) — 2026-11-17. RSS still to do.
- [ ] Confirm with each named client that a deeper write-up is fine, or write it anonymously.
- [~] 15 posts written: 8 live (17–21 Nov), 5 scheduled 24 Nov – 8 Dec, 2 Gala posts held (see blog-plan.md).
- [x] Research folder per post and per idea (`drafts/blog/sources/`, git-ignored); 36 ideas, 31 unwritten
      (18 strong) — `sources/ideas/IDEAS.md` — 2026-11-21.
- [ ] Confirm the proposed schedule from 11 Dec in blog-plan.md, then draft that batch.
- [ ] 8 Dec, once `shopify-to-azure-sql-data-factory` is live: link it from the nvarchar post's
      "Why Azure Data Factory creates nvarchar(max) columns" section (the other ADF links were added 2026-11-28).
- [x] The five 21 Nov posts indexed (URL inspection, 2026-11-28).
- [ ] Add the 21 Nov posts' targets to SE Ranking Rank Tracker.
- [ ] Request indexing for the 24 and 27 Nov posts (missing from the sitemap until 2026-11-28).
- [ ] Open questions in each post's `sources/<slug>/README.md` (UKG Premium Pay before 27 Nov; Shopify
      diagram shows a real order number; "95% cheaper" on the Wesion case study is unbacked).
- [ ] Weekly: Search Console → which posts get impressions; Request indexing on each release day.
      `/blog/beaver-builder-to-custom-theme` indexed 2026-11-20. Index state per page: the dashboard, step 1.

## 2b. Rankings and distribution (from 2026-12-14)

- [ ] Wed 16 Dec: check `laravel-generate-migrations-existing-database` impressions. They fell to about 1 a
      day on 12–13 Dec after the 9 Dec edit. If still near zero, check URL inspection, then decide whether to
      roll the edit back.
- [ ] nvarchar post to page 1: "nvarchar(max)" in the title and H1, the length answer in the first paragraph,
      links to it from the ADF posts ("nvarchar max size" #11, "nvarchar max" #20 on 14 Dec).
- [ ] Decide whether the site's nvarchar post gets the simpler dev.to wording (now, or after the 16 Dec data).
- [ ] Share the nvarchar post on LinkedIn, linking the **site** URL, not dev.to.
- [ ] Cross-post the laravel migrations post to dev.to once its rankings settle (canonical in Advanced Options).
- [ ] Visit `https://muhammadsafyan.com/?notrack` once on each of Safyan's browsers and phones.
- [ ] Optional: register `muhammadsufyan.com` (common misspelling) and redirect it here, if available.

## 3. Analytics gaps (do once traffic starts)

Today: GA4 page views + enhanced measurement, `generate_lead`, `contact_email_click`, `video_play`;
Clarity recordings/heatmaps; Search Console. Missing:

- [x] **Count non-interacting visits.** Done 2026-12-09: GA loads on page load + idle, Clarity still on
      first interaction; Lighthouse mobile 96 → 95–96.
- [x] `cta_click` with `cta` (hero / header / footer-panel / service) and page — done 2026-12-09.
- [ ] GA (Safyan's login): Admin → Custom definitions → register `cta` as an event-scoped custom
      dimension, or `cta_click` can't be broken down by button in reports.
- [ ] Scroll depth 25/50/75% on case studies and articles (GA only records 90%).
- [ ] Contact form: `form_error` (which field) and `form_abandon` (started, left without sending).
- [ ] Video progress (25/50/75/complete) via YouTube player messages (`enablejsapi=1`), loaded only after play.
- [ ] `faq_open` on service pages — shows which questions clients actually have.
- [ ] Verify every event in GA DebugView in a headed browser before shipping.

GA settings (Safyan's login, ~5 min):

- [ ] Admin → Data retention → **14 months** (default is 2).
- [ ] Admin → Events → mark `generate_lead` as a **key event**.
- [ ] Admin → Data filters → internal-traffic filter for own IP.
- [ ] Admin → Product links → link **Search Console**.
- [x] GA4 Data API access for the dashboard (service account as Viewer) — 2026-11-21.

## Outreach readiness (from the client-acquisition handoff, 2026-12-09)

Cold email to large-catalogue WooCommerce stores starts in January; replies land here.

- [ ] LinkedIn Featured text (manual): BrickDistrict "137 → 16,931 weekly Google impressions",
      "120x". GitHub README updated 2026-12-09.
- [ ] Refresh the BrickDistrict figures monthly while outreach runs, in the chart's convention
      (7 days ending the label date; `scripts/search_console_probe.py` in legobrick). `lib/work.ts` is
      the source; then services, home, the Beaver Builder post and the GitHub README.
- [ ] After the first outreach batch: check `utm_campaign` and `cta_click` in GA for the landing pages.

## 4. Later

- [ ] ~28 Nov: Search Console → Pages should show the 18 "Crawled – currently not indexed" pages as
      indexed and the validation as Passed (URL inspection already says all 24 are indexed).
- [ ] Remove `stats.muhammadsafyan.com` from the Vercel project `site-stats` (Settings → Domains).

- [ ] Narrow service pages, only where a case study backs them: Shopify data warehouse (the retail
      client), Azure Data Factory consultant (the contractor). WooCommerce SEO & speed (BrickDistrict) done
      2026-12-09: `/services/woocommerce-seo-speed`, a child of technical-seo (`parent` in `lib/services.ts`).
- [ ] Weekly: Search Console queries at positions 8–20 → improve those pages first.
- [ ] Email on the domain (e.g. hello@ via Zoho / ImprovMX) — then update SPF from `-all` to
      include the provider, or own mail will be rejected.
- [ ] Tag Manager container `GTM-TL5JJF7X` is empty and unused. Use it only if running ads
      (LinkedIn Insight Tag); then move GA4 into it and drop the separate Google tag.
- [ ] Renew HashiCorp Terraform Associate (expired on Credly), then set `expired: false` in `lib/profile.ts`.
- [x] `safyanprofile/` moved out of the public repo to `~/dev/_me/portfolio/source/` (2026-12-11). Still in git history — see the 2026-12-11 reorg notes.
