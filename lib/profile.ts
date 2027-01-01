export const EXPERIENCE = [
  {
    company: "US marketing agency",
    region: "USA",
    role: "Full-stack and AI engineer",
    period: "Sep 2026 – present",
    summary: "Next.js and Supabase platform that builds client sites and writes their pages with AI; 19 insurance lead-gen sites from one codebase.",
  },
  {
    company: "BrickDistrict",
    region: "Canada",
    role: "Full-stack developer",
    period: "Jul 2026 – present",
    summary: "FastAPI back end and Flutter scanner app keeping a WooCommerce shop's stock right; custom theme took mobile Lighthouse from 60 to 98.",
  },
  {
    company: "The Gala",
    region: "Saudi Arabia",
    role: "Back-end and DevOps engineer",
    period: "May 2026 – present",
    summary: "Took over a live events marketplace: Laravel on AWS Elastic Beanstalk, three payment providers, and a closed login bypass.",
  },
  {
    company: "US children's clothing brand",
    region: "USA",
    role: "Data engineer",
    period: "Apr 2025 – Jan 2026",
    summary: "About 45 Data Factory pipelines unifying Shopify and Apparel Magic; matched Shopify sales to the cent.",
  },
  {
    company: "US mechanical contractor",
    region: "USA",
    role: "Data engineer",
    period: "Mar 2025 – Jan 2026",
    summary: "Azure warehouse copying ~200 app tables nightly beside NetSuite; UKG hours matched to the hundredth over three years.",
  },
  {
    company: "Helpicon",
    region: "Sweden",
    role: "Senior back-end and DevOps engineer",
    period: "Sep 2023 – Mar 2026",
    summary: "Stripe and Swish payments, Twilio messaging, ECS/EKS and Terraform for 10,000+ users.",
  },
  {
    company: "Wesion (Abundance Movement)",
    region: "UK",
    role: "Full-stack and AI engineer",
    period: "Apr 2023 – Aug 2026",
    summary: "NestJS back end and 11 AI services on OpenAI and Pinecone; model spend cut by choosing the model per feature.",
  },
  {
    company: "CVR Sports Analytics",
    region: "Australia",
    role: "Full-stack and data engineer",
    period: "Feb 2023 – present",
    summary: "Rugby league analytics on Node.js and MongoDB; Angular 9 to 17 upgrade.",
  },
  {
    company: "Frizhub",
    region: "Pakistan",
    role: "Full-stack developer",
    period: "Nov 2022 – Aug 2023",
    summary: "CHAINSCAN Ethereum NFT analytics: millions of records indexed into PostgreSQL.",
  },
  {
    company: "P2G Global Services",
    region: "USA",
    role: "Back-end developer",
    period: "Nov 2021 – 2023",
    summary: "Automation for a 130k+ product Amazon catalogue: inventory, shipments and analytics.",
  },
] as const;

export const CERTIFICATIONS = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    url: "https://www.credly.com/badges/9f649e53-5fca-4a2b-9d32-935d3da280f1/public_url",
    badge: "/images/certs/aws.webp",
    expired: false,
  },
  {
    name: "Certified Kubernetes Application Developer (CKAD)",
    issuer: "The Linux Foundation",
    url: "https://www.credly.com/badges/bea98d78-b0ee-4171-9e06-146ebde91bbf/public_url",
    badge: "/images/certs/ckad.webp",
    expired: false,
  },
  {
    name: "HashiCorp Certified: Terraform Associate",
    issuer: "HashiCorp",
    url: "https://www.credly.com/badges/41cf43ff-e454-4191-8174-e54ee6856a14/public_url",
    badge: "/images/certs/terraform.webp",
    // Expired August 2026 (Credly). Never shown as current: hidden from the home page and the Person schema.
    expired: true,
    held: "2024 – Aug 2026",
  },
] as const;

export const SKILLS = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "PHP", "T-SQL"] },
  { group: "Front end", items: ["React", "Next.js", "Angular", "Flutter", "TanStack Query", "Tailwind CSS"] },
  { group: "Back end", items: ["Node.js", "NestJS", "Express", "Laravel", "FastAPI", "REST", "GraphQL", "Microservices"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Azure SQL", "Snowflake", "DynamoDB", "Supabase", "Redis", "Azure Data Factory", "Power BI"] },
  { group: "AI", items: ["OpenAI", "LangChain", "Pinecone", "Embeddings", "RAG", "AI agents"] },
  { group: "Cloud & DevOps", items: ["AWS", "Azure", "Vercel", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "Jenkins"] },
  { group: "Commerce & payments", items: ["Shopify", "WooCommerce", "WordPress", "Stripe", "Swish", "Tabby", "Tamara", "MyFatoorah"] },
] as const;

// Real client reviews, quoted from Upwork and Fiverr (… marks a cut). No photos:
// the old site used stock portraits, which undercuts the reviews themselves.
// `key` is the part the home page highlights; it must appear word for word in `quote`.
export const REVIEWS = [
  {
    quote:
      "I had the pleasure of working with Safyan on the development of a Sports Analytics Data Warehouse and Reporting System. … He effectively designed and implemented a robust data warehouse architecture, ensuring scalability and efficiency. His attention to detail in data modeling, ETL processes, and integration was outstanding.",
    key: "His attention to detail in data modeling, ETL processes, and integration was outstanding.",
    author: "Will Badel",
    context: "Sports analytics data warehouse",
    platform: "Upwork",
  },
  {
    quote:
      "BEST software developer on upwork, followed the brief perfectly and executed within timelines, great communication and would HIGHLY recommend for any technical project.",
    key: "followed the brief perfectly and executed within timelines",
    author: "Nick Jarvis",
    context: "Fixed-price project",
    platform: "Upwork",
  },
  {
    quote:
      "This project ended up significantly more complicated than expected because we aimed to add functionalities to an existing front- and backend system and to create a new CMS to integrate with the existing custom website. Despite the complexities and limitations, Safyan delivered exceptional work.",
    key: "Despite the complexities and limitations, Safyan delivered exceptional work.",
    author: "B. Bolliglu",
    context: "CMS and system extension, Vietnam",
    platform: "Fiverr",
  },
  {
    quote:
      "Couldn't find a better developer. Constantly comes back if I need revision, listened to my requests with patience and carried out work to a 10/10 standard.",
    key: "Couldn't find a better developer.",
    author: "glowoutapp",
    context: "Repeat client, UK",
    platform: "Fiverr",
  },
  {
    quote:
      "Safyan has made it very easy to communicate with him. He takes time to understand the project and his client's needs. We created milestones and Safyan has exceeded my expectations.",
    key: "Safyan has exceeded my expectations.",
    author: "kiwangreenaway",
    context: "Custom website, USA",
    platform: "Fiverr",
  },
] as const;
