# CLAUDE.md

Personal portfolio of Muhammad Safyan — built to rank for the services he sells
(full-stack development, AI integration, data engineering) and to convert visitors
into enquiries.

## Knowledge base

Start at [knowledge-base/MASTER-INDEX.md](knowledge-base/MASTER-INDEX.md).

- `knowledge-base/plans/next-tasks.md` — the backlog (getting found, blog, analytics gaps). Check it first.
- `knowledge-base/refined/seo-and-analytics.md` — domain/DNS, SEO layer, GA4/Clarity, contact form.
  Read it before touching any of those.
- `knowledge-base/refined/design.md` — building blocks, case-study pictures, motion, allowed claims.
  Read it before adding a page, a section or a case study.
- After meaningful work: add to today's `knowledge-base/logs/session_YYYY-MM-DD.md` and a line in
  `logs/INDEX.md`; update the refined doc if the setup changed.
- Credentials: `keys/CREDENTIALS.md` (git-ignored — the repo is public; never put secrets in the KB).

## Stack

Next.js 16 (App Router, every page statically generated), React 19, TypeScript,
Tailwind CSS 4, pnpm. Deployed on Vercel. Client JS only for the theme toggle, the current-page mark in the
menu, the contact form, videos and analytics; switches and motion are CSS.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # must pass: it fails on a missing/overlong meta description
pnpm start        # serve the production build (use this for Lighthouse)
pnpm typecheck
```

## Where things live

| What | Where |
|---|---|
| Identity, canonical origin, profile links, nav | `lib/site.ts` |
| Service pages (copy, FAQs, related work) | `lib/services.ts` |
| Case studies | `lib/work.ts` |
| Experience, certifications, skills, reviews | `lib/profile.ts` |
| Page opening (dark), closing section | `components/PageHeader.tsx`, `components/ContactCta.tsx` |
| Case-study cards and their pictures (framed live site or drawing, keyed by slug) | `components/CaseStudyCard.tsx`, `components/StudyVisual.tsx` |
| Service pictures, growth chart | `components/ServiceVisuals.tsx`, `components/GrowthChart.tsx` |
| Dark stage, scroll-drawn motion (CSS only) | `app/globals.css`, "Dark stage, drawings and motion" |
| Metadata builder (title, canonical, OG, Twitter) | `lib/seo.ts` |
| JSON-LD graph (Person, ProfessionalService, Service, FAQPage, Article, BreadcrumbList) | `lib/schema.ts` |
| Share-image design | `lib/og.tsx` + `opengraph-image.tsx` per route |
| Sitemap / robots | `app/sitemap.ts`, `app/robots.ts` |
| Source material (résumé, project notes, proof points, blog research) — private, outside this public repo | `~/dev/_me/portfolio/source/` |

## Rules

- **Content is data.** Add a case study or service by adding an object; routes,
  sitemap, footer links and schema follow automatically.
- **Every page uses `buildMetadata`.** Title is subject first, ≤60 chars (the name
  suffix is dropped first). Description 150–160 chars, answer first.
- **Canonical origin is `SITE.url` only** — never `VERCEL_URL`. Change the domain
  in one place.
- **JSON-LD goes through `<JsonLd>`**, which escapes `<`. Reference the Person and
  business by `@id`; never repeat them. FAQ schema only for FAQs visible on the page.
- **No invented numbers or reviews.** Every metric comes from `~/dev/_me/portfolio/source/profile.md` ("Numbers" section) or the
  client project's own records. Coverage work stays anonymous ("a US marketing
  agency"); never name its clients.
- **Images:** `next/image` with real width/height; hero image `priority`, rest lazy.
- **Lighthouse:** measure `pnpm build && pnpm start` or production, never `pnpm dev`.
