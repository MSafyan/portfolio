import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { BAND, Container, SectionHeading } from "@/components/ui";
import { midSentence } from "@/lib/text";
import { CERTIFICATIONS, EXPERIENCE, SKILLS } from "@/lib/profile";
import { PERSON_ID, breadcrumbs, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About Muhammad Safyan — Experience and Certifications",
  description:
    "Muhammad Safyan: full-stack, AI and data engineer with 5+ years of experience, AWS Solutions Architect and CKAD certified, working remotely worldwide.",
  path: "/about",
  type: "profile",
});

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(breadcrumbs(CRUMBS), {
          "@type": "ProfilePage",
          url: absoluteUrl("/about"),
          mainEntity: { "@id": PERSON_ID },
        })}
      />
      <PageHeader
        crumbs={CRUMBS}
        title="Engineer first, with the whole system in view"
        intro={`I'm ${SITE.name}, a ${midSentence(SITE.jobTitle)} based in ${SITE.location}, ${SITE.countryName}. For over five years I have owned products end to end for clients in the US, UK, Canada, Sweden, Saudi Arabia and Australia — from the interface and the API to the data warehouse and the cloud underneath.`}
        visual={
          <Image
            src={SITE.image}
            alt={`Portrait of ${SITE.name}`}
            width={900}
            height={1200}
            priority
            sizes="(min-width: 1024px) 480px, 100vw"
            className="aspect-[4/5] w-full rounded-3xl object-cover object-top"
          />
        }
      />

      <Container className="mt-20 sm:mt-28">
        <div className="max-w-3xl space-y-6 text-lg leading-relaxed">
          <p className="font-serif text-2xl leading-[1.45] text-pretty sm:text-3xl sm:leading-[1.4]">
            I like the work most companies find awkward: the payment flow that has to be right, the warehouse where
            two systems disagree about the same sale, the AI feature that works in a demo but costs too much in
            production. I find the cause, fix it properly and write down why.
          </p>
          <p>
            Most of my clients hire me for one thing — a back end, a pipeline, an integration — and keep me on for
            the next, because I leave systems documented, deployed by automation and cheaper to run than I found
            them.
          </p>
          <p>
            I also run{" "}
            <a
              href="https://tarmactailors.com"
              target="_blank"
              rel="noopener"
              className="font-semibold text-accent underline underline-offset-2"
            >
              Tarmac Tailors
            </a>
            , a made-to-measure motorcycle race leathers brand.{" "}
            <Link href="/work/tarmac-tailors" className="font-semibold text-accent underline underline-offset-2">
              Here is how I built its site
            </Link>
            .
          </p>
          <p className="text-muted">
            BS Software Engineering, COMSATS University Islamabad. I work in English, with overlap hours for teams in
            Europe, the Middle East, North America and Australia.
          </p>
        </div>
      </Container>

      <section aria-labelledby="experience-heading" className="mt-24 sm:mt-32">
        <Container>
          <SectionHeading id="experience-heading" title="Recent roles" />
          <div className="relative mt-12">
            <span aria-hidden="true" className="absolute top-3 bottom-3 left-[7px] w-0.5 bg-line" />
            <span aria-hidden="true" className="draw-spine absolute top-3 bottom-3 left-[7px] w-0.5 bg-accent" />
            <ol className="relative space-y-10">
              {EXPERIENCE.map((e) => (
                <li key={e.company} className="relative grid gap-x-10 gap-y-1 pl-10 md:grid-cols-[13rem_1fr]">
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 left-0 size-4 rounded-full border-[3px] border-accent ${e.period.includes("present") ? "bg-accent" : "bg-bg"}`}
                  />
                  <p className="pt-1 text-sm text-muted tabular-nums">{e.period}</p>
                  <div>
                    <h3 className="font-serif text-2xl font-medium tracking-tight">
                      {e.company} <span className="text-muted">({e.region})</span>
                    </h3>
                    <p className="mt-1 font-semibold">{e.role}</p>
                    <p className="mt-1 max-w-2xl leading-relaxed text-muted">{e.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section aria-labelledby="certs-heading" className={`mt-24 sm:mt-32 ${BAND}`}>
        <Container>
          <SectionHeading id="certs-heading" title="Verified on Credly" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {CERTIFICATIONS.map((c) => (
              <li key={c.name}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener"
                  className="flex h-full flex-col items-start rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-ink"
                >
                  <Image
                    src={c.badge}
                    alt={`${c.name} badge`}
                    width={120}
                    height={120}
                    className={`size-28 object-contain ${c.expired ? "opacity-50 grayscale" : ""}`}
                  />
                  <p className="mt-5 text-sm text-muted">{c.issuer}</p>
                  <p className="mt-2 font-serif text-xl leading-snug font-medium">{c.name}</p>
                  {c.expired && (
                    <p className="mt-2 rounded-full bg-line px-2.5 py-0.5 text-xs font-semibold text-muted">
                      Expired{"held" in c ? ` · held ${c.held}` : ""}
                    </p>
                  )}
                  <p className="mt-auto pt-4 text-sm font-semibold text-accent">Verify on Credly ↗</p>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="skills-heading" className="mt-24 sm:mt-32">
        <Container>
          <SectionHeading id="skills-heading" title="Tools I use in production" />
          <dl className="mt-10 border-b border-line">
            {SKILLS.map((s) => (
              <div key={s.group} className="grid gap-x-10 gap-y-1 border-t border-line py-5 md:grid-cols-[13rem_1fr]">
                <dt className="font-semibold">{s.group}</dt>
                <dd className="text-lg text-muted">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
