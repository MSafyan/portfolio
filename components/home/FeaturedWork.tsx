import Image from "next/image";
import Link from "next/link";
import { getService } from "@/lib/services";
import type { CaseStudy } from "@/lib/work";
import { Arrow } from "../ui";

/** 19 little sites: the number in the headline, countable. */
function Sites() {
  return (
    <div aria-hidden="true" className="draw-scope flex h-full flex-wrap content-center justify-center gap-2.5 p-6 sm:gap-3">
      {Array.from({ length: 19 }, (_, i) => (
        <span key={i} className="draw-pop w-[16%] overflow-hidden rounded-md border border-accent/35 bg-surface" style={{ "--i": i } as React.CSSProperties}>
          <span className="block h-1.5 bg-accent" />
          <span className="block space-y-1 p-1.5">
            <span className="block h-1 w-4/5 rounded bg-ink/30" />
            <span className="block h-1 w-1/2 rounded bg-ink/15" />
            <span className="block h-1.5 w-2/5 rounded bg-accent/50" />
          </span>
        </span>
      ))}
    </div>
  );
}

/** About 200 tables, one square each. */
function Tables() {
  return (
    <div aria-hidden="true" className="draw-scope grid h-full grid-cols-20 content-center gap-1.5 p-6 sm:gap-2 sm:p-10">
      {Array.from({ length: 200 }, (_, i) => (
        <span key={i} className="draw-pop aspect-square rounded-[3px] bg-accent" style={{ "--i": (i % 20) + Math.floor(i / 20) } as React.CSSProperties} />
      ))}
    </div>
  );
}

const DRAWN: Record<string, () => React.ReactNode> = {
  "insurance-lead-gen-sites": Sites,
  "mechanical-contractor-data-warehouse": Tables,
};

function Visual({ study, wide }: { study: CaseStudy; wide: boolean }) {
  const shot = study.shots[0];
  if (!shot) return DRAWN[study.slug]?.() ?? null;
  const portrait = shot.height > shot.width;
  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      fill
      sizes={wide ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 768px) 540px, 100vw"}
      // 1.02: crops the scrollbar some of the screenshots caught on their right edge.
      className={`origin-top-left transition-transform duration-500 group-hover:scale-[1.04] ${portrait ? "scale-100 object-cover object-[50%_32%]" : "scale-[1.02] object-cover object-left-top"}`}
    />
  );
}

/** Home-page case study. `wide` puts picture and text side by side; `flip` swaps them. */
export function FeaturedWork({ study, wide = false, flip = false }: { study: CaseStudy; wide?: boolean; flip?: boolean }) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-shadow hover:shadow-2xl hover:shadow-black/10 ${
        wide ? "md:col-span-2 lg:grid lg:min-h-[27rem]" : ""
      } ${wide ? (flip ? "lg:grid-cols-[1fr_1.55fr]" : "lg:grid-cols-[1.55fr_1fr]") : ""}`}
    >
      <div className={`relative aspect-[16/10] overflow-hidden bg-accent-soft ${wide ? "lg:aspect-auto" : ""} ${flip ? "lg:order-2" : ""}`}>
        <Visual study={study} wide={wide} />
      </div>
      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
        <p className="text-sm text-muted">
          {study.client}, {study.region} · {getService(study.service)?.name}
        </p>
        <h3 className={`mt-2 font-serif leading-[1.12] font-medium tracking-tight text-pretty ${wide ? "text-3xl" : "text-2xl sm:text-[1.7rem]"}`}>
          <Link href={`/work/${study.slug}`} className="after:absolute after:inset-0">
            {/* Keep hyphenated words ("e-commerce") on one line. */}
            {study.name.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part))}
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
