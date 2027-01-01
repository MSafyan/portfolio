import Image from "next/image";
import Link from "next/link";
import { VideoBlock } from "@/components/VideoBlock";
import { ContactCta } from "@/components/ContactCta";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { GrowthChart } from "@/components/home/GrowthChart";
import { SERVICE_VISUALS } from "@/components/home/ServiceVisuals";
import { SystemDiagram } from "@/components/home/SystemDiagram";
import { Arrow, BAND, ButtonLink, Container } from "@/components/ui";
import { CERTIFICATIONS, REVIEWS } from "@/lib/profile";
import { buildMetadata } from "@/lib/seo";
import { MAIN_SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { VIDEOS } from "@/lib/videos";
import { WORK } from "@/lib/work";

export const metadata = buildMetadata({
  title: "Muhammad Safyan — Full-Stack, AI & Data Engineer for Hire",
  description:
    "Freelance full-stack, AI and data engineer with 5+ years of experience: React, Next.js and Node.js apps, technical SEO, OpenAI features and Azure data.",
  path: "/",
  type: "profile",
});

const PROOF = [
  { value: "To the cent", label: "Shopify sales matched for a brand selling over $10M a year" },
  { value: "4x", label: "faster deploys after moving an API from Lightsail to EC2" },
  { value: "5+ yrs", label: "shipping for clients in 6 countries" },
];

const STEPS = [
  {
    title: "Audit and plan",
    body: "A discovery call, or a short audit if there is existing code. You get a written plan: what to build or fix first, the risks, and a timeline.",
  },
  {
    title: "Build in the open",
    body: "Small, reviewable increments in your repository, deployed to a preview you can click. Regular written updates, so you always know where things stand.",
  },
  {
    title: "Ship and hand over",
    body: "Automated deploys, monitoring and documentation, so your team can run it without me — or I stay on for the next phase.",
  },
];

// Live sites and drawn visuals alternate, so no two pictures of the same kind sit side by side.
const FEATURED = [
  "brickdistrict-seo-ecommerce",
  "insurance-lead-gen-sites",
  "the-gala-events-marketplace",
  "helpicon-marketplace",
  "wesion-ai-matching",
  "mechanical-contractor-data-warehouse",
].flatMap((slug) => WORK.filter((w) => w.slug === slug));
const IMPRESSIONS = WORK.find((w) => w.slug === "brickdistrict-seo-ecommerce")?.charts?.find((c) => c.type === "series");
const [LEAD_REVIEW, ...OTHER_REVIEWS] = [...REVIEWS].sort(
  (a, b) => Number(b.author === "Nick Jarvis") - Number(a.author === "Nick Jarvis"),
);

const H2 = "font-serif text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-5xl";

export default function Home() {
  return (
    <>
      <section className="stage overflow-hidden">
        <Container className="grid items-center gap-14 pt-14 pb-20 sm:pt-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:py-16">
          <div>
            <p className="flex items-center gap-3 text-sm font-medium">
              <Image
                src="/images/me/muhammad-safyan-large.webp"
                alt=""
                width={900}
                height={1200}
                sizes="48px"
                className="size-12 rounded-full object-cover object-[35%_12%]"
              />
              <span>
                {SITE.name}
                <span className="block text-muted">Available for new projects</span>
              </span>
            </p>
            <h1 className="mt-7 font-serif text-[2.5rem] leading-[1.04] font-medium tracking-[-0.02em] text-balance sm:text-5xl xl:text-6xl">
              I build web apps, AI features and data systems that <span className="text-accent">ship</span>.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted text-pretty">
              Freelance engineer, 5+ years in. I build in React, Next.js and Node.js, add AI with OpenAI, and bring a
              company&rsquo;s data together on Azure so the reports agree. I also take over code another team left
              behind.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" data-cta="hero">
                Start a project <Arrow />
              </ButtonLink>
              <ButtonLink href="/work" variant="secondary" data-cta="hero-work">
                See the work
              </ButtonLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <SystemDiagram />
          </div>
        </Container>
      </section>

      <section aria-labelledby="results-heading" className="pt-20 sm:pt-28">
        <Container>
          <h2 id="results-heading" className={`max-w-4xl ${H2}`}>
            From 137 to 16,931 Google impressions a week, in under three months
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            I rebuilt BrickDistrict&rsquo;s LEGO store for speed and search.{" "}
            <Link href="/work/brickdistrict-seo-ecommerce" className="font-semibold text-accent underline decoration-1 underline-offset-4">
              See how it was done
            </Link>
          </p>
          {IMPRESSIONS?.type === "series" && (
            <figure className="mt-12">
              <GrowthChart chart={IMPRESSIONS} event={{ date: "13 Oct", label: "New theme live, 13 Oct" }} />
              <figcaption className="mt-4 text-sm text-muted">
                Google Search Console, 20 Sep to 7 Dec 2026. Each point is the 7 days ending that date.
              </figcaption>
            </figure>
          )}
          <dl className="mt-14 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
            {PROOF.map((p) => (
              <div key={p.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 max-w-64 leading-snug text-muted">{p.label}</dt>
                <dd className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">{p.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="services-heading" className="pt-24 sm:pt-32">
        <Container>
          <h2 id="services-heading" className={`max-w-3xl ${H2}`}>Four things I do well, and do every week</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Hire me for one, or for the whole product.
          </p>
          <ul className="mt-12 grid gap-5 lg:grid-cols-12">
            {MAIN_SERVICES.map((s, i) => {
              const Visual = SERVICE_VISUALS[s.slug];
              const wide = i % 4 === 0 || i % 4 === 3;
              return (
                <li
                  key={s.slug}
                  className={`group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-shadow hover:shadow-2xl hover:shadow-black/10 ${wide ? "lg:col-span-7" : "lg:col-span-5"}`}
                >
                  {Visual && (
                    <div className="h-72 bg-band">
                      <Visual />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <h3 className="font-serif text-3xl font-medium tracking-tight">
                      <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0">
                        {s.name}
                      </Link>
                    </h3>
                    <p className="mt-3 max-w-lg leading-relaxed text-muted">{s.summary}</p>
                    <p className="mt-4 text-sm font-medium">{s.stack.slice(0, 5).join(", ")}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
                      Learn more <Arrow />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="work-heading" className={`mt-24 sm:mt-32 ${BAND}`}>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="work-heading" className={`max-w-2xl ${H2}`}>Case studies with the numbers left in</h2>
            <Link href="/work" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
              All {WORK.length} case studies <Arrow />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {FEATURED.map((w, i) => (
              <FeaturedWork key={w.slug} study={w} wide={i === 0 || i === FEATURED.length - 1} flip={i === FEATURED.length - 1} />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="intro-video-heading" className="mt-24 sm:mt-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="intro-video-heading" className={`max-w-2xl ${H2}`}>See how I work before we talk</h2>
            <Link href="/videos" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
              All {VIDEOS.length} walkthroughs <Arrow />
            </Link>
          </div>
          <div className="mt-10">
            <VideoBlock video={VIDEOS[0]} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="process-heading" className={`mt-24 sm:mt-32 ${BAND}`}>
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <Image
            src="/images/me/muhammad-safyan-large.webp"
            alt={`${SITE.name}, full-stack, AI and data engineer`}
            width={900}
            height={1200}
            sizes="(min-width: 1024px) 440px, 100vw"
            className="aspect-[4/5] w-full rounded-3xl object-cover object-top"
          />
          <div>
            <h2 id="process-heading" className={H2}>You work directly with the engineer writing the code</h2>
            <div className="relative mt-10">
              <span aria-hidden="true" className="absolute top-3 bottom-3 left-[7px] w-0.5 bg-line" />
              <span aria-hidden="true" className="draw-spine absolute top-3 bottom-3 left-[7px] w-0.5 bg-accent" />
              <ol className="relative space-y-9">
              {STEPS.map((step) => (
                <li key={step.title} className="relative pl-10">
                  <span aria-hidden="true" className="absolute top-1.5 left-0 size-4 rounded-full border-[3px] border-accent bg-band" />
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-1.5 max-w-xl leading-relaxed text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
            </div>
            <ul className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
              {CERTIFICATIONS.filter((c) => !c.expired).map((c) => (
                <li key={c.name}>
                  <a href={c.url} target="_blank" rel="noopener" className="group flex items-center gap-4 text-sm font-medium">
                    <Image src={c.badge} alt="" width={64} height={64} className="size-16 shrink-0 object-contain" />
                    <span className="underline decoration-line underline-offset-4 group-hover:decoration-accent">{c.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="reviews-heading" className="mt-24 sm:mt-32">
        <Container>
          <h2 id="reviews-heading" className="text-lg font-semibold">What clients say after the project</h2>
          <figure className="mt-6">
            <blockquote className="max-w-5xl font-serif text-3xl leading-[1.18] font-medium tracking-tight text-pretty sm:text-5xl">
              &ldquo;{LEAD_REVIEW.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6">
              <span className="font-semibold">{LEAD_REVIEW.author}</span>
              <span className="text-muted">, {LEAD_REVIEW.context}, via {LEAD_REVIEW.platform}</span>
            </figcaption>
          </figure>
          <ul className="mt-14 grid gap-x-14 gap-y-10 border-t border-line pt-12 md:grid-cols-2">
            {OTHER_REVIEWS.map((r) => (
              <li key={r.author}>
                <figure>
                  <blockquote className="leading-relaxed text-pretty">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="mt-3 text-sm">
                    <span className="font-semibold">{r.author}</span>
                    <span className="text-muted">, {r.context}, via {r.platform}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
