export type Shot = { src: string; alt: string; width: number; height: number };

type Point = { value: number; display: string };
export type Chart =
  | { type: "beforeAfter"; title: string; before: Point; after: Point; change?: string; source?: string }
  | { type: "series"; title: string; points: (Point & { label: string })[]; event?: { date: string; label: string }; source?: string };

export type CaseStudy = {
  slug: string;
  client: string;
  /** The client's live site, linked from the case study. */
  site?: string;
  /** My own brand rather than a client's. */
  own?: boolean;
  /** Headline used for the H1 and the card. */
  name: string;
  title: string;
  description: string;
  service: "full-stack-development" | "ai-integration" | "data-engineering";
  role: string;
  region: string;
  period: string;
  /** ISO date the case study went live, for Article schema. */
  published: string;
  metrics: { value: string; label: string }[];
  challenge: string;
  approach: string[];
  stack: string[];
  shots: Shot[];
  /** Card picture: the live site at 1440 × 900, chosen to sit well beside the others. Falls back to shots[0]. */
  cover?: Shot;
  /** The hard problems, in the order they came up: what went wrong and what fixed it. */
  hardParts?: { title: string; body: string; figure?: Shot; /** Blog slug that goes deeper. */ post?: string }[];
  /*
   * Story layout (optional). When `steps` is set, the page reads as a story for a buyer:
   * in short → situation → steps → results → hard parts → how it continued → is this you.
   * Case studies without it keep the original problem / what I built layout.
   */
  /** Two or three sentences: who, what was wrong, what changed. Shown first. */
  summary?: string;
  /** Who did the work, e.g. "Two developers, plus the agency's Power BI developer". */
  team?: string;
  /** The situation in business terms, one paragraph per entry. Replaces `challenge` when set. */
  situation?: string[];
  /** What was done, in order. `result` is what that step changed. */
  steps?: { when: string; title: string; body: string; result?: string; post?: string }[];
  /** Before/after numbers with what each meant to the client. */
  results?: { value: string; label: string; meaning: string }[];
  /** How the engagement continued or ended. */
  continued?: string;
  /** One line on who should get in touch about similar work. */
  fit?: string;
  charts?: Chart[];
  /** Walkthrough video and the second its section starts. */
  video?: { id: string; start: number };
};

export const WORK: CaseStudy[] = [
  {
    slug: "brickdistrict-seo-ecommerce",
    charts: [
      {
        type: "series",
        title: "Google impressions per week",
        event: { date: "13 Oct", label: "New theme live, 13 Oct" },
        points: [
          { label: "20 Sep", value: 137, display: "137" },
          { label: "12 Oct", value: 154, display: "154" },
          { label: "2 Nov", value: 5280, display: "5,280" },
          { label: "13 Nov", value: 8020, display: "8,020" },
          { label: "23 Nov", value: 14178, display: "14,178" },
          { label: "7 Dec", value: 16931, display: "16,931" },
        ],
        source: "Google Search Console, 2026; each point is the 7 days ending that date. The new theme went live on 13 October.",
      },
      {
        type: "beforeAfter",
        title: "Mobile Lighthouse performance, home page",
        before: { value: 60, display: "60" },
        after: { value: 98, display: "98" },
        change: "+38 points",
        source: "Lighthouse mobile, before and after the theme switch on 13 Oct 2026.",
      },
      {
        type: "beforeAfter",
        title: "Largest Contentful Paint, home page (mobile)",
        before: { value: 9.1, display: "9.1 s" },
        after: { value: 2.2, display: "2.2 s" },
        change: "4x faster",
      },
      {
        type: "beforeAfter",
        title: "Saving one product to WooCommerce",
        before: { value: 34, display: "~34 s" },
        after: { value: 1.87, display: "1.87 s" },
        change: "18x faster",
        source: "Measured 30 Aug 2026, after removing the caching plugin's save hooks.",
      },
    ],
    hardParts: [
      {
        title: "We started with spreadsheets, and should have started with an app",
        body: "The first brief was to automate the inventory spreadsheets. After one or two weeks, a proper meeting about how the shop actually ran showed the spreadsheets were the problem. We switched to one app — scan, list, sell — with a two-way sync to WooCommerce: a sale in the shop updates the app, a change in the app updates the shop. It's why I now start every project with a meeting.",
        figure: {
          src: "/images/work/diagrams/automation.webp",
          alt: "Diagram: before, a spreadsheet, Sortly and the online shop disagree; after, scan the box, identify the set, update stock and price, and sync with the shop",
          width: 1600,
          height: 900,
        },
      },
    ],
    video: { id: "d364a4WmzAg", start: 14 },
    client: "BrickDistrict",
    site: "https://brickdistrict.net/",
    cover: { src: "/images/work/cover-brickdistrict.webp", alt: "BrickDistrict home page: rare, retired and retiring LEGO sets", width: 1600, height: 1000 },
    name: "120x more Google impressions for a LEGO e-commerce store",
    title: "BrickDistrict: WooCommerce SEO, Speed and Automation",
    description:
      "A custom WordPress theme, structured data and catalogue automation for a WooCommerce LEGO store: Lighthouse 60 to 98 and weekly impressions 137 to 16,931.",
    service: "full-stack-development",
    role: "Full-stack developer and technical SEO",
    region: "Canada",
    published: "2026-11-16",
    period: "2026 – present",
    metrics: [
      { value: "137 → 16,931", label: "weekly Google impressions" },
      { value: "60 → 98", label: "mobile Lighthouse, home page" },
      { value: "9 → 280", label: "weekly clicks from Google" },
    ],
    challenge:
      "BrickDistrict sells rare and retired LEGO sets. In September 2026 the site was slow: the home page weighed 14 MB, scored 56 out of 100 on Google's mobile speed test and took almost 10 seconds to show its main content. Only 6 of 402 products had a description, Google had indexed about a third of the pages, and the store got about 19 clicks from Google in two months.",
    approach: [
      "Replaced the page-builder site with a custom WordPress theme. On mobile, the home page's speed score went from 60 to 98 and its main content now appears in 2.2 s instead of 9.1 s. Category and product pages now score 99–100, and a check across all 519 pages confirmed nothing was lost for search.",
      "Gave Google richer product details (brand, barcode, price, return policy), wrote search titles that say whether a set is retired, and kept near-empty category pages out of Google's index.",
      "Wrote a real description for all 402 products, generated from LEGO's own set text, and published 21 buying guides that now earn most of the store's search impressions.",
      "Set up Google and Bing webmaster tools, sales tracking in Google Analytics, a Google Shopping feed, and redirects so every old link still works.",
      "Built the catalogue back end in Python on AWS: it pulls each set's retirement date, checks the site's health every day, and saves a product in 1.9 s instead of about 34 s. Moving it off Lightsail to EC2, with a quick smoke test instead of the full suite on every deploy, took deploys from about 4.5 minutes to about one.",
      "Built a Flutter barcode-scanning app the team uses to receive, list and sell stock directly against WooCommerce.",
    ],
    summary:
      "BrickDistrict sells rare and retired LEGO sets online. The site was slow, most products had no description, and Google showed it about 140 times a week. A custom theme, real product content and a scanner app later, Google was showing it about 17,000 times a week by early December, and the team lists stock straight from the box.",
    situation: [
      "The shop runs on WooCommerce. In September 2026 its home page weighed 14 MB, scored 56 out of 100 on Google's mobile speed test and took almost 10 seconds to show its main content. Only 6 of 402 products had a description, and Google had indexed about a third of the pages.",
      "Behind the shop, stock was tracked in spreadsheets and a separate inventory app that never quite agreed with the website, and saving a single product took about half a minute.",
    ],
    steps: [
      {
        when: "Jul – Aug 2026",
        title: "From spreadsheets to one app",
        body: "The first brief was to automate the inventory spreadsheets. A proper look at how the shop actually ran showed the spreadsheets were the problem, so we built one flow instead: scan a box, identify the set, update stock and price, and sync with WooCommerce both ways. Behind it is a Python and FastAPI back end with 854 automated tests.",
        result: "The team receives, lists and sells stock from a Flutter scanner app, and the website and the stock count stop disagreeing.",
      },
      {
        when: "Aug 2026",
        title: "A 30-second save that wasn't our code",
        body: "Every product update took about half a minute. The cause was a caching plugin rebuilding its cache on every save. Without its save hooks the same write takes 1.9 seconds.",
        result: "A two-hour catalogue update now takes about eleven minutes.",
        post: "woocommerce-product-save-slow",
      },
      {
        when: "28 Aug 2026",
        title: "Faster deploys",
        body: "The back end ran on a Lightsail container service, which rebuilt a fresh container on every deploy. We moved it to an EC2 server and ran a quick smoke test on deploy instead of the full test suite.",
        result: "A deploy went from 4 minutes 26 seconds to about one minute.",
      },
      {
        when: "Sep – Oct 2026",
        title: "A theme built for speed, not a page builder",
        body: "We replaced the page-builder site with a custom WordPress theme and checked all 519 pages so nothing was lost for search. It went live on 13 October.",
        result: "The mobile speed score went from 60 to 98, and the home page's main content appears in 2.2 seconds instead of 9.1.",
        post: "beaver-builder-to-custom-theme",
      },
      {
        when: "Oct – Nov 2026",
        title: "Pages worth showing in Google",
        body: "We gave Google richer product details (brand, barcode, price, return policy), wrote titles that say whether a set is retired, wrote a real description for all 402 products from LEGO's own set text, and published 21 buying guides answering what collectors search for.",
        result: "Most of the store's search impressions now come from the guides.",
      },
      {
        when: "Dec 2026",
        title: "Measured with real visitors",
        body: "Two months after launch, Google's data from real phone visits shows the main content appearing within 1.6 seconds on 3 of 4 visits, and the speed score was still 96 on 11 December.",
        result: "Weekly impressions went from 137 to 16,931, and weekly clicks from 9 to 280.",
      },
    ],
    results: [
      {
        value: "120x",
        label: "Weekly Google impressions",
        meaning: "From 137 to 16,931 a week, so collectors searching for retired sets now find the shop.",
      },
      {
        value: "60 → 98",
        label: "Mobile speed score, home page",
        meaning: "The page that used to take almost 10 seconds now shows its main content in about 2.",
      },
      {
        value: "34 s → 1.9 s",
        label: "Saving one product",
        meaning: "Catalogue updates that took two hours now take about eleven minutes.",
      },
      {
        value: "4.5 → 1 min",
        label: "Back-end deploys",
        meaning: "Fixes reach the shop in about a minute instead of almost five.",
      },
    ],
    continued:
      "The first milestones were delivered and paid, and the work continues: click-through from Google is the next thing we are working on.",
    fit: "If your WooCommerce shop is slow, invisible in Google, or its stock never matches what's on the shelf, that's the kind of problem I work on.",
    stack: ["WordPress", "WooCommerce", "PHP", "Schema.org", "Search Console", "GA4", "Python", "FastAPI", "AWS", "Flutter"],
    shots: [
      {
        src: "/images/work/brickdistrict-home.webp",
        alt: "BrickDistrict home page with the hero for rare, retired and retiring LEGO sets",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "insurance-lead-gen-sites",
    charts: [
      {
        type: "beforeAfter",
        title: "Search impressions per week, across the sites",
        before: { value: 533, display: "533" },
        after: { value: 6271, display: "6,271" },
        change: "12x in one week",
        source: "Google Search Console, week to 13 Nov 2026.",
      },
      {
        type: "beforeAfter",
        title: "Sitemap pages indexed by Google",
        before: { value: 1914, display: "1,914 submitted" },
        after: { value: 1233, display: "1,233 indexed (64%)" },
        source: "Google Search Console, 9 Nov 2026.",
      },
    ],
    hardParts: [
      {
        title: "SEO data in one place",
        body: "Search Console, SE Ranking, BrightLocal, GA4, Bing and Clarity each told part of the story. Pulling them into one pipeline made it possible to see which pages rank on page two and which keywords are worth a new page.",
      },
    ],
    client: "US marketing agency",
    name: "19 insurance lead-generation sites from one Next.js codebase",
    title: "Multi-Site Next.js Lead-Gen Platform with Programmatic SEO",
    description:
      "One Next.js template rendering 19 insurance lead-gen sites, with AI page generation, location pages and SEO data pipelines: 1,233 pages indexed and 27 page-1 rankings.",
    service: "full-stack-development",
    role: "Full-stack developer",
    region: "United States",
    published: "2026-11-16",
    period: "2026 – present",
    metrics: [
      { value: "19", label: "live sites from one codebase" },
      { value: "1,233", label: "pages indexed by Google" },
      { value: "533 → 6,271", label: "weekly search impressions" },
    ],
    challenge:
      "A US marketing agency builds lead-generation websites for local insurance agencies. Each new site meant hand-built pages and content, and there was no shared view of how the sites performed in search.",
    approach: [
      "Redesigned the single Next.js template that runs every agency's site on its own domain: quote forms, a tap-to-call bar on mobile, estimate calculators, lead tracking and new site types.",
      "Built AI page writing that drafts one section at a time and checks and corrects each section before saving it, plus an automatic fix for broken links in published pages.",
      "Created location and policy pages automatically from data, with links between pages updated when one changes and redirects when a page is removed.",
      "Brought data from six SEO and analytics tools into one dashboard that shows how each site performs in search, and sent 2,342 pages to Bing for indexing.",
      "Shipped it as 128 pull requests across 15 repositories; as of 15 November 27 of 142 tracked keywords rank on page one, including one at #1.",
    ],
    summary:
      "A US marketing agency builds lead-generation websites for local insurance agencies. I joined its small development team to work on the platform behind them: one Next.js template that runs 19 sites, AI-written pages that are checked before they are saved, and one view of how every site performs in Google.",
    team: "Part of the agency's small development team",
    situation: [
      "Each insurance agency gets its own site, on its own domain, with its own colours, offices and policies. Building every page by hand did not scale, and the content had to be good enough to publish without someone reading every word.",
      "Search data was spread across six tools, so nobody could easily see which sites were growing, which pages were close to page one, or which keywords deserved a new page.",
    ],
    steps: [
      {
        when: "Sep 2026",
        title: "One template, every site",
        body: "Every site renders from the same Next.js template backed by Supabase. We redesigned it around getting a quote: quote forms, a tap-to-call bar on mobile, estimate calculators, lead tracking and new site types.",
        result: "A fix or a new feature reaches all 19 sites at once.",
      },
      {
        when: "Then",
        title: "AI pages that check themselves",
        body: "Pages are written one section at a time, and each section is validated and corrected before it is saved. A separate pass repairs broken links and stray formatting in pages that are already published, because generated text fails in small, boring ways at scale.",
        result: "New sites get publishable pages without hand-writing each one.",
      },
      {
        when: "Then",
        title: "Location and policy pages from data",
        body: "Pages for each town and each type of policy are created from data. When one changes, the links between pages are updated, and a removed page gets a redirect instead of a dead link.",
        result: "Sites cover the areas and policies an agency sells, and removed pages redirect instead of breaking links.",
      },
      {
        when: "Alongside",
        title: "Keeping the AI services alive, and cheap",
        body: "The AI services run in containers that start on demand and stop when idle. They were being stopped while still in use, so idle time is now measured from the last request, and a container is never stopped while a job is running.",
        result: "Long jobs finish, and unused services still shut down after about half an hour.",
      },
      {
        when: "Nov 2026",
        title: "Search data in one place",
        body: "Search Console, SE Ranking, BrightLocal, GA4, Bing and Clarity now feed one dashboard per site, and 2,342 pages were sent to Bing for indexing.",
        result: "Weekly search impressions across the sites went from 533 to 6,271, and 1,233 pages are indexed by Google.",
      },
    ],
    results: [
      {
        value: "19",
        label: "Sites from one codebase",
        meaning: "One fix or feature updates every client site at once.",
      },
      {
        value: "533 → 6,271",
        label: "Weekly search impressions",
        meaning: "About 12x more people saw the sites in Google in one week of November.",
      },
      {
        value: "27 of 142",
        label: "Tracked keywords on page one",
        meaning: "Local insurance searches that now show a client's site on the first page, one of them at #1.",
      },
      {
        value: "128",
        label: "Pull requests across 15 repositories",
        meaning: "Shipped in small, reviewed changes instead of large risky releases.",
      },
    ],
    continued:
      "The work is ongoing: new site types keep being added, and the search dashboard shows which pages to write next.",
    fit: "If you run many similar sites and want one codebase, content you can trust, and search data you can act on, that's the kind of platform I build.",
    stack: ["Next.js", "TypeScript", "Supabase", "Vercel", "Express", "OpenAI", "Search Console API", "IndexNow", "Stripe"],
    shots: [],
  },
  {
    slug: "the-gala-events-marketplace",
    client: "The Gala",
    site: "https://thegala.com.sa/",
    cover: { src: "/images/work/cover-the-gala.webp", alt: "The Gala home page in Arabic, with wedding and event photos", width: 1600, height: 1000 },
    name: "An events marketplace in Saudi Arabia, payments to payouts",
    title: "The Gala: Laravel Marketplace with BNPL Payments and Payouts",
    description:
      "Taking over and extending a Saudi events marketplace: Laravel API, React (Inertia) dashboards, two Flutter apps, card and buy-now-pay-later payments, payouts and refunds.",
    service: "full-stack-development",
    role: "Back-end and DevOps engineer",
    region: "Saudi Arabia",
    published: "2026-11-16",
    period: "2026 – present",
    metrics: [
      { value: "867", label: "automated tests, all passing" },
      { value: "760+", label: "commits shipped" },
      { value: "3", label: "payment providers integrated" },
    ],
    challenge:
      "The Gala connects customers with singers, decorators and event managers. It had been built by a previous team: the core worked, but there were bugs, an interface that needed reskinning, and a database whose structure existed only in production — the migration files were missing.",
    approach: [
      "Wrote the missing database setup files, so a new copy of the system now matches production exactly. It runs on AWS and deploys automatically.",
      "Rebuilt checkout for card payments (MyFatoorah) and pay-later plans (Tabby and Tamara). The server, never the app, sets the price and confirms the payment.",
      "Added the money side a marketplace needs: provider payouts per booking, a hold when a provider's bank account changes, and refunds as records with a status and a full history.",
      "Built booking rules for real events: one confirmed booking per offer and time slot, provider unavailable days, home-visit addresses and reminders the day before.",
      "Redesigned the provider and admin dashboards in React, served the two mobile apps from the same back end, and added 867 automated tests that run on every change.",
    ],
    summary:
      "The Gala is a Saudi marketplace where customers book singers, decorators and event managers, and it was already taking real payments when we took it over. We moved it onto a proper AWS setup, closed security holes the previous team left, and added the payments, payouts and refunds a marketplace needs.",
    team: "Two engineers (back end and infrastructure; the mobile apps), plus the product owner and operations staff",
    situation: [
      "A previous team had built the platform: a Laravel back end with an admin panel, a provider app and a customer app, in English and Arabic. The core worked, but it ran on a single server, was deployed by uploading zip files, and its database had been changed by hand so often that no one could rebuild it from the code.",
      "The owners wanted it hardened and extended for a full operations launch: reliable checkout with card and pay-later options, payouts to providers, and an admin panel the operations team could run the business from.",
    ],
    steps: [
      {
        when: "May – Jun 2026",
        title: "Off one server and onto AWS",
        body: "We copied the database to Amazon RDS and verified every table, moved the app to Elastic Beanstalk with automatic deploys, and found 22 files that existed only on the old server, including the job that cancels unpaid bookings, and brought them into the code.",
        result: "Deploys stopped being manual uploads, and the oversized server was replaced by one that costs about $116 a month less.",
      },
      {
        when: "Jun – Aug 2026",
        title: "Payments the server confirms",
        body: "We rebuilt checkout for card payments through MyFatoorah and pay-later plans through Tabby and Tamara. The server, never the app, sets the price and checks with the provider that a payment really went through, and a signature that had only been logged is now enforced.",
        result: "A paid order can't be replayed or faked from the app.",
      },
      {
        when: "Aug – Sep 2026",
        title: "Closing the holes we found",
        body: "Testing the admin panel end to end showed that suspended providers could still log in and use all 42 provider endpoints. Invoices and signed contracts sat in a public storage bucket that anyone with the link could open. Both are fixed: suspended accounts get no token, and private files sit behind a permission check and an audit log.",
        result: "Customer documents are private, and suspending a provider actually stops them.",
        post: "taking-over-a-laravel-app",
      },
      {
        when: "Sep 2026",
        title: "A database you can rebuild",
        body: "We wrote the missing migration files and checked them against production, so a new copy of the system matches the live one exactly. A release of 9 migrations and 62 commits then went to production with zero downtime, after every migration was tried against production's own rows first.",
        result: "Staging and production can be rebuilt and compared, and releases no longer risk the live data.",
        post: "laravel-generate-migrations-existing-database",
      },
      {
        when: "Oct – Nov 2026",
        title: "The money side of a marketplace",
        body: "Provider payouts are now calculated per booking and held while a complaint is under review or for three days after a provider changes bank account. Bank numbers are encrypted, with a separate lookup that spots two providers sharing one account. Refunds are records with a status and a full history.",
        result: "Every payment, payout and refund can be traced, and a common payout-fraud pattern is flagged.",
      },
      {
        when: "Nov 2026",
        title: "Tests you can trust",
        body: "The test suite used to take 15–22 minutes and fail with 27 known errors. Each test now runs in its own rolled-back transaction against a dedicated database.",
        result: "867 tests pass in about a minute on every change.",
      },
    ],
    results: [
      {
        value: "42",
        label: "Provider endpoints closed to suspended accounts",
        meaning: "A live security hole in a payment-taking app, found by testing and closed on both environments.",
      },
      {
        value: "3",
        label: "Payment providers",
        meaning: "Card payments and two pay-later options, each confirmed by the server before an order counts as paid.",
      },
      {
        value: "0",
        label: "Downtime on the big release",
        meaning: "Nine migrations reached production without an outage or a lost record.",
      },
      {
        value: "867",
        label: "Automated tests, about a minute",
        meaning: "Changes are checked on every push instead of by hand.",
      },
    ],
    continued:
      "The work is ongoing, leading up to the launch of the full operations control panel in December 2026.",
    fit: "If you've inherited a Laravel app that works but nobody dares to change, that's the kind of takeover I do.",
    stack: ["Laravel", "PHP", "React", "Inertia.js", "MySQL", "Flutter", "MyFatoorah", "Tabby", "Tamara", "AWS"],
    video: { id: "3rp6xjwwaK0", start: 648 },
    hardParts: [
      {
        title: "Money that has to add up",
        body: "Between the customer's payment and the provider's payout sit service fees, refunds, complaints and changed bank details. Each payout and refund is a record with a status and history, and a payout is held while a complaint is under review or for three days after a bank account change.",
      },
    ],
    shots: [
      {
        src: "/images/work/gala-app.webp",
        alt: "The Gala admin executive dashboard with customers, providers, bookings and revenue on staging data",
        width: 1400,
        height: 900,
      },
    ],
  },
  {
    slug: "wesion-ai-matching",
    charts: [
      {
        type: "beforeAfter",
        title: "Saving a member's assessment",
        before: { value: 20, display: "20 s" },
        after: { value: 2, display: "2 s" },
        change: "10x faster",
      },
    ],
    hardParts: [
      {
        title: "A score people can trust",
        body: "Vector search always returns something, even for a bad match, so anything under 40 out of 100 is dropped. The final score weights semantic similarity at 40%, strength-to-weakness pairing at 50% (someone strong at public speaking matched with someone who wants to improve it) and engagement at 10%.",
        figure: {
          src: "/images/work/diagrams/ai-matching.webp",
          alt: "Diagram: a weekly job scores similar and complementary answers with OpenAI and Pinecone, combined 0.4 similar, 0.5 complementary, 0.1 engagement",
          width: 1600,
          height: 900,
        },
      },
      {
        title: "A chatbot that never touches the database directly",
        body: "General questions about the platform are answered from documentation through RAG. Questions about a member's own data go through one narrow function per question type, so the model can never compose its own queries against production.",
        figure: {
          src: "/images/work/diagrams/ai-chatbot.webp",
          alt: "Diagram: a question is classified, then answered from the help docs through RAG or from the member's own data through fixed lookups",
          width: 1600,
          height: 900,
        },
      },
    ],
    video: { id: "YMJ4e0TEcTU", start: 209 },
    client: "Wesion (Abundance Movement)",
    name: "AI matching and recommendations, with the model chosen per feature",
    title: "Wesion: AI Matching Platform with OpenAI and Pinecone",
    description:
      "An AI matching and recommendation platform on OpenAI, LangChain and Pinecone for a UK social learning app: 11 AI services, with the model chosen per feature.",
    service: "ai-integration",
    role: "Full-stack and AI engineer",
    region: "United Kingdom",
    published: "2026-11-16",
    period: "2023 – 2026",
    metrics: [
      { value: "11", label: "AI services in production" },
      { value: "40/100", label: "minimum score before a match is shown" },
      { value: "5+", label: "profile dimensions matched" },
    ],
    challenge:
      "Wesion connects members by goals, strengths and values. It needed matching, video recommendations and conversation summaries that understood meaning — and the first AI prototype was too expensive to run for every member.",
    approach: [
      "Designed and built the back end from scratch in NestJS and PostgreSQL on AWS, including a small service that compresses every uploaded image and video.",
      "Built 11 AI features on OpenAI and LangChain: matching members by meaning, video recommendations, goal suggestions, content checks and chat summaries.",
      "Stored each member's strengths, weaknesses, interests and values separately in a vector database (Pinecone), so strengths are compared with strengths, not with hobbies.",
      "Measured what each AI feature cost, moved the ones that didn't need a large model (o1-mini) to a smaller one (gpt-4o-mini), and capped how much each may write — spend fell sharply with the same output quality.",
      "Added a weekly job that turns each week of conversation into a short summary with action items, which members can also request at any time.",
    ],
    summary:
      "Wesion is a UK social learning app that connects members by their goals, strengths and values. I built its back end from scratch and then its AI layer: 11 services for matching, recommendations, content checks and chat summaries, each running on the cheapest model that does its job well.",
    situation: [
      "Members fill in an assessment about what they are good at, what they want to improve, and what they care about. The app's promise is to connect each member with people who can help them grow, and to recommend content that fits.",
      "Simple keyword matching could not do that: two people can describe the same strength in completely different words. And the first AI prototype was too expensive to run for every member, every week.",
    ],
    steps: [
      {
        when: "2023 – 2024",
        title: "A back end built from scratch",
        body: "I designed and built the back end in NestJS and PostgreSQL on AWS: the data model, location-based search, and a small service that compresses every uploaded image and video.",
        result: "Saving a member's assessment went from about 20 seconds to 2.",
      },
      {
        when: "May 2025",
        title: "Matching by meaning, not words",
        body: "An LLM first pulls keywords out of each profile, so \"I like cricket\" becomes \"cricket\", and only those go into a vector database (Pinecone). Strengths, weaknesses, interests and values are stored separately, so strengths are compared with strengths, not with hobbies.",
        result: "Members are matched on what they mean, not on filler words in their bios.",
        post: "complementary-matching-embeddings",
      },
      {
        when: "Jul 2025",
        title: "A score people can trust",
        body: "Vector search always returns something, even a bad match. The final score weights similarity at 40%, pairing one member's strength with another's weakness at 50%, and engagement at 10%, and anything under 40 out of 100 is never shown.",
        result: "Members see fewer, better matches, including people who are strong at exactly what they want to learn.",
      },
      {
        when: "2025",
        title: "The cheapest model that does the job",
        body: "After one day of unexpected API cost, we measured every AI feature on its own. Most did not need a reasoning model, so they moved from o1-mini to gpt-4o-mini, each with a cap on how much it may write.",
        result: "Model spend fell sharply with the same output quality; the bigger model stays only where it earns its cost.",
      },
      {
        when: "2025 – 2026",
        title: "Summaries and a safe chatbot",
        body: "A weekly job turns each week of conversation into a short summary with action items, which members can also ask for at any time. A help chatbot answers general questions from the documentation, and questions about a member's own data go through fixed lookups.",
        result: "The model never writes its own queries against the production database.",
      },
    ],
    results: [
      {
        value: "11",
        label: "AI services in production",
        meaning: "Matching, video recommendations, goal suggestions, content checks and chat summaries, all on one back end.",
      },
      {
        value: "40/100",
        label: "Minimum match score",
        meaning: "Weak matches are dropped instead of shown, so members trust the ones they get.",
      },
      {
        value: "20 s → 2 s",
        label: "Saving an assessment",
        meaning: "Members don't wait on the step that feeds every match.",
      },
      {
        value: "Per feature",
        label: "Model choice",
        meaning: "Each feature uses the smallest model that does its job, which cut spend sharply without losing quality.",
      },
    ],
    continued:
      "I worked with Wesion from April 2023 to August 2026, from the first version of the back end through the AI features and their cost work.",
    fit: "If your AI feature works but costs too much, or your matching gives results people don't trust, that's the kind of problem I work on.",
    stack: ["NestJS", "TypeScript", "TypeORM", "PostgreSQL", "OpenAI", "LangChain", "Pinecone", "AWS Lambda", "S3"],
    shots: [
      {
        src: "/images/work/wesion.webp",
        alt: "Wesion community dashboard showing proposals, votes and member balances",
        width: 1716,
        height: 1216,
      },
    ],
  },
  {
    slug: "helpicon-marketplace",
    charts: [
      {
        type: "beforeAfter",
        title: "Docker image size",
        before: { value: 1200, display: "1.2 GB" },
        after: { value: 180, display: "180 MB" },
        change: "85% smaller",
      },
    ],
    hardParts: [
      {
        title: "Send only what the screen needs",
        body: "Lists that were fine with a few hundred users slowed down with thousands. The API now returns only the fields and relations each screen asks for, with pagination and composite indexes — responses dropped from around three seconds to under 200 ms.",
      },
    ],
    video: { id: "3rp6xjwwaK0", start: 166 },
    client: "Helpicon",
    site: "https://helpicon.se/",
    cover: { src: "/images/work/cover-helpicon.webp", alt: "Helpicon home page: fast and reliable help when you need it", width: 1600, height: 1000 },
    name: "A Swedish services marketplace with 99.8% payment success",
    title: "Helpicon: Marketplace Back End, Payments and DevOps on AWS",
    description:
      "Back end, Stripe and Swish payments, and AWS DevOps for a Swedish services marketplace with 10,000+ users: 99.8% payment success and 2–3x faster APIs.",
    service: "full-stack-development",
    role: "Senior back-end and DevOps engineer",
    region: "Sweden",
    published: "2026-11-16",
    period: "2023 – 2026",
    metrics: [
      { value: "99.8%", label: "payment success rate" },
      { value: "10,000+", label: "active users" },
      { value: "<200 ms", label: "API response time" },
    ],
    challenge:
      "Helpicon matches people with vetted local helpers. The platform had to take payments in two systems, split commissions automatically, keep chat private between parties and deploy safely — with a small team.",
    approach: [
      "Connected Stripe and Swish (Sweden's mobile payment app), with the platform's commission split off automatically, paid subscription tiers, and refunds handled end to end.",
      "Cut chat messaging costs (Twilio) by 90% by moving every conversation onto one shared service, while keeping each chat private to its two parties.",
      "Made the app's server responses 2–3x faster, to under 200 ms, by sending only the data each screen needs, caching, and better database indexes.",
      "Set the servers to grow from 2 to 10 copies when traffic rises, and ran the database across two data centres with automatic backups.",
      "Deployed the payment service on Kubernetes with automatic builds, kept testing and live systems in separate AWS accounts, and wrote all the infrastructure as code in Terraform.",
    ],
    summary:
      "Helpicon is a Swedish marketplace that matches people with vetted local helpers for cleaning, babysitting, pet care and more. I worked on its back end and AWS infrastructure: two payment systems with automatic commission splits, private chat at a tenth of the cost, an AI moderator for new tasks, and a payment service on Kubernetes.",
    situation: [
      "A marketplace has to take a customer's money, keep the platform's commission and pay the helper, and in Sweden that means supporting both cards and Swish, the country's mobile payment app. Customers and helpers also need to talk privately without swapping phone numbers.",
      "All of this had to run reliably and be deployed safely by a small team.",
    ],
    steps: [
      {
        when: "From Sep 2023",
        title: "Two payment systems, one set of rules",
        body: "We connected Stripe and Swish with the platform's commission split off automatically, paid subscription tiers for helpers, and refunds handled end to end. Every amount comes from the server, and a webhook verified with its signing secret, not the redirect back to the app, decides whether a booking is paid.",
        result: "Prices can't be changed in the browser, and a booking is only marked paid when the payment provider says so.",
      },
      {
        when: "Then",
        title: "Private chat at a tenth of the cost",
        body: "Each conversation had been its own messaging setup in Twilio. We moved every conversation onto one shared service while keeping each chat visible only to its two parties.",
        result: "Chat messaging costs fell by 90%.",
      },
      {
        when: "Then",
        title: "Room to grow",
        body: "The servers scale from 2 to 10 copies when traffic rises, and the database runs across two data centres with automatic backups.",
        result: "Busy periods add capacity on their own instead of slowing the app down.",
      },
      {
        when: "Later",
        title: "A payment service on Kubernetes",
        body: "The payment service runs on Kubernetes (EKS) with automatic builds, testing and live systems sit in separate AWS accounts, and the infrastructure is written as code in Terraform.",
        result: "Payment changes are built and deployed the same way every time, and a test can never touch live money.",
      },
      {
        when: "2025",
        title: "An AI moderator for new tasks",
        body: "People posted tasks the platform doesn't allow, phone numbers to move off-platform, and ads in the wrong place. An LLM now checks each new task and question. The first prompt rejected plenty of legitimate tasks, and it took several rounds of testing to tune.",
        result: "Unwanted posts are stopped before they go live without blocking real customers.",
        post: "llm-moderation-false-positives",
      },
    ],
    results: [
      {
        value: "2",
        label: "Payment systems, one commission flow",
        meaning: "Cards and Swish both split the platform's fee automatically and refund cleanly.",
      },
      {
        value: "90%",
        label: "Lower chat messaging costs",
        meaning: "Private conversations for every booking at a tenth of the previous Twilio bill.",
      },
      {
        value: "2 → 10",
        label: "Servers, scaling on demand",
        meaning: "Capacity follows traffic instead of being sized for the worst day.",
      },
      {
        value: "3",
        label: "Separate AWS accounts",
        meaning: "Build, testing and live systems are isolated, so a mistake in testing can't reach real payments.",
      },
    ],
    continued:
      "I worked with Helpicon from September 2023 to March 2026.",
    fit: "If your marketplace needs payments, payouts and commission splits that add up, or a back end that holds up as it grows, that's the kind of work I do.",
    stack: ["Node.js", "PostgreSQL", "Prisma", "Stripe", "Swish", "Twilio", "AWS ECS", "AWS EKS", "Terraform", "Jenkins", "Docker"],
    shots: [
      {
        src: "/images/work/helpicon1.webp",
        alt: "Helpicon mobile app home screen with helper categories and popular helpers",
        width: 1290,
        height: 2796,
      },
      {
        src: "/images/work/helpicon2.webp",
        alt: "Helpicon mobile app screen from the App Store listing",
        width: 1290,
        height: 2796,
      },
    ],
  },
  {
    slug: "ai-content-pipeline",
    charts: [
      {
        type: "beforeAfter",
        title: "Writing quality, blind test (out of 175)",
        before: { value: 123, display: "123" },
        after: { value: 155, display: "155" },
        change: "+32 points",
        source: "October 2026: seven real pages, each scored on accuracy, usefulness, readability, local relevance and structure by a separate AI reviewer that was not told which model wrote what.",
      },
      {
        type: "beforeAfter",
        title: "AI cost of writing the same three pages",
        before: { value: 32, display: "$0.32" },
        after: { value: 1.2, display: "$0.012" },
        change: "about 27x cheaper",
        source: "Measured in the first round of the same test: a blog post, a coverage page and an area page.",
      },
    ],
    client: "US marketing agency",
    name: "AI writers that cost less and get more right",
    title: "AI Content Pipeline: Blind Model Test and Quality Checks",
    description:
      "An AI content pipeline for a US agency's insurance websites: every page checked before it is saved, and a blind test that found a better, far cheaper model.",
    service: "ai-integration",
    role: "Full-stack and AI engineer",
    region: "United States",
    published: "2027-01-02",
    period: "2026 – present",
    metrics: [
      { value: "123 → 155", label: "blind quality score, out of 175" },
      { value: "$0.24–0.36", label: "AI text cost per site, from about $1–7" },
      { value: "21", label: "AI writers moved to the better model" },
    ],
    challenge:
      "A US marketing agency uses AI to write pages for its insurance websites. Some saved pages had sections that never appeared on the site, the real cost of the writing had not been measured, and newer, cheaper models had not been tried.",
    approach: [
      "Split page writing into one AI writer per section, each with a fixed format and its own limits.",
      "Checked every answer before saving it, and sent mistakes back to the model with the exact fault named.",
      "Measured the real cost per page, then tested three models blind on seven real pages.",
      "Moved 21 writers to the winning model, and kept a different model to repair its mistakes.",
    ],
    summary:
      "A US marketing agency uses AI to write the pages of its insurance websites. I rebuilt how those pages are checked, measured what they cost, and ran a blind test between three models. The cheapest one also wrote best, so a site's text now costs cents instead of dollars.",
    team: "Part of the agency's small development team",
    situation: [
      "The agency runs 19 lead-generation sites and also builds websites for its clients. AI writes most of the pages: home pages, locations, policies, glossaries and articles. Insurance is a subject where a wrong sentence matters, and there are far too many pages for someone to read every word.",
      "The model in use had not been compared with newer, cheaper ones on this kind of page. And my first estimate for rewriting 18 sites, $38 to $63, was wrong: measured on a real site, it came to about twice that.",
    ],
    steps: [
      {
        when: "Sep 2026",
        title: "One writer per section",
        body: "Home, location and About pages were each written in one large request. I split them into one writer per section: 6 for the home page, 7 for a location, 10 for About. Each has a set format, length limits and a ban on filler such as \"Since 20XX\". A failed section goes back to the model with the fault named, and if it still fails, nothing is saved.",
        result: "A bad section is caught before it reaches a page, instead of by a visitor.",
        post: "location-pages-seo-ai",
      },
      {
        when: "Oct 2026",
        title: "Checks as strict as the website",
        body: "About 250 saved pages held sections the website silently left out, because the check before saving was looser than the page that displayed them. We narrowed the allowed formats to exactly what the site can show, and compared the two rules on about 25,700 saved sections.",
        result: "The two rules agreed on every one of them.",
      },
      {
        when: "Oct 2026",
        title: "A blind test instead of an opinion",
        body: "Three models wrote the same seven real pages from the live instructions, with saving switched off. A separate AI reviewer scored the drafts for accuracy, usefulness, readability, local relevance and structure, without knowing which model wrote which.",
        result: "The model in use came last with 123 of 175, and made up the most local details. The cheapest one came first with 155.",
      },
      {
        when: "Oct 2026",
        title: "Switching 21 writers",
        body: "The page and article writers moved to the winning model while the sites were being rewritten. The step that repairs broken answers stayed on the old model on purpose, so one model checks the other.",
        result: "Text for a site went from about $1–7 to $0.24–0.36, in the same running time.",
      },
    ],
    results: [
      {
        value: "123 → 155",
        label: "Blind quality score, out of 175",
        meaning: "Seven real pages, five criteria each. The model in use came last; the cheapest one came first.",
      },
      {
        value: "$0.24–0.36",
        label: "AI text cost per site",
        meaning: "Rewriting a whole site is no longer a cost decision. Before, it was about $1 to $7 each time.",
      },
      {
        value: "3 → 0",
        label: "Repair calls on the 21 test drafts",
        meaning: "Sending the required format with the request, and not only checking it afterwards, removed the failed answers.",
      },
    ],
    hardParts: [
      {
        title: "A check that broke a different model",
        body: "Sending the required format with every request fixed the main models. The backup model reacted differently: it answered every text field with the single letter \"V\", in 6 of 6 calls, and the check let it through. The format now goes only to models tested with it, and short answers are rejected.",
      },
      {
        title: "Checks that don't reject good work",
        body: "A check that is too strict costs money and blocks good pages. So each new one runs on real past answers first. The rule for image instructions, for example, was tried on 11,440 stored ones before it went live, to be sure it turned down none that were fine.",
      },
    ],
    continued:
      "The work is ongoing. Cheaper, more accurate pages don't rank on Google by themselves, so newer articles are researched one real search at a time.",
    fit: "If AI already writes for your business and you can't say what a page costs or how often it is wrong, that's the first thing I would measure.",
    stack: ["OpenAI", "OpenRouter", "JSON Schema", "Ajv", "TypeScript", "Express", "Supabase", "Next.js"],
    shots: [],
  },
  {
    slug: "mechanical-contractor-data-warehouse",
    charts: [
      {
        type: "beforeAfter",
        title: "Bids with no industry in the report",
        before: { value: 70, display: "70%" },
        after: { value: 0, display: "0%" },
        change: "Every bid categorised",
        source: "Share of bids showing \"undefined\" industry, before and after the view read it from the opportunity instead of the awarded project (Sep 2025).",
      },
    ],
    hardParts: [
      {
        title: "Schema changes without losing data",
        body: "The project app was still being developed, so its vendor added columns and tables without notice. Every load lands in a staging table and is checked against the source row count. If the columns match, the main table is emptied and reloaded; if the source changed shape, it is rebuilt from staging in a transaction and restored from a backup if that fails. Every step is logged and emailed.",
        figure: {
          src: "/images/work/diagrams/data-schema.webp",
          alt: "Diagram: load to staging, compare columns, rebuild the table in one transaction if different, and log every sync",
          width: 1600,
          height: 900,
        },
      },
    ],
    video: { id: "qYOXeFOOdjY", start: 10 },
    client: "A US mechanical contractor",
    name: "One warehouse for a contractor's projects, hours and money",
    title: "Azure Data Warehouse for a US Mechanical Contractor",
    description:
      "An Azure SQL warehouse that copies a mechanical contractor's project app every night, beside NetSuite, so Power BI reports hours, backlog and bids in one place.",
    service: "data-engineering",
    role: "Data engineer",
    region: "United States",
    published: "2026-11-16",
    period: "2025 – 2026",
    metrics: [
      { value: "~200", label: "tables copied every night" },
      { value: "0.00 h", label: "gap to UKG over three years" },
      { value: "70% → 0%", label: "bids with unknown industry" },
    ],
    challenge:
      "A US mechanical contractor with tens of millions of dollars a year in revenue keeps its books in NetSuite and runs its jobs in a project-management app, which also imports the UKG time clock. Leadership wanted productivity, backlog and bid reports in one place, refreshed every day.",
    approach: [
      "Copied the project app's PostgreSQL database, about 200 tables, into Azure SQL every night with Data Factory, through a self-hosted runtime so the AWS-hosted source only had to trust one IP. A teammate added NetSuite.",
      "Wrote one reusable load procedure for every table: it checks row counts against the source, rebuilds a table when its columns change, records what failed and why, and emails an alert.",
      "Matched the hours to UKG's own yearly totals to the hundredth of an hour, and traced a dashboard claiming crews beat budget by 1,700% to job numbers that had lost their leading zeros.",
      "Built the SQL views and the weekly and monthly backlog snapshots behind the client's Power BI dashboards.",
    ],
    summary:
      "A US mechanical contractor with tens of millions of dollars a year in revenue wanted its project, hours and bid reports in one place. We copied its project-management app into an Azure warehouse every night, next to its NetSuite accounts, and then chased down every number the dashboards got wrong.",
    team: "A small subcontracted team: I built the warehouse and its SQL; a teammate built the NetSuite feed; the client's BI developer built the Power BI reports",
    situation: [
      "The contractor runs its jobs in a project-management app, which also imports hours from the UKG time clock, and keeps its books in NetSuite. Leadership wanted productivity, backlog and bid reports refreshed every day, without anyone exporting spreadsheets.",
      "The app's database lived with its vendor on AWS, behind an IP allow-list, and almost none of its 200 tables recorded when a row last changed, so there was no simple way to copy only what was new.",
    ],
    steps: [
      {
        when: "Mar 2025",
        title: "A safe way in",
        body: "We set up Azure Data Factory with a self-hosted runtime on the client's own server, so the vendor's database only had to trust one address.",
        result: "The first tables were copying within a week of getting access.",
      },
      {
        when: "Apr 2025",
        title: "One load procedure for 200 tables",
        body: "Instead of a pipeline per table, one pipeline copies every table into a staging area and one procedure checks the row count against the source, then replaces the table, or rebuilds it if the vendor changed its columns. Because the source had no reliable change dates, every table under 500 MB is reloaded in full every night.",
        result: "The vendor can add columns without breaking the load, and every step is logged and emailed.",
      },
      {
        when: "Apr – Jun 2025",
        title: "Snapshots for trends",
        body: "The app only knows how a project looks today, so weekly and monthly snapshots record progress and backlog over time. The backlog report first counted closed projects too; it now uses open projects only, valued on the app's own total-price field.",
        result: "Backlog stopped being overstated by millions of dollars of finished work, and trends could be shown week by week.",
      },
      {
        when: "Sep 2025",
        title: "Bids that said \"undefined\"",
        body: "In the bid report, 70% of bids showed an undefined industry. The data was there, on the opportunity rather than the awarded project, so the view now reads it from the right place.",
        result: "Bids with an undefined industry went from 70% to 0%.",
      },
      {
        when: "Sep – Dec 2025",
        title: "Hours that match UKG exactly",
        body: "The raw hours matched UKG's own yearly totals to the hundredth of an hour for three years, yet the view dropped a quarter of them: overhead time has no job number. Later, a dashboard claimed crews beat their budgets by 1,700%; many job numbers had lost their leading zeros in an import, so their hours matched no project. The app's vendor fixed the import once we sent them the exact fields and examples.",
        result: "Hours in the warehouse match UKG with a 0.00 h gap, and the budget dashboard is believable again.",
        post: "ukg-hours-dont-match-power-bi",
      },
    ],
    results: [
      {
        value: "~200",
        label: "Tables copied every night",
        meaning: "The whole project app is available for reporting each morning, beside the NetSuite accounts.",
      },
      {
        value: "0.00 h",
        label: "Gap to UKG over three years",
        meaning: "Payroll hours and reporting hours agree, so productivity numbers can be trusted.",
      },
      {
        value: "70% → 0%",
        label: "Bids with an unknown industry",
        meaning: "The bid report shows where work is coming from instead of a column of blanks.",
      },
      {
        value: "1,700%",
        label: "A false result, explained",
        meaning: "The dashboard's impossible budget win was traced to the source and fixed there, not patched in the report.",
      },
    ],
    continued:
      "I worked on it part-time from March 2025 to January 2026, alongside the client's BI developer, who turned the views and snapshots into their Power BI dashboards.",
    fit: "If your dashboards and your source systems disagree and nobody can say which one is right, that's the kind of problem I work on.",
    stack: [
      "Azure Data Factory",
      "Self-hosted integration runtime",
      "Azure SQL",
      "T-SQL",
      "PostgreSQL",
      "Logic Apps",
      "SendGrid",
      "NetSuite",
      "Power BI",
    ],
    shots: [],
  },
  {
    slug: "shopify-retail-data-warehouse",
    charts: [
      {
        type: "beforeAfter",
        title: "Nightly load procedure",
        before: { value: 130, display: "2 h+" },
        after: { value: 30, display: "~30 min" },
        change: "about 4x faster",
        source: "After splitting one procedure into small steps over a shared base table, each logging its progress.",
      },
      {
        type: "beforeAfter",
        title: "Failure-alert estimate per month",
        before: { value: 29000, display: "~$29,000" },
        after: { value: 5, display: "~$5" },
        change: "caught before it billed",
        source: "Azure charges about $0.10 a month per monitored time series. One rule split by every pipeline, activity and status made about 290,000 series; the estimate showed on the rule form and never billed. Split by pipeline only, it costs about $5.",
      },
    ],
    hardParts: [
      {
        title: "Columns you can't index",
        post: "nvarchar-max-azure-data-factory",
        body: "Data Factory stores all text in a column type SQL Server can't index, so searches were slow. Each column was resized to the longest value it really holds, and product tags — up to 40 per product, in two formats — moved into their own table so they can be searched quickly.",
        figure: {
          src: "/images/work/diagrams/data-tags.webp",
          alt: "Diagram: product tags moved from one long text column into a table with one row per tag, indexed on tag and product",
          width: 1600,
          height: 900,
        },
      },
    ],
    video: { id: "qYOXeFOOdjY", start: 165 },
    client: "US children's clothing brand",
    name: "Retail numbers that finally match",
    title: "Shopify and Apparel Magic Warehouse for a Clothing Brand",
    description:
      "Unified Shopify (over $10M a year, 10 stores and online) and Apparel Magic in Azure, matched sales to Shopify to the cent and caught a costly alert setup.",
    service: "data-engineering",
    role: "Data engineer",
    region: "United States",
    published: "2026-11-16",
    period: "2025 – 2026",
    metrics: [
      { value: "To the cent", label: "Shopify sales matched, month by month" },
      { value: "10", label: "stores plus online, unified" },
      { value: "$29K → $5", label: "monthly alert estimate, caught before billing" },
    ],
    challenge:
      "A children's clothing brand sells over $10 million a year through Shopify (10 shops and online), plus wholesale through Apparel Magic. The two systems never agreed, and the warehouse's sales figures never quite matched Shopify's own reports.",
    approach: [
      "Built one Azure database, fed by about 45 Data Factory pipelines, holding both Shopify and Apparel Magic data, with rules for which warehouses and shops count as stock.",
      "Traced the sales gap to how Shopify dates each line of edited and refunded orders, and to gift-card refunds the REST API missed, then rebuilt the sales figures on the GraphQL API that records every change.",
      "Found that stock on its way to the shops is only available from Shopify's newer API, and combined the two without breaking the daily updates.",
      "Added failure alerts without the bill: one rule split by every pipeline and activity was estimated at about $29,000 a month; split by pipeline only it costs about $5, and a daily check emails when the stock snapshot comes in empty.",
      "Added daily updates, a daily stock snapshot for trends, and stock valued three ways: at cost for finance, at retail price for online, and at wholesale price.",
    ],
    stack: ["Azure Data Factory", "Azure SQL", "Shopify GraphQL", "Apparel Magic", "Python", "T-SQL", "Power BI"],
    summary:
      "A children's clothing brand selling over $10 million a year through Shopify had sales and stock spread across Shopify and a wholesale system that never agreed. We built one Azure database fed by about 45 pipelines, and spent four months making its sales figures match Shopify's own reports to the cent.",
    team: "Two developers (subcontracted through a US agency), plus the agency's Power BI developer",
    situation: [
      "The brand sells through 10 shops and its online store on Shopify, and to other retailers through Apparel Magic, a wholesale and warehouse system. Sales, returns and stock lived in both, and the two disagreed.",
      "The agency's Power BI developer needed one database to build reports on, and the numbers in it had to match what the owners already saw in Shopify. If the warehouse said one thing and Shopify another, nobody would trust either report.",
    ],
    steps: [
      {
        when: "Apr – May 2025",
        title: "Every order, not just the open ones",
        body: "We set up Azure Data Factory pipelines for Shopify and Apparel Magic. The first Shopify load looked fine until the totals were checked: the API returns only open orders unless told otherwise, about 11,000 of roughly 370,000. We re-copied everything.",
        result: "A full year of gross sales came within 0.02% of Shopify's own report.",
      },
      {
        when: "Jun – Jul 2025",
        title: "One view of stock, every day",
        body: "A daily snapshot records the stock in every shop and warehouse, valued at cost, retail and wholesale price. Stock already on its way to a shop turned out to be available only in Shopify's GraphQL API, so we moved the inventory pipeline to it without breaking the existing columns.",
        result: "Stock history by location for trends, and incoming stock in the reports.",
        post: "shopify-inventory-api-incoming",
      },
      {
        when: "Aug 2025",
        title: "A nightly refresh that kept getting slower",
        body: "One stored procedure built the main reporting table. Every new request added a table to it, until a run was still going after more than two hours. We split it into small steps over a shared base table, each logging when it finishes, and moved product tags into their own indexed table.",
        result: "The refresh came back to about 30 minutes, and a slow step now shows up in the log by name.",
        post: "shopify-to-azure-sql-data-factory",
      },
      {
        when: "Sep – Oct 2025",
        title: "Sales that match Shopify to the cent",
        body: "The last gap was small each month but up to 2% on single days. Shopify dates each line of an edited, exchanged or refunded order on its own day, and some refunds paid onto gift cards never appeared in the REST API. Only GraphQL's order history records both, so we rebuilt the sales tables on it.",
        result: "Gross sales, discounts, returns and units matched Shopify for every month checked.",
        post: "shopify-sales-dont-match-warehouse",
      },
      {
        when: "Nov – Dec 2025",
        title: "Alerts that don't cost more than the pipelines",
        body: "Some failures were quiet: a load could succeed with no data. We added a failure email and a daily check that the stock snapshot actually arrived. The first alert rule, split by every pipeline and activity, would have been about 290,000 monitored series at $0.10 each; Azure showed the estimate on the form before it was saved.",
        result: "The rule was cut to one split by pipeline, about $5 a month, before it ever billed.",
        post: "azure-data-factory-pricing",
      },
      {
        when: "Jan 2026",
        title: "Handover",
        body: "Passwords and keys moved into Azure Key Vault, and the pipelines, procedures and known quirks were handed over to the agency's incoming team.",
      },
    ],
    results: [
      {
        value: "To the cent",
        label: "Sales match Shopify's own reports",
        meaning: "Gross sales, discounts, returns and units agree month by month, so the reports can be used without checking them against Shopify first.",
      },
      {
        value: "10 + online",
        label: "Shops and the online store in one place",
        meaning: "Retail, online and wholesale sales and stock sit in one database, with a daily stock history for trends.",
      },
      {
        value: "2 h+ → ~30 min",
        label: "Nightly refresh",
        meaning: "Split into logged steps, so a slow or failed step is visible instead of the whole job just running long.",
      },
      {
        value: "$29K → $5",
        label: "Monthly failure-alert estimate",
        meaning: "Every pipeline failure emails the team, at a cost of about $5 a month instead of a five-figure estimate.",
      },
    ],
    continued:
      "We worked on it from April 2025 to January 2026. Once returns and net sales matched Shopify in October, the agency reported the client was very happy with the numbers, and the work moved on to wholesale reporting and alerts before the handover.",
    fit: "If your Shopify or ERP numbers don't match your reports, or a pipeline says it succeeded and the data isn't there, that's the kind of problem I like to work on.",
    shots: [
      {
        src: "/images/work/retail-data-dashboard.webp",
        alt: "Retail business intelligence dashboard mock-up with sales, returns and sales by channel",
        width: 2200,
        height: 2494,
      },
    ],
  },
  {
    slug: "ecommerce-intelligence-etl",
    charts: [
      {
        type: "beforeAfter",
        title: "Catalogue coverage per run",
        before: { value: 15, display: "~15%" },
        after: { value: 75, display: "75%+" },
        change: "5x coverage",
      },
    ],
    hardParts: [
      {
        title: "An API that stops at page ten",
        body: "Keepa returns at most ten pages per query, so one query sees a fraction of a brand's catalogue. Running six different sort orders and de-duplicating the results lifted coverage from about 15% to over 75%.",
        figure: {
          src: "/images/work/diagrams/data-snowpark.webp",
          alt: "Diagram: Keepa, ScaleSERP and SmartyStreets feed Snowpark stored procedures in Snowflake, with batched writes, safe re-runs and a run log",
          width: 1600,
          height: 900,
        },
      },
      {
        title: "Is this seller legitimate?",
        body: "For each product the platform lists who is selling it, then checks each seller against Google results and a verified address (ScaleSERP and SmartyStreets) and ranks them — helping brands find unauthorised sellers.",
      },
    ],
    video: { id: "qYOXeFOOdjY", start: 684 },
    client: "E-commerce intelligence platform",
    name: "From 15% to 75% catalogue coverage on Snowflake",
    title: "Snowflake and Snowpark ETL for E-commerce Product Data",
    description:
      "An idempotent Snowflake and Snowpark ETL enriching 50k–100k+ products per run from Keepa and ScaleSERP — 5x the catalogue coverage and 10–20x faster loads.",
    service: "data-engineering",
    role: "Data engineer",
    region: "United States",
    published: "2026-11-16",
    period: "2025",
    metrics: [
      { value: "75%+", label: "catalogue coverage, up from 15%" },
      { value: "10–20x", label: "faster database loads" },
      { value: "100k+", label: "products per run" },
    ],
    challenge:
      "Keepa's API returns only a limited number of results per search, so the pipeline saw about 15% of each brand's catalogue — and saving one row at a time made every run slow.",
    approach: [
      "Ran each search six ways, sorted differently, and removed the duplicates — coverage rose to over 75% per run.",
      "Saved rows in large batches instead of one at a time, making loads 10–20x faster.",
      "Stored the API's loosely structured data in one consistent shape, and kept within the API's usage limits.",
      "Made every run safe to repeat without creating duplicates, and kept the database structure in version control.",
    ],
    summary:
      "A US e-commerce intelligence platform helps brands see who sells their products on Amazon and whether those sellers are legitimate. Its pipeline only saw about 15% of each brand's catalogue and loaded data one row at a time. We rebuilt it on Snowflake and Snowpark to see over 75% per run and load 10–20x faster.",
    situation: [
      "The platform pulls product, price and seller data for 50,000 to 100,000+ products per run from Keepa, ScaleSERP and other APIs, then ranks each seller so a brand can find unauthorised ones.",
      "Keepa returns at most ten pages per search, so one search only ever saw a fraction of a brand's products. And every row was saved on its own, which made each run slow.",
    ],
    steps: [
      {
        when: "First",
        title: "Seeing the whole catalogue",
        body: "Each search now runs six ways, sorted differently (by sales rank, price, newest and so on), and the results are merged with duplicates removed.",
        result: "Catalogue coverage per run went from about 15% to over 75%.",
      },
      {
        when: "Then",
        title: "Loads in batches, not rows",
        body: "Rows are written in batches of 20 to 100 per statement, and per-product cleanup became a few set-based queries instead of many small ones.",
        result: "Database loads became 10–20x faster.",
      },
      {
        when: "Then",
        title: "Runs you can repeat safely",
        body: "Every procedure can be re-run without creating duplicates: old records are closed and current ones reactivated, so the data always reflects the last successful run. Keepa calls are paced by its token allowance, so long runs don't hit rate limits.",
        result: "A failed or interrupted run is simply run again.",
      },
      {
        when: "Alongside",
        title: "Code you can trace",
        body: "Python inside a Snowflake procedure has no console, so every procedure writes its progress to a log table. A schema sync tool exports tables, views and procedures to version control.",
        result: "Failures can be traced to the step that broke, and the database structure matches the code in every environment.",
      },
    ],
    results: [
      {
        value: "15% → 75%+",
        label: "Catalogue coverage per run",
        meaning: "Brands see most of the sellers offering their products, not a small sample.",
      },
      {
        value: "10–20x",
        label: "Faster database loads",
        meaning: "Runs over 100,000 products finish in a practical time.",
      },
      {
        value: "100k+",
        label: "Products per run",
        meaning: "The pipeline covers large brands' full catalogues.",
      },
    ],
    continued:
      "The project ran in 2025, and the pipeline was left with tests, run logs and its schema in version control.",
    fit: "If an API only gives you part of the data, or your loads crawl one row at a time, that's the kind of pipeline problem I fix.",
    stack: ["Snowflake", "Snowpark", "Python", "Keepa API", "ScaleSERP", "pytest"],
    shots: [],
  },
  {
    slug: "cvr-sports-analytics",
    hardParts: [
      {
        title: "Thousands of events per match file",
        body: "Each match arrives as a ~3 MB XML file with 3,000–4,000 events. Re-reading hundreds of files for every report isn't possible, so the useful statistics are computed once, at upload, and stored — reports read the results, not the raw events.",
      },
    ],
    video: { id: "3rp6xjwwaK0", start: 283 },
    client: "CVR Sports Analytics",
    name: "Rugby league analytics that answer in seconds",
    title: "CVR: Rugby League Analytics Platform (Node, MongoDB, Angular)",
    description:
      "A rugby league analytics platform for NRL, Super League and NSW Cup: KPIs computed once at ingestion, fast MongoDB reports and an Angular 9 to 17 upgrade.",
    service: "full-stack-development",
    role: "Full-stack and data engineer",
    region: "Australia",
    published: "2026-11-16",
    period: "2023 – present",
    metrics: [
      { value: "3", label: "competitions covered" },
      { value: "9 → 17", label: "Angular versions upgraded" },
      { value: "1×", label: "KPIs computed per match, not per query" },
    ],
    challenge:
      "Coaches and analysts needed team and player reports across NRL, Super League and NSW Cup. Recomputing metrics from raw match events on every report made queries slow and complex.",
    approach: [
      "Calculated each match's statistics once, when the match file is uploaded, and stored them per player, team, quarter and 10-minute window — reports read the results instead of recalculating.",
      "Sped up the database (MongoDB) with indexes that match how reports really read data, and time limits on the heaviest queries.",
      "Led the upgrade from Angular 9 to 17, removed an outdated security workaround, and fixed the data tables the upgrade broke.",
      "Added PDF export to every report, and match uploads that process in the background so nobody waits.",
    ],
    summary:
      "CVR Sports Analytics gives rugby league coaches and analysts team and player reports across the NRL, Super League and NSW Cup. I've worked on the platform since 2023: statistics are now worked out once when a match is uploaded, so reports that used to be built by hand in Excel come back in seconds.",
    situation: [
      "Every match arrives as a roughly 3 MB XML file with 3,000 to 4,000 events: every tackle, carry and error. Analysts built their team and player reports by hand in spreadsheets.",
      "Working the statistics out from raw events every time someone opened a report made the queries slow and complicated, and the front end was several Angular versions behind.",
    ],
    steps: [
      {
        when: "From Feb 2023",
        title: "Work it out once, at upload",
        body: "When a match file is uploaded, its statistics are calculated once and stored per player, team, quarter and 10-minute window. Reports read those results instead of re-reading hundreds of match files.",
        result: "Reports that used to be built in Excel come straight from the platform, filtered by competition, season, team and match.",
      },
      {
        when: "Then",
        title: "A database tuned to the reports",
        body: "MongoDB indexes now follow how the reports actually read data, independent reads run in parallel, team-versus-opponent figures come from one query, and the heaviest queries have time limits.",
        result: "Heavy reports can't hang the database, and everyday ones answer in seconds.",
      },
      {
        when: "Later",
        title: "Angular 9 to 17",
        body: "I led the front-end upgrade from Angular 9 to 17, removed an outdated security workaround the old build needed, cleared out unused packages and fixed the data tables the upgrade broke.",
        result: "The app runs on a supported version and builds without legacy flags.",
      },
      {
        when: "Later",
        title: "PDFs and background uploads",
        body: "Every report view can be exported to PDF without touching the live page, and match uploads are processed in the background.",
        result: "Analysts share reports as files, and nobody waits for a match to finish processing.",
      },
    ],
    results: [
      {
        value: "3",
        label: "Competitions covered",
        meaning: "NRL, Super League and NSW Cup in one platform.",
      },
      {
        value: "1×",
        label: "Statistics computed per match",
        meaning: "Worked out at upload, not on every report, so reports stay fast as seasons pile up.",
      },
      {
        value: "9 → 17",
        label: "Angular versions upgraded",
        meaning: "The front end is current and maintainable again.",
      },
    ],
    continued:
      "The work has continued since February 2023. The client wrote on Upwork that the attention to detail in data modelling, ETL and integration was outstanding.",
    fit: "If your reports recalculate everything every time someone opens them, or your Angular app is stuck on an old version, that's the kind of work I do.",
    stack: ["Node.js", "Express", "MongoDB", "Angular 17", "AG Grid", "jsPDF"],
    shots: [
      {
        src: "/images/work/cvr1.webp",
        alt: "CVR team comparison report ranking NRL teams by metres, tackle breaks and errors",
        width: 1600,
        height: 983,
      },
      {
        src: "/images/work/cvr2.webp",
        alt: "CVR rugby league analytics report view",
        width: 1360,
        height: 820,
      },
    ],
  },
  {
    slug: "carlister-pricing-platform",
    hardParts: [
      {
        title: "Cron jobs that took the database down",
        body: "Scheduled refreshes opened more connections than the managed PostgreSQL allowed, and queries started timing out. One shared Prisma client behind PgBouncer, with a fixed connection limit, fixed it.",
        figure: {
          src: "/images/work/diagrams/carlister-connections.webp",
          alt: "Code: one shared Prisma client per service behind PgBouncer, and the script used to diagnose active Postgres connections",
          width: 1600,
          height: 1000,
        },
      },
    ],
    video: { id: "3rp6xjwwaK0", start: 19 },
    client: "CarLister",
    cover: { src: "/images/work/cover-carlister.webp", alt: "CarLister page of cars priced under their market value", width: 1200, height: 750 },
    name: "Automotive pricing intelligence from six data providers",
    title: "CarLister: Automotive Pricing Platform in Next.js and Express",
    description:
      "A Next.js and Express platform joining six automotive data providers into one search, valuation and deal-alert workflow, with four cache layers to cut API costs.",
    service: "full-stack-development",
    role: "Full-stack engineer",
    region: "United States",
    published: "2026-11-16",
    period: "2025",
    metrics: [
      { value: "6", label: "data providers integrated" },
      { value: "4", label: "cache layers" },
      { value: "21", label: "API endpoints" },
    ],
    challenge:
      "Dealers were checking MarketCheck, vAuto, MMR, Carfax and others by hand to decide whether a car was a good deal — one search at a time.",
    approach: [
      "Joined six providers (MarketCheck, vAuto, AccuTrade, MMR, Carfax, SendGrid) into one search, valuation and alert flow.",
      "Built a deal finder whose price source and rules can be changed in settings, without releasing new code.",
      "Turned saved searches into scheduled jobs: fetch new listings, add prices, score each deal and email the good ones.",
      "Added four layers of caching so the same paid data isn't fetched twice, and fixed the database running out of connections.",
    ],
    summary:
      "CarLister (TheCarSniper) helps US car dealers find cars priced below what they're worth. Dealers used to check MarketCheck, vAuto, MMR, Carfax and others by hand, one search at a time. We built one platform that pulls them together, scores every listing, and emails the good deals.",
    situation: [
      "To decide whether a used car is a good buy, a dealer compares its asking price with valuations from several paid services. Doing that by hand for every listing meant most good deals were gone before anyone checked them.",
      "Every lookup against those services costs money, and some of them had no limit on calls, so a bug in a loop could run up a large bill.",
    ],
    steps: [
      {
        when: "First",
        title: "Six data providers, one search",
        body: "We joined MarketCheck, vAuto, AccuTrade, MMR and Carfax into one search, valuation and alert flow in Next.js and Express, with SendGrid for email. A dealer searches once and sees listings with their valuations side by side.",
        result: "One screen replaces a morning of tabs and spreadsheets.",
      },
      {
        when: "Then",
        title: "A deal finder the client can tune",
        body: "Which valuation counts (vAuto or MMR) and how far below it a car must be priced are settings in the database, not code.",
        result: "The client changes what counts as a good deal without waiting for a release.",
      },
      {
        when: "Then",
        title: "Saved searches that run themselves",
        body: "A saved search becomes a scheduled job: fetch new listings, add valuations, score each one, and email the good deals.",
        result: "Dealers hear about a good car when it is listed, not when they next think to look.",
      },
      {
        when: "Alongside",
        title: "Don't pay for the same data twice",
        body: "Four caches (searches, listings, valuations and price predictions) keep paid results until they expire, including empty results. Our own circuit breakers cap calls per run and stop after repeated failures, and a daily probe checks each valuation provider and emails when one starts failing.",
        result: "Lower API bills, and no runaway loop against an unlimited API.",
      },
    ],
    results: [
      {
        value: "6",
        label: "Data providers in one workflow",
        meaning: "Search, valuation and alerts happen in one place instead of five websites.",
      },
      {
        value: "4",
        label: "Cache layers",
        meaning: "The same paid lookup isn't bought twice.",
      },
      {
        value: "21",
        label: "API endpoints",
        meaning: "A complete back end for search, deals, saved searches and alerts.",
      },
    ],
    continued:
      "The platform was built in 2025, including provider health monitoring so the client knows when an upstream service is failing.",
    fit: "If your team checks several paid data sources by hand to make a decision, that's the kind of workflow I automate.",
    stack: ["Next.js 15", "React 19", "TypeScript", "TanStack Query", "Express 5", "Prisma", "PostgreSQL", "SendGrid"],
    shots: [
      {
        src: "/images/work/carlister-app.webp",
        alt: "Good Deals page listing cars priced under their MMR and vAuto valuations, with the price difference for each",
        width: 1400,
        height: 900,
      },
    ],
  },
  {
    slug: "tarmac-tailors",
    own: true,
    client: "Tarmac Tailors",
    site: "https://tarmactailors.com",
    cover: { src: "/images/work/cover-tarmac-tailors.webp", alt: "Tarmac Tailors home page: made-to-measure race leathers, with a rider at a race track", width: 1600, height: 1000 },
    name: "My own race-leathers brand, from empty repo to indexed site",
    title: "Tarmac Tailors: A Fast Next.js Site for My Own Brand",
    description:
      "How I built the site for my own made-to-measure race leathers brand: static Next.js, 98–100 on mobile Lighthouse, and all 29 pages indexed in three weeks.",
    service: "full-stack-development",
    role: "Founder and developer",
    region: "Pakistan, for riders in the US",
    published: "2026-12-28",
    period: "December 2026",
    metrics: [
      { value: "98–100", label: "mobile Lighthouse performance" },
      { value: "29 of 29", label: "pages indexed by Google" },
      { value: "3 weeks", label: "or less from launch to fully indexed" },
    ],
    challenge:
      "Tarmac Tailors is a new brand with no name recognition, selling something riders research carefully before they buy. The site had to be found and trusted before there was anything to order.",
    approach: [
      "Built the site as a Next.js static export, so every page is plain HTML served from a CDN.",
      "Wrote product pages and rider guides around the questions riders search for, with sources.",
      "Added a live colour preview to the one-piece and two-piece suit pages.",
      "Set up structured data, a sitemap, analytics and Search Console from the start.",
    ],
    summary:
      "Tarmac Tailors is my own brand: made-to-measure motorcycle race leathers, cut in Sialkot, Pakistan. I designed and built the site myself. It is still pre-launch, so this is a story about speed and being found on Google, not about sales.",
    situation: [
      "A custom race suit is an expensive thing to buy from a brand you have never heard of. Riders compare leather, armour, safety ratings, fit and price before they contact anyone.",
      "A new domain also starts with no standing on Google. So the site had to load fast on a phone, answer those questions properly and be easy for Google to read from the first day.",
    ],
    steps: [
      {
        when: "First",
        title: "A static site with nothing to slow it down",
        body: "Next.js builds every page to plain HTML ahead of time, and Vercel serves it from its CDN. There is no database or server to wait for.",
        result: "98–100 for mobile performance on the four live pages tested on 28 December 2026.",
      },
      {
        when: "Then",
        title: "Guides that answer what riders ask",
        body: "Eleven guides cover how to measure, how a suit should fit, kangaroo against cowhide, CE ratings, track-day rules and what custom suits cost across brands. Facts were checked against primary sources where they exist, and the sources are listed on the page.",
        result: "The price comparison is the page Google shows most often.",
      },
      {
        when: "Then",
        title: "See your colours before you ask",
        body: "On the one-piece and two-piece suit pages, choosing a base colour, accent or perforation pattern redraws the suit straight away, front and back. It is a drawing made in code, so there are no extra photos to download.",
        result: "Riders can try a colour scheme without waiting for a mock-up.",
      },
      {
        when: "Alongside",
        title: "Lighter images",
        body: "Every photo gets a WebP version in sizes for phones and desktops, with JPEG as the fallback.",
        result: "The pages measured before and after got 37–49% lighter.",
      },
    ],
    results: [
      {
        value: "98–100",
        label: "Mobile Lighthouse performance",
        meaning: "Home, products, a suit page and a guide, each tested three times on the live site.",
      },
      {
        value: "29 of 29",
        label: "Pages indexed",
        meaning: "Every page in the sitemap is in Google's index, checked in Search Console three weeks after launch.",
      },
      {
        value: "11",
        label: "Rider guides",
        meaning: "Each one answers a real question and links to the product it helps with.",
      },
    ],
    hardParts: [
      {
        title: "Analytics that looked installed but recorded nothing",
        body: "For the first week Google Analytics showed no visits at all. The tag loaded without errors, but a small helper passed Google an array where it expects the browser's own arguments object, and Google ignores arrays without a warning. One line fixed it.",
      },
      {
        title: "Product data for things you can't order yet",
        body: "Google rejects product data that has no price, review or rating, and there are no reviews yet. But nothing is on sale yet. Each product now publishes its expected price range and is marked as unavailable, which is both valid and true.",
      },
    ],
    continued:
      "The site is live and collecting a waitlist until orders open. New guides are chosen from what Search Console shows riders looking for.",
    fit: "If you're launching a brand or a product and need a site that is fast and readable by Google from day one, this is how I'd build yours.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Vercel", "Search Console", "GA4"],
    shots: [
      {
        src: "/images/work/tarmac-tailors-home.webp",
        alt: "Tarmac Tailors home page: the headline Made-to-measure race leathers beside a rider on a black motorcycle at a race track",
        width: 1384,
        height: 865,
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return WORK.find((w) => w.slug === slug);
}

export function workForService(slugs: string[]) {
  return slugs.map((s) => getCaseStudy(s)).filter((w): w is CaseStudy => Boolean(w));
}

// Earlier and smaller projects, shown as a list on /work.
export const MORE_PROJECTS: {
  name: string;
  summary: string;
  stack: string[];
}[] = [
  {
    name: "Helpicon mobile app",
    summary: "React Native app for the Swedish services marketplace: Twilio chat, Agora video calls, Google Maps, secure payments, tasks and reviews. Published on the App Store and Google Play.",
    stack: ["React Native", "Twilio", "Agora", "Google Maps"],
  },
  {
    name: "LegacySuite",
    summary: "Digital legacy and estate planning: wills, beneficiaries, secure password sharing and non-custodial crypto wallet monitoring, with role-based access.",
    stack: ["Angular", "NestJS", "PostgreSQL", "Web3.js"],
  },
  {
    name: "CHAINSCAN NFT explorer",
    summary: "Ethereum NFT analytics: millions of records indexed from Alchemy into PostgreSQL with composite indexes, plus Web3 sign-in and wallet connection.",
    stack: ["Next.js", "PostgreSQL", "Alchemy", "Web3.js"],
  },
  {
    name: "FashionXotics",
    summary: "High-volume fashion store with server-rendered listings hydrated into Redux, large size and colour matrices, fast filters and Stripe and PayPal checkout.",
    stack: ["Next.js", "Redux", "Strapi", "Stripe"],
  },
  {
    name: "ResIhop carpooling app",
    summary: "Ride-sharing app matching drivers and passengers: route planning and distance with Google Maps, recurring schedules, ride matching and in-app messages.",
    stack: ["React Native", "Node.js", "PostgreSQL", "Google Maps"],
  },
  {
    name: "Facebook group automation",
    summary: "Headless Playwright pipeline that collects engagement points across Facebook groups, handles device-based 2FA, runs five pages in parallel and syncs results to a back end.",
    stack: ["Node.js", "Playwright"],
  },
  {
    name: "Amazon catalogue operations",
    summary: "Automation for a 130,000+ product Amazon catalogue: inventory updates, listing SEO, shipment tracking and pricing analysis with Keepa data.",
    stack: ["Python", "Node.js", "Amazon APIs", "Keepa"],
  },
];
