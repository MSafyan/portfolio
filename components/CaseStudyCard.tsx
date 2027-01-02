import Link from "next/link";
import { ViewTransition } from "react";
import { getService } from "@/lib/services";
import type { CaseStudy } from "@/lib/work";
import { StudyVisual } from "./StudyVisual";
import { Arrow, Heading } from "./ui";

/** Case-study card, used everywhere. `wide` puts picture and text side by side; `flip` swaps them. */
export function CaseStudyCard({ study, wide = false, flip = false }: { study: CaseStudy; wide?: boolean; flip?: boolean }) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-shadow hover:shadow-2xl hover:shadow-black/10 ${
        wide ? "md:col-span-2 lg:grid lg:min-h-[27rem]" : ""
      } ${wide ? (flip ? "lg:grid-cols-[1fr_1.55fr]" : "lg:grid-cols-[1.55fr_1fr]") : ""}`}
    >
      {/* Same name as the picture on the case-study page, so a click carries it across. */}
      <ViewTransition name={`study-${study.slug}`} share="morph" default="none">
      <div className={`relative aspect-[16/10] overflow-hidden bg-accent-soft ${wide ? "lg:aspect-auto" : ""} ${flip ? "lg:order-2" : ""}`}>
        <StudyVisual study={study} wide={wide} />
      </div>
      </ViewTransition>
      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
        <p className="text-sm text-muted">
          {study.client}, {study.region} · {getService(study.service)?.name}
        </p>
        <h3 className={`mt-2 font-serif leading-[1.12] font-medium tracking-tight text-pretty ${wide ? "text-3xl" : "text-2xl sm:text-[1.7rem]"}`}>
          <Link href={`/work/${study.slug}`} className="after:absolute after:inset-0">
            <Heading text={study.name} />
          </Link>
        </h3>
        <dl className={`mt-6 grid gap-5 ${wide ? "" : "grid-cols-2"}`}>
          {study.metrics.slice(0, 2).map((m) => (
            <div key={m.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-0.5 text-sm text-muted">{m.label}</dt>
              <dd className="text-xl font-semibold tabular-nums">{m.value}</dd>
            </div>
          ))}
        </dl>
        <span className={`inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-accent ${wide ? "" : "mt-auto"}`}>
          Read the case study <Arrow />
        </span>
      </div>
    </article>
  );
}

/** Cards in two columns. With an odd number, the first one goes wide so no gap is left. */
export function CaseStudyGrid({ studies, flip = false }: { studies: CaseStudy[]; flip?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {studies.map((w, i) => {
        const wide = i === 0 && studies.length % 2 === 1;
        return <CaseStudyCard key={w.slug} study={w} wide={wide} flip={wide && flip} />;
      })}
    </div>
  );
}
