# Design — how the site looks and why

Current since 2027-01-02. Story: [redesign](../logs/session_2027-01-01.md), then [interaction](../logs/session_2027-01-02.md).

## The idea

Show the real work: live sites, real numbers, and drawings of real systems. No stock art, no AI-generated images, no
decorative theme. Text stays short; the picture or the number carries the section.

## Building blocks

| Part | Where | Notes |
|---|---|---|
| Dark opening of every page | `components/PageHeader.tsx` | `visual` = picture beside the title; `footer` = row of numbers. The home hero is its own section in `app/page.tsx` |
| Closing section and footer | `ContactCta.tsx`, `Footer.tsx` | `flush` removes the gap when a tinted band comes just before |
| Dark areas | `.stage`, `.stage-flat` in `app/globals.css` | They re-point the colour tokens, so normal components work inside them in both themes |
| Headings | `H2`, `SectionHeading`, `Heading` in `components/ui.tsx` | `Heading` keeps "e-commerce" on one line |
| Case-study cards | `CaseStudyCard.tsx` | `CaseStudyGrid` makes the first card wide when the count is odd |
| Case-study pictures | `StudyVisual.tsx` | See below |
| Service pictures | `ServiceVisuals.tsx` | Keyed by service slug; a child service uses its parent's |
| Charts | `GrowthChart.tsx` (over time), `Charts.tsx` (before/after) | Values are printed, so nothing depends on hover |
| Reviews | `components/home/Reviews.tsx` | `key` in `lib/profile.ts` must match the quote word for word, or the build fails |
| Share images | `lib/og.tsx` | Same dark look |

## Case-study pictures

Every case study needs one, and they must sit well together:

1. **Public site that looks good:** capture it at 1440 × 900 (2x), save as `public/images/work/cover-<name>.webp`
   (1600 × 1000) and set `cover` in `lib/work.ts`. It appears in the shared browser frame.
2. **No public site, or colours that clash:** draw it in `StudyVisual.tsx` from a fact in the case study (19 sites, about
   200 tables, 15% to 75%) and add it to `DRAWN` by slug. A drawing wins over `cover` and `shots`.
3. Original screenshots stay in `shots` and show under "Screens" on the case-study page.

Wesion is drawn because its public site now sells something else and the app is behind a login.

## Motion

- CSS only, tied to scroll (`animation-timeline: view()`): `draw-scope` on the wrapper, `draw-line`, `draw-bar`,
  `draw-pop`, `draw-gauge` or `draw-fade` inside. `draw-spine` is the timeline line, `marker` the review highlight.
- Browsers without support, and visitors with reduced motion, see the finished state.
- Anything already on screen at load goes inside `.drawn` (`PageHeader` does this), or it would sit half-drawn.
- A loop longer than five seconds needs a pause control, like the home hero's.

## Interaction

All CSS unless noted; unsupported browsers get the plain version.

| Part | Where | Notes |
|---|---|---|
| Switches | `.switch` in `app/globals.css` | Radio buttons read with `:has()`. Used by the hero and `/work` |
| Hero systems | `components/home/SystemDiagram.tsx` | Three case studies; every label must be a fact from `lib/work.ts`. A fourth needs its own CSS rule |
| Work filter and index | `app/work/page.tsx`, `WorkIndex.tsx` | A new service needs a filter rule in the CSS and a short name in `FILTER_LABEL` |
| Header colour | `.opening` on the first dark section | Dark while that section is behind it |
| Current page in the menu | `NavLink.tsx` | Small client component |
| Card to case study | `ViewTransition` named `study-<slug>` | A name may appear only once per page, so never show the same card twice on one page |
| Progress line, section list | `components/Reading.tsx` | Mark the article with `reading`. Section ids on case studies mirror `sections` in the page |

## Claims on the page

- BrickDistrict impressions peaked in mid-December: always give the dates, never "still growing".
- Upwork "100% Job Success, Top Rated" was confirmed by Safyan on 2027-01-01. Change it the day it changes.
- Client sizes are ranges only (the clothing brand is "over $10M a year").
