import Link from "next/link";
import { ContactCta } from "@/components/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SERVICE_VISUALS } from "@/components/ServiceVisuals";
import { Arrow, Container } from "@/components/ui";
import { breadcrumbs, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { MAIN_SERVICES, SERVICES } from "@/lib/services";
import { midSentence } from "@/lib/text";

export const metadata = buildMetadata({
  title: "Services: Full-Stack, Technical SEO, AI and Data Engineering",
  description:
    "Freelance engineering services: full-stack development in Next.js and Node.js, technical SEO, OpenAI and LangChain integration, and Azure data engineering.",
  path: "/services",
});

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbs(CRUMBS))} />
      <PageHeader
        crumbs={CRUMBS}
        title="Software engineering services for SaaS teams"
        intro="Four services, one engineer. Each is backed by production projects with measured results — follow the links for the detail."
      />
      <Container className="mt-20 space-y-20 sm:mt-28 sm:space-y-28">
        {MAIN_SERVICES.map((s, i) => {
          const Visual = SERVICE_VISUALS[s.slug];
          return (
            <section key={s.slug} className="group relative grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={`h-80 overflow-hidden rounded-3xl border border-line bg-band ${i % 2 ? "lg:order-2" : ""}`}>
                {Visual && <Visual />}
              </div>
              <div>
                <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                  <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0">
                    {s.name}
                  </Link>
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{s.intro}</p>
                {SERVICES.filter((c) => c.parent === s.slug).map((c) => (
                  <Link key={c.slug} href={`/services/${c.slug}`} className="relative z-10 mt-4 block font-semibold text-ink underline underline-offset-4 hover:text-accent">
                    Also: {midSentence(c.name)}
                  </Link>
                ))}
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  What you get <Arrow />
                </span>
              </div>
            </section>
          );
        })}
      </Container>
      <ContactCta />
    </>
  );
}
