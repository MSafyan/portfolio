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

/** One member, the people who match, and the ones below the cut-off. Shape only, not data. */
function Matching() {
  const people = Array.from({ length: 14 }, (_, i) => {
    const match = i % 3 !== 1;
    const angle = (i / 14) * Math.PI * 2 - Math.PI / 2;
    const [rx, ry] = match ? [(i % 2 ? 150 : 112), (i % 2 ? 78 : 92)] : [205, 108];
    return { match, x: Math.round(240 + Math.cos(angle) * rx), y: Math.round(150 + Math.sin(angle) * ry) };
  });
  return (
    <div aria-hidden="true" className="draw-scope flex h-full items-center p-4">
      <svg viewBox="0 0 480 300" className="h-full w-full">
        {people.filter((p) => p.match).map((p) => (
          <line key={`${p.x}-${p.y}`} x1="240" y1="150" x2={p.x} y2={p.y} pathLength={1} className="draw-line stroke-accent" strokeWidth="2" />
        ))}
        {people.map((p) => (
          <circle
            key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r={p.match ? 15 : 10} strokeWidth="2"
            className={p.match ? "fill-surface stroke-accent" : "fill-none stroke-accent/35"}
          />
        ))}
        <circle cx="240" cy="150" r="30" className="fill-accent" />
        <circle cx="240" cy="142" r="8" className="fill-accent-ink" />
        <path d="M225 166a15 13 0 0 1 30 0z" className="fill-accent-ink" />
      </svg>
    </div>
  );
}

const DRAWN: Record<string, () => React.ReactNode> = {
  "insurance-lead-gen-sites": Sites,
  "wesion-ai-matching": Matching,
  "mechanical-contractor-data-warehouse": Tables,
};

/** A live site in the same browser frame on the same ground, or a drawing in the site's own colours. */
function Visual({ study, wide }: { study: CaseStudy; wide: boolean }) {
  const Drawn = DRAWN[study.slug];
  if (Drawn) return <Drawn />;
  const shot = study.cover ?? study.shots[0];
  if (!shot) return null;
  return (
    <div className="absolute inset-x-[7%] top-[10%] overflow-hidden rounded-xl border border-ink/10 bg-surface shadow-2xl shadow-black/25 transition-transform duration-500 group-hover:-translate-y-1.5">
      <span aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-line bg-surface px-3.5">
        {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-ink/15" />)}
      </span>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={wide ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 768px) 540px, 100vw"}
        className="w-full"
      />
    </div>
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
