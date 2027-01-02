import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { CaseStudyGrid } from "@/components/CaseStudyCard";
import { ChartCard } from "@/components/Charts";
import { ContactCta } from "@/components/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { OnThisPage, ReadingProgress } from "@/components/Reading";
import { PostList } from "@/components/PostList";
import { StudyVisual } from "@/components/StudyVisual";
import { Arrow, BAND, Container, H2, Tag } from "@/components/ui";
import { YouTube } from "@/components/YouTube";
import { breadcrumbs, caseStudyNode, graph, videoNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { postsFor, publishedPosts } from "@/lib/blog";
import { getService } from "@/lib/services";
import { midSentence } from "@/lib/text";
import { fmt, getVideo } from "@/lib/videos";
import { WORK, getCaseStudy } from "@/lib/work";

// Before/after charts per row; one alone stays at reading width.
const CHART_COLUMNS: Record<number, string> = { 1: "max-w-2xl", 2: "md:grid-cols-2" };

type Props = { params: Promise<{ slug: string }> };

// Re-rendered hourly, so a scheduled post appears on its date without a deploy.
export const revalidate = 3600;

export const dynamicParams = false;

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return buildMetadata({ title: study.title, description: study.description, path: `/work/${study.slug}`, type: "article" });
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const service = getService(study.service)!;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: study.client, path: `/work/${study.slug}` },
  ];
  const related = WORK.filter((w) => w.slug !== study.slug && w.service === study.service).slice(0, 2);
  const portrait = study.shots.every((s) => s.height > s.width);
  const video = study.video && getVideo(study.video.id);
  const posts = postsFor({ caseStudy: study.slug });
  const live = publishedPosts();
  const postLink = (slug?: string) => (slug ? live.find((p) => p.slug === slug) : undefined);
  const story = !!study.steps;
  const BODY_H2 = "scroll-mt-24 mt-20 font-serif text-3xl font-medium tracking-tight sm:text-4xl";

  // Mirrors the headings below; a section the study does not have is left out.
  const sections = [
    story ? { id: "situation", text: "The situation" } : { id: "problem", text: "The problem" },
    story ? { id: "steps", text: "What we did" } : { id: "built", text: "What I built" },
    story && study.results && { id: "results", text: "Results" },
    study.hardParts && { id: "hard-parts", text: "The hard parts" },
    study.continued && { id: "continued", text: "How it continued" },
    video && { id: "walkthrough", text: "Walkthrough video" },
    study.shots.length > 0 && { id: "screens", text: "Screens" },
  ].filter((x) => !!x);

  return (
    <>
      <ReadingProgress />
      <JsonLd
        data={graph(caseStudyNode(study), breadcrumbs(crumbs), ...(video ? [videoNode(video, `/work/${study.slug}`)] : []))}
      />
      <PageHeader
        crumbs={crumbs}
        title={study.name}
        intro={study.description}
        visual={
          <ViewTransition name={`study-${study.slug}`} share="morph" default="none">
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-line bg-accent-soft">
              <StudyVisual study={study} priority />
            </div>
          </ViewTransition>
        }
        footer={
          <dl className="grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
            {study.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 text-muted">{m.label}</dt>
                <dd className="font-serif text-4xl font-medium tracking-tight text-accent lg:text-5xl">{m.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {study.charts && (
        <Container className="mt-20">
          <h2 className="sr-only">Results in charts</h2>
          <div className={`grid gap-x-10 gap-y-14 ${CHART_COLUMNS[study.charts.filter((c) => c.type === "beforeAfter").length] ?? "md:grid-cols-3"}`}>
            {study.charts.map((c) => (
              <ChartCard key={c.title} chart={c} />
            ))}
          </div>
        </Container>
      )}

      <Container className="mt-20 grid gap-14 lg:grid-cols-[1fr_18rem] lg:gap-20">
        <article className="reading max-w-2xl">
          {story ? (
            <>
              {study.summary && (
                <>
                  <h2 className="sr-only">In short</h2>
                  <p className="font-serif text-2xl leading-[1.45] text-pretty sm:text-[1.7rem]">{study.summary}</p>
                </>
              )}

              <h2 id="situation" className={study.summary ? BODY_H2 : BODY_H2.replace("mt-20 ", "")}>The situation</h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
                {(study.situation ?? [study.challenge]).map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <h2 id="steps" className={BODY_H2}>What we did, step by step</h2>
              <div className="relative mt-10">
                <span aria-hidden="true" className="absolute top-3 bottom-3 left-[7px] w-0.5 bg-line" />
                <span aria-hidden="true" className="draw-spine absolute top-3 bottom-3 left-[7px] w-0.5 bg-accent" />
                <ol className="relative space-y-11">
                {study.steps!.map((step) => {
                  const post = postLink(step.post);
                  return (
                    <li key={step.title} className="relative pl-10">
                      <span className="absolute top-1 left-0 size-4 rounded-full border-[3px] border-accent bg-bg" aria-hidden />
                      <p className="text-sm font-semibold text-accent tabular-nums">{step.when}</p>
                      <h3 className="mt-1 font-serif text-2xl font-medium tracking-tight">{step.title}</h3>
                      <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
                      {step.result && (
                        <p className="mt-2 leading-relaxed">
                          <span className="font-semibold">Result: </span>
                          {step.result}
                        </p>
                      )}
                      {post && (
                        <Link href={`/blog/${post.slug}`} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                          Read the full story: {post.title} <Arrow />
                        </Link>
                      )}
                    </li>
                  );
                })}
                </ol>
              </div>

              {study.results && (
                <>
                  <h2 id="results" className={BODY_H2}>Results</h2>
                  <dl className="mt-6 divide-y divide-line border-y border-line">
                    {study.results.map((r) => (
                      <div key={r.label} className="grid gap-1 py-7 sm:grid-cols-[13rem_1fr] sm:gap-8">
                        <dt className="font-serif text-4xl leading-none font-medium tracking-tight text-accent">{r.value}</dt>
                        <dd>
                          <p className="font-semibold">{r.label}</p>
                          <p className="mt-1 leading-relaxed text-muted">{r.meaning}</p>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}
            </>
          ) : (
            <>
              <h2 id="problem" className={BODY_H2.replace("mt-20 ", "")}>The problem</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{study.challenge}</p>

              <h2 id="built" className={BODY_H2}>What I built</h2>
              <ol className="mt-6 space-y-5">
                {study.approach.map((step, i) => (
                  <li key={step} className="flex gap-4 text-lg leading-relaxed">
                    <span className="mt-0.5 font-serif text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </>
          )}

          {study.hardParts && (
            <>
              <h2 id="hard-parts" className={BODY_H2}>The hard parts</h2>
              <div className="mt-8 space-y-12">
                {study.hardParts.map((h) => (
                  <div key={h.title}>
                    <h3 className="font-serif text-2xl font-medium tracking-tight">{h.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{h.body}</p>
                    {postLink(h.post) && (
                      <Link href={`/blog/${h.post}`} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                        How we solved it, in detail <Arrow />
                      </Link>
                    )}
                    {h.figure && (
                      <a href={h.figure.src} target="_blank" rel="noopener" className="mt-4 block">
                        <Image
                          src={h.figure.src}
                          alt={h.figure.alt}
                          width={h.figure.width}
                          height={h.figure.height}
                          sizes="(min-width: 1024px) 640px, 100vw"
                          className="h-auto w-full rounded-xl border border-line bg-white"
                        />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {study.continued && (
            <>
              <h2 id="continued" className={BODY_H2}>How it continued</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{study.continued}</p>
            </>
          )}

          {study.fit && (
            <div className="mt-20 rounded-3xl bg-accent-soft p-8">
              <h2 className="font-serif text-3xl font-medium tracking-tight">Is this you?</h2>
              <p className="mt-3 text-lg leading-relaxed">{study.fit}</p>
              <Link href="/contact" className="mt-3 inline-flex items-center gap-1 font-semibold text-accent">
                Tell me about your project <Arrow />
              </Link>
            </div>
          )}

          {video && (
            <>
              <h2 id="walkthrough" className={BODY_H2}>Watch the walkthrough</h2>
              <p className="mt-3 text-muted">
                Starts at {fmt(study.video!.start)} in &ldquo;{video.title}&rdquo;.
              </p>
              <div className="mt-6">
                <YouTube id={video.id} title={video.title} start={study.video!.start} />
              </div>
            </>
          )}

          {study.shots.length > 0 && (
            <>
              <h2 id="screens" className={BODY_H2}>Screens</h2>
              <div className={`mt-6 grid gap-5 ${portrait ? "grid-cols-2" : ""}`}>
                {study.shots.map((shot) => (
                  <figure key={shot.src}>
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes={portrait ? "(min-width: 768px) 320px, 50vw" : "(min-width: 768px) 672px, 100vw"}
                      className="h-auto w-full rounded-2xl border border-line"
                    />
                    <figcaption className="mt-2 text-sm text-muted">{shot.alt}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
        </article>

        <aside>
          <dl className="space-y-5 rounded-3xl border border-line p-6 text-sm">
            <div>
              <dt className="text-muted">{study.own ? "My own brand" : "Client"}</dt>
              <dd className="mt-1 font-semibold">{study.client}</dd>
              {study.site && (
                <dd className="mt-1">
                  <a href={study.site} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-semibold text-accent">
                    Visit {new URL(study.site).hostname} <Arrow />
                  </a>
                </dd>
              )}
            </div>
            <div>
              <dt className="text-muted">Role</dt>
              <dd className="mt-1 font-semibold">{study.role}</dd>
            </div>
            {study.team && (
              <div>
                <dt className="text-muted">Team</dt>
                <dd className="mt-1 font-semibold">{study.team}</dd>
              </div>
            )}
            <div>
              <dt className="text-muted">Where and when</dt>
              <dd className="mt-1 font-semibold">
                {study.region}, {study.period}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Service</dt>
              <dd className="mt-1">
                <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-1 font-semibold text-accent">
                  {service.name} <Arrow />
                </Link>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Stack</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-1.5">
                  {study.stack.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          <OnThisPage items={sections} className="mt-5 hidden lg:sticky lg:top-24 lg:block" />
        </aside>
      </Container>

      {posts.length > 0 && (
        <section aria-labelledby="posts-heading" className="mt-24 sm:mt-32">
          <Container>
            <h2 id="posts-heading" className={H2}>
              Articles from this project
            </h2>
            <div className="mt-8">
              <PostList posts={posts} />
            </div>
          </Container>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className={`mt-24 sm:mt-32 ${BAND} border-b-0`}>
          <Container>
            <h2 id="related-heading" className={H2}>
              More {midSentence(service.name)} work
            </h2>
            <div className="mt-10">
              <CaseStudyGrid studies={related} />
            </div>
          </Container>
        </section>
      )}

      <ContactCta title="Want results like these on your project?" flush={related.length > 0} />
    </>
  );
}
