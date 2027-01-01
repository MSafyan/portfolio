import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyGrid } from "@/components/CaseStudyCard";
import { ContactCta } from "@/components/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { BAND, ButtonLink, Container, SectionHeading, Tag } from "@/components/ui";
import { SERVICE_VISUALS } from "@/components/ServiceVisuals";
import { PostList } from "@/components/PostList";
import { VideoBlock } from "@/components/VideoBlock";
import { breadcrumbs, faqNode, graph, serviceNode, videoNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { postsFor } from "@/lib/blog";
import { MAIN_SERVICES, SERVICES, getService } from "@/lib/services";
import { midSentence } from "@/lib/text";
import { videoForService } from "@/lib/videos";
import { workForService } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

// Re-rendered hourly, so a scheduled post appears on its date without a deploy.
export const revalidate = 3600;

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) return {};
  return buildMetadata({ title: service.title, description: service.description, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const parent = service.parent ? getService(service.parent) : undefined;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    ...(parent ? [{ name: parent.name, path: `/services/${parent.slug}` }] : []),
    { name: service.name, path: `/services/${service.slug}` },
  ];
  const work = workForService(service.work);
  const posts = postsFor({ service: service.slug, slugs: service.posts });
  const children = SERVICES.filter((s) => s.parent === service.slug);
  const others = MAIN_SERVICES.filter((s) => s.slug !== service.slug);
  const video = videoForService(service.slug);
  const path = `/services/${service.slug}`;
  const Visual = SERVICE_VISUALS[service.parent ?? service.slug];

  return (
    <>
      <JsonLd
        data={graph(serviceNode(service), breadcrumbs(crumbs), faqNode(service.faqs), ...(video ? [videoNode(video, path)] : []))}
      />
      <PageHeader
        crumbs={crumbs}
        title={service.h1}
        intro={service.intro}
        visual={
          Visual && (
            <div className="group h-80 overflow-hidden rounded-3xl border border-line bg-surface sm:h-96">
              <Visual />
            </div>
          )
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/contact" data-cta="service">
            Discuss your project
          </ButtonLink>
          <ButtonLink href="#work" variant="secondary" data-cta="service-work">
            See related work
          </ButtonLink>
        </div>
      </PageHeader>

      <section aria-labelledby="fit-heading" className="mt-20 sm:mt-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading id="fit-heading" title="This is a good fit if…" />
          <ul className="divide-y divide-line border-y border-line">
            {service.forYouIf.map((item) => (
              <li key={item} className="flex gap-4 py-6 font-serif text-xl leading-snug sm:text-2xl">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 size-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="deliver-heading" className={`mt-24 sm:mt-32 ${BAND}`}>
        <Container>
          <SectionHeading id="deliver-heading" title={`What ${midSentence(service.name)} covers`} />
          <div className="mt-12 grid gap-x-14 gap-y-10 sm:grid-cols-2">
            {service.deliverables.map((d) => (
              <div key={d.title} className="border-t-2 border-accent pt-5">
                <h3 className="font-serif text-2xl font-medium tracking-tight">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{d.body}</p>
              </div>
            ))}
          </div>
          {children.length > 0 && (
            <ul className="mt-10 grid gap-2 text-lg">
              {children.map((c) => (
                <li key={c.slug}>
                  More specific:{" "}
                  <Link href={`/services/${c.slug}`} className="font-semibold text-accent underline underline-offset-4">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <h3 className="mt-12 text-sm font-semibold">Tools I use for this</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {service.stack.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </ul>
        </Container>
      </section>

      <section id="work" aria-labelledby="work-heading" className="mt-24 sm:mt-32 scroll-mt-24">
        <Container>
          <SectionHeading id="work-heading" title={`${service.name} case studies`} />
          <div className="mt-10">
            <CaseStudyGrid studies={work} />
          </div>
          {posts.length > 0 && (
            <>
              <h3 className="mt-16 font-serif text-3xl font-medium tracking-tight">Articles</h3>
              <div className="mt-6">
                <PostList posts={posts} />
              </div>
            </>
          )}
        </Container>
      </section>

      {video && (
        <section aria-labelledby="video-heading" className="mt-24 sm:mt-32">
          <Container>
            <SectionHeading id="video-heading" title="See the work, not just the list" />
            <div className="mt-10">
              <VideoBlock video={video} />
            </div>
          </Container>
        </section>
      )}

      <section aria-labelledby="faq-heading" className={`mt-24 sm:mt-32 ${BAND}`}>
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading id="faq-heading" title="Common questions" />
          <div className="divide-y divide-line border-y border-line">
            {service.faqs.map((f) => (
              <details key={f.q} className="group py-5" name="faq">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span aria-hidden="true" className="mt-1 text-accent transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="more-heading" className="mt-24 sm:mt-32">
        <Container>
          <h2 id="more-heading" className="text-sm font-semibold">
            Other services
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {others.map((s) => (
              <li key={s.slug}>
                <ButtonLink href={`/services/${s.slug}`} variant="secondary">
                  {s.name}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactCta title={`Need help with ${midSentence(service.name)}?`} />
    </>
  );
}
