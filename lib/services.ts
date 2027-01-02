export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  /** <title> — subject first, at most ~60 chars with the name suffix. */
  title: string;
  /** Meta description, ~150–160 chars, answer first. */
  description: string;
  h1: string;
  /** One line for cards. */
  summary: string;
  intro: string;
  forYouIf: string[];
  deliverables: { title: string; body: string }[];
  stack: string[];
  work: string[];
  faqs: Faq[];
  /** A narrower page under a main service: kept off the home page and the Work page, linked from its parent. */
  parent?: string;
  /** Posts to list besides the ones whose `service` is this page. */
  posts?: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "full-stack-development",
    name: "Full-stack web development",
    title: "Full-Stack Developer for Hire — Next.js, Node, AWS",
    description:
      "Hire a senior full-stack developer to build or rescue your product: Next.js and Node.js apps, technical SEO and Core Web Vitals, payments and AWS deployment.",
    h1: "Full-stack development for SaaS products",
    summary: "Next.js front ends, Node.js, Laravel and FastAPI back ends, payments and the AWS they run on — built or rescued.",
    intro:
      "I design, build and ship complete web products — the interface, the API, the database and the cloud it runs on. Greenfield builds or taking over a codebase that has stalled, I own it end to end and leave it documented.",
    forYouIf: [
      "Your site is slow or invisible on Google and you need it fixed at the code level.",
      "You need an MVP built properly the first time, not rewritten in six months.",
      "Your app works but is slow, fragile or expensive to run.",
      "You need payments, messaging or third-party integrations done right.",
      "Your previous developer left and nobody understands the codebase.",
    ],
    deliverables: [
      {
        title: "Web apps in Next.js and React",
        body: "Fast, accessible web apps that Google can read, built in TypeScript with a consistent design system.",
      },
      {
        title: "APIs and back ends",
        body: "Node.js, NestJS, Laravel and FastAPI back ends on PostgreSQL, MySQL or DynamoDB, with user roles, automated tests and a record of who changed what.",
      },
      {
        title: "Payments and integrations",
        body: "Stripe, Swish and PayPal checkouts with subscriptions and commission splits, Tabby, Tamara and MyFatoorah for the Gulf, plus chat, email and partner integrations.",
      },
      {
        title: "Mobile apps in Flutter",
        body: "Flutter apps on the same back end as your website — like the barcode-scanning app a LEGO store uses to receive, list and sell stock straight into WooCommerce.",
      },
      {
        title: "WordPress and WooCommerce",
        body: "Custom themes instead of page builders, and WooCommerce stores kept in sync with your stock and pricing systems.",
      },
      {
        title: "Technical SEO and Core Web Vitals",
        body: "Pages Google can read and rank, with speed scores in the high 90s — one store went from 137 to 16,931 weekly views in Google search.",
      },
      {
        title: "Cloud, CI/CD and DevOps",
        body: "Hosting on AWS or Vercel, set up as code with Terraform and Docker, with automatic deploys and alerts when something breaks.",
      },
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "Laravel",
      "NestJS",
      "FastAPI",
      "Flutter",
      "PostgreSQL",
      "Supabase",
      "Prisma",
      "WordPress",
      "AWS",
      "Terraform",
      "Docker",
      "Stripe",
    ],
    work: ["brickdistrict-seo-ecommerce", "insurance-lead-gen-sites", "the-gala-events-marketplace", "helpicon-marketplace", "carlister-pricing-platform", "cvr-sports-analytics"],
    faqs: [
      {
        q: "Can you take over an existing codebase?",
        a: "Yes — most of my engagements start that way. I begin with a short audit of the architecture, deploys and the riskiest parts of the code, then fix what blocks you before adding features.",
      },
      {
        q: "Do you handle hosting and deployment?",
        a: "Yes. I set up AWS or Vercel infrastructure as code with Terraform, CI/CD pipelines and monitoring, so deploys are automatic and reversible.",
      },
      {
        q: "How do we work together across time zones?",
        a: "I work remotely with clients in the US, Canada, the UK, Sweden, Saudi Arabia and Australia, with regular written updates and overlap hours for calls. You get access to the repository and the board from day one.",
      },
      {
        q: "Do you work through Upwork or directly?",
        a: "Either. Many clients start on Upwork for the payment protection and move to a direct contract later.",
      },
    ],
  },
  {
    slug: "technical-seo",
    name: "Technical SEO",
    title: "Technical SEO Developer for Hire — Speed, Schema, Indexing",
    description:
      "Technical SEO from a developer: faster pages, structured data, indexing fixes and content people want. One store went from 137 to 16,931 weekly impressions.",
    h1: "Technical SEO, fixed in the code",
    summary: "Faster pages, structured data and indexing fixed in the code, then content people actually search for.",
    intro:
      "Most SEO problems are code problems: slow pages, pages Google won't index, product details it can't read. I fix them where they live, then help you publish what people actually search for. One LEGO store went from 137 to 16,931 weekly Google impressions.",
    forYouIf: [
      "Google has indexed only part of your site.",
      "Your pages are slow on mobile and your speed scores are in the red.",
      "You are moving to a new site or platform and can't afford to lose rankings.",
      "You run many sites or locations and need pages created at scale.",
      "Nobody can tell you which pages bring visitors and which don't.",
    ],
    deliverables: [
      {
        title: "Speed and Core Web Vitals",
        body: "Lighter pages that load fast on a phone. On one store the home page went from 60 to 98 on Google's mobile speed test, with its main content showing in 2.2 s instead of 9.1 s.",
      },
      {
        title: "Indexing and site structure",
        body: "Sitemaps, canonical URLs, a redirect for every old link, and near-empty pages kept out of the index, so Google spends its time on the pages that matter.",
      },
      {
        title: "Structured data",
        body: "Product, FAQ, article and breadcrumb data that tells Google exactly what each page is, and makes it eligible for rich results.",
      },
      {
        title: "Content at scale",
        body: "Product descriptions, buying guides and location pages created from your own data, and checked before they go live.",
      },
      {
        title: "Tracking and reporting",
        body: "Search Console, Bing, Google Analytics and Merchant Center set up properly, with search data from several tools in one dashboard.",
      },
    ],
    stack: ["Search Console", "Schema.org", "Lighthouse", "Next.js", "WordPress", "GA4", "Bing Webmaster Tools", "IndexNow"],
    work: ["brickdistrict-seo-ecommerce", "insurance-lead-gen-sites"],
    faqs: [
      {
        q: "How is technical SEO different from regular SEO?",
        a: "Regular SEO is mostly content and links. Technical SEO makes sure Google can find, load and understand every page: speed, indexing, redirects and structured data. Without it, good content can still fail to rank.",
      },
      {
        q: "How long until I see results?",
        a: "Speed and indexing fixes show up in Search Console within weeks. On one store, weekly Google impressions went from 154 to 5,280 in the three weeks after the new site went live, and kept climbing.",
      },
      {
        q: "Can you move my site without losing rankings?",
        a: "Yes. Every old URL gets a single redirect to its new page, the old and new sites are compared page by page before launch, and Search Console is watched afterwards. BrickDistrict moved off its page builder with all 519 pages checked.",
      },
      {
        q: "Do you work on WordPress or only on custom code?",
        a: "Both. I have done technical SEO on a WooCommerce store with a custom WordPress theme, and on a Next.js platform that runs 19 sites from one codebase.",
      },
      {
        q: "Do you write the content too?",
        a: "I build what makes content work at scale — descriptions generated from source data, buying guides and location pages — and check it before it is published. Your team or a writer can own the voice.",
      },
    ],
  },
  {
    slug: "woocommerce-seo-speed",
    parent: "technical-seo",
    name: "WooCommerce SEO and speed",
    title: "WooCommerce SEO and Speed for Large Catalogues",
    description:
      "WooCommerce SEO and speed for stores with big catalogues: fast mobile pages, quick product saves, product data and buying guides. One store: 137 to 16,931.",
    h1: "WooCommerce SEO and speed for stores with big catalogues",
    summary: "Fast mobile pages, quick product saves, clean product data and buying guides for WooCommerce stores with large catalogues.",
    intro:
      "A big WooCommerce catalogue is slow in two places: on a shopper's phone and in your own admin. I fix both in the code, give Google clean data for every product, and add the buying guides that bring searchers in. One LEGO store went from 137 to 16,931 weekly Google impressions.",
    forYouIf: [
      "Your store has hundreds or thousands of products and pages feel heavy on a phone.",
      "Saving or bulk-editing products is slow enough that your team puts it off.",
      "You pay for ads, but product pages load slowly or the conversion numbers look wrong.",
      "Google has indexed only part of your catalogue, or shows your products without price or stock.",
      "A page builder is slowing the site down and you're worried a rebuild will cost you rankings.",
    ],
    deliverables: [
      {
        title: "Mobile speed on every template",
        body: "Home, category and product pages that load fast on a phone. On one store the home page went from 60 to 98 on Google's mobile test, and category and product pages score 99–100.",
      },
      {
        title: "Fast product saves and bulk edits",
        body: "Find what runs on every save and stop it. One store's product save went from about 34 s to 1.87 s, so a two-hour catalogue pass now takes about eleven minutes.",
      },
      {
        title: "Product data Google can use",
        body: "Brand, barcode, price and return policy in structured data, a Google Shopping feed, and search titles that answer what buyers check first.",
      },
      {
        title: "Catalogue content at scale",
        body: "Product descriptions generated from your own data and checked before they go live, plus buying guides for what customers search. On one store the guides earn most of its impressions.",
      },
      {
        title: "Moving off a page builder safely",
        body: "A custom theme, with every old URL redirected and every page compared before launch. BrickDistrict moved with all 519 pages checked.",
      },
      {
        title: "Tracking you can trust",
        body: "Search Console, GA4 sales tracking, and Meta's pixel with the Conversions API, set up so your ad numbers reflect real shoppers.",
      },
    ],
    stack: ["WooCommerce", "WordPress", "PHP", "Schema.org", "Search Console", "Lighthouse", "GA4", "Merchant Center"],
    work: ["brickdistrict-seo-ecommerce"],
    posts: ["woocommerce-product-save-slow", "beaver-builder-to-custom-theme", "conversions-api-vs-meta-pixel"],
    faqs: [
      {
        q: "Isn't this just a caching plugin?",
        a: "No. A caching plugin can make a big store slower: on one store, the caching plugin's save hooks were why each product save took about 34 seconds. I fix the theme, the templates and what runs on save, and use caching only where it helps.",
      },
      {
        q: "Can you speed up WooCommerce without rebuilding the site?",
        a: "Often, yes. I measure each template and the admin save first, then fix the biggest causes. A new theme is worth it when a page builder is the bottleneck, as it was on BrickDistrict.",
      },
      {
        q: "Will a new theme lose my rankings?",
        a: "Not if every old URL redirects to its new page and each page is compared before launch. BrickDistrict switched themes on 13 October 2026 with all 519 pages checked; weekly Google impressions went from 154 the week before to 16,931 by early December.",
      },
      {
        q: "How long until I see results?",
        a: "Speed and indexing fixes show up in Search Console within weeks. Content takes longer: on BrickDistrict, impressions grew most once the buying guides were live, and weekly clicks went from 9 to 280. Click-through is the next thing being improved.",
      },
    ],
  },
  {
    slug: "ai-integration",
    name: "AI integration",
    title: "AI Integration Developer — OpenAI, LangChain, RAG",
    description:
      "Add AI features that earn their cost: OpenAI and LangChain integrations, semantic search and recommendations with vector databases, and LLM cost reduction.",
    h1: "AI integration for products that need to stay affordable",
    summary: "OpenAI and LangChain features — matching, search, summaries — with the cost per user kept in check.",
    intro:
      "I add AI features to real products — matching, recommendations, summarisation, search and content written by AI — and keep the bill under control. On one platform I cut model spend sharply by choosing the model per feature and capping tokens, with output quality held.",
    forYouIf: [
      "You want AI features in an existing product, not a demo that breaks in production.",
      "Your OpenAI bill is growing faster than your users.",
      "You need search or recommendations that understand meaning, not keywords.",
      "You want summaries, digests or automation built on your own data.",
    ],
    deliverables: [
      {
        title: "LLM features in your product",
        body: "OpenAI and LangChain features built into your back end, with checks on what the AI returns, retries when it fails and a log of every call.",
      },
      {
        title: "Semantic search and matching",
        body: "Search, matching and recommendations that understand meaning, and chatbots that answer from your own documents (RAG).",
      },
      {
        title: "Cost and quality control",
        body: "Model selection, token limits and per-feature cost tracking so every AI feature has a known price per user.",
      },
      {
        title: "AI content you can publish",
        body: "Pages and product descriptions generated from your own data one section at a time, each section checked and corrected before it is saved.",
      },
      {
        title: "Automation pipelines",
        body: "Scheduled jobs that summarise conversations, classify content and generate reports from your data.",
      },
    ],
    stack: ["OpenAI", "LangChain", "Pinecone", "Embeddings", "RAG", "AI agents", "NestJS", "Python", "PostgreSQL"],
    work: ["wesion-ai-matching", "ai-content-pipeline", "helpicon-marketplace", "insurance-lead-gen-sites"],
    faqs: [
      {
        q: "Which AI models do you work with?",
        a: "Mostly OpenAI's GPT models through the API, orchestrated with LangChain, and vector databases such as Pinecone. I pick the cheapest model that meets the quality bar for each feature.",
      },
      {
        q: "How do you keep LLM costs down?",
        a: "By measuring each feature separately, moving tasks that did not need a reasoning model to a smaller one, limiting tokens per use case and tuning temperature — then checking output quality against the old results.",
      },
      {
        q: "Can you add AI to my existing app?",
        a: "Yes. AI features are usually a new service or module beside your current back end, so they can be added without a rewrite.",
      },
      {
        q: "Is my data sent to OpenAI used for training?",
        a: "Data sent through the OpenAI API is not used to train their models by default. I also keep personal data out of prompts where it is not needed.",
      },
    ],
  },
  {
    slug: "data-engineering",
    name: "Data engineering",
    title: "Data Engineer for Hire — Azure Data Factory, Snowflake",
    description:
      "Freelance data engineer for warehouses and ETL: Azure Data Factory, Azure SQL, Snowflake and Power BI. One trusted source of numbers across Shopify, NetSuite and more.",
    h1: "Data engineering: one source of truth for your numbers",
    summary: "Data pipelines and warehouses on Azure, so every team reads the same numbers.",
    intro:
      "I build data warehouses and ETL pipelines that pull your ERP, e-commerce and operations systems into one model — so finance, operations and leadership read the same numbers, refreshed automatically.",
    forYouIf: [
      "Your reports are assembled by hand in spreadsheets every week.",
      "Shopify, NetSuite and your other systems disagree about the same sale.",
      "Dashboards are slow or nobody trusts them.",
      "Your cloud data bill is higher than it should be.",
    ],
    deliverables: [
      {
        title: "Data warehouses",
        body: "One central database on Azure SQL or Snowflake, organised around the questions the business asks, with history kept for trends.",
      },
      {
        title: "ETL and ELT pipelines",
        body: "Azure Data Factory and Python pipelines that load only what changed, cope when source systems change, and alert you when a run fails.",
      },
      {
        title: "Integrations",
        body: "Shopify (REST and GraphQL), NetSuite, UKG, Apparel Magic, Keepa and other APIs reconciled into one model.",
      },
      {
        title: "Reporting views and snapshots",
        body: "The SQL views and automated weekly and monthly snapshots that Power BI reads for revenue, backlog, inventory and hours.",
      },
    ],
    stack: ["Azure Data Factory", "Azure SQL", "T-SQL", "Snowflake", "Snowpark", "Python", "Power BI", "Databricks"],
    work: ["mechanical-contractor-data-warehouse", "shopify-retail-data-warehouse", "ecommerce-intelligence-etl"],
    faqs: [
      {
        q: "Which data platforms do you use?",
        a: "Azure Data Factory with Azure SQL for most warehouse builds, Snowflake with Snowpark (Python) for large catalogue and enrichment pipelines, and SQL views shaped for Power BI reports.",
      },
      {
        q: "Can you fix numbers that do not match between systems?",
        a: "Yes. On one retail project I traced a persistent gap between Shopify's reports and the warehouse to how Shopify dates each line of edited and refunded orders, and rebuilt the pipeline on GraphQL so the numbers matched to the cent.",
      },
      {
        q: "How long does a data warehouse take?",
        a: "A first version covering one or two source systems and the key reports is usually a few weeks. Each further source is added as its own increment.",
      },
      {
        q: "Will it be expensive to run?",
        a: "Cost is part of the design. On one Azure project I caught a failure-alert rule split by every pipeline and activity before it ever billed; split by pipeline only, it costs about $5 a month and still names the pipeline that failed.",
      },
    ],
  },
];

/** The four main services; narrower pages hang off one of them. */
export const MAIN_SERVICES = SERVICES.filter((s) => !s.parent);

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
