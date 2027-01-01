import { CaseStudyGrid } from "@/components/CaseStudyCard";
import { ContactCta } from "@/components/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { BAND, Container, H2 } from "@/components/ui";
import { breadcrumbs, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { MAIN_SERVICES } from "@/lib/services";
import { absoluteUrl } from "@/lib/site";
import { MORE_PROJECTS, WORK } from "@/lib/work";

export const metadata = buildMetadata({
  title: "Case Studies: SaaS, AI and Data Engineering Projects",
  description:
    "Case studies from production projects: a LEGO store found on Google, 19 lead-gen sites, a Saudi events marketplace, AI matching and Azure data warehouses.",
  path: "/work",
});

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
];

export default function WorkPage() {
  // Technical SEO work is filed under its main service, so that group would be empty here.
  const groups = MAIN_SERVICES.map((service) => ({ service, items: WORK.filter((w) => w.service === service.slug) })).filter(
    (g) => g.items.length > 0,
  );
  return (
    <>
      <JsonLd
        data={graph(breadcrumbs(CRUMBS), {
          "@type": "ItemList",
          itemListElement: WORK.map((w, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/work/${w.slug}`),
            name: w.title,
          })),
        })}
      />
      <PageHeader
        crumbs={CRUMBS}
        title="Production work, with the results measured"
        intro={`${WORK.length} case studies from projects that shipped to real users — the problem, what I built, the hard parts and what changed, in numbers — plus ${MORE_PROJECTS.length} earlier builds.`}
      />
      {groups.map(({ service, items }, i) => (
        <section key={service.slug} aria-labelledby={`${service.slug}-heading`} className={i % 2 ? `mt-24 sm:mt-32 ${BAND}` : "mt-20 sm:mt-28"}>
          <Container>
            <h2 id={`${service.slug}-heading`} className={H2}>
              {service.name}
            </h2>
            <div className="mt-10">
              <CaseStudyGrid studies={items} flip={i % 2 === 1} />
            </div>
          </Container>
        </section>
      ))}
      <section aria-labelledby="more-heading" className="mt-24 sm:mt-32">
        <Container>
          <h2 id="more-heading" className={H2}>More projects</h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">Earlier and smaller builds: web, mobile and automation.</p>
          <ul className="mt-10 border-b border-line">
            {MORE_PROJECTS.map((p) => (
              <li key={p.name} className="grid gap-x-10 gap-y-2 border-t border-line py-7 md:grid-cols-[1fr_1.8fr]">
                <h3 className="font-serif text-2xl font-medium tracking-tight">{p.name}</h3>
                <div>
                  <p className="leading-relaxed text-muted">{p.summary}</p>
                  <p className="mt-2 text-sm font-medium">{p.stack.join(", ")}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
