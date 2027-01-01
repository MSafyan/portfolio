import Link from "next/link";
import { ContactCta } from "@/components/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Arrow, Container } from "@/components/ui";
import { formatDate, getPosts, isLive, publishedPosts } from "@/lib/blog";
import { breadcrumbs, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getService } from "@/lib/services";

export function generateMetadata() {
  return buildMetadata({
    title: "Blog: Real Problems from Production Projects",
    description:
      "Articles on problems solved in real client projects: Shopify and ERP data that won't reconcile, slow WooCommerce stores, AI features and payment integrations.",
    path: "/blog",
    // Kept out of the index until the first article is published.
    noindex: publishedPosts().length === 0,
  });
}

// Re-rendered hourly, so a scheduled post appears on its date without a deploy.
export const revalidate = 3600;

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
];

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <JsonLd data={graph(breadcrumbs(CRUMBS))} />
      <PageHeader
        crumbs={CRUMBS}
        title="Problems from real projects, and how they were fixed"
        intro="Each article starts with something that broke on a client project — numbers that didn't match, a page that took 30 seconds — then the cause and the fix, with what was measured."
      />
      <Container className="mt-20">
        {posts.length === 0 ? (
          <p className="text-lg text-muted">The first articles are on their way.</p>
        ) : (
          <ul className="border-b border-line">
            {posts.map((p, i) => (
              <li
                key={p.slug}
                className={`group relative grid gap-x-10 gap-y-3 ${i === 0 ? "pb-14" : "border-t border-line py-8 md:grid-cols-[13rem_1fr]"}`}
              >
                <p className="text-sm leading-relaxed text-muted">
                  <span className={i === 0 ? "" : "md:block"}>{p.published ? formatDate(p.published) : "Not yet published"}</span>
                  <span className={i === 0 ? "" : "md:hidden"}>, </span>
                  <span>
                    {getService(p.service)?.name ?? "Article"}, {p.minutes} min
                  </span>
                  {!isLive(p) && (
                    <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-accent">
                      {p.status === "published" ? "Scheduled" : "Draft"}
                    </span>
                  )}
                </p>
                <div>
                  <h2
                    className={`font-serif font-medium tracking-tight text-balance transition-colors group-hover:text-accent ${
                      i === 0 ? "max-w-4xl text-4xl leading-[1.05] sm:text-6xl" : "text-2xl leading-snug sm:text-3xl"
                    }`}
                  >
                    <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">
                      {p.title}
                    </Link>
                  </h2>
                  <p className={`mt-3 max-w-2xl leading-relaxed text-muted ${i === 0 ? "text-lg sm:mt-5" : ""}`}>{p.description}</p>
                  {i === 0 && (
                    <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent">
                      Read the latest article <Arrow />
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Container>
      <ContactCta />
    </>
  );
}
