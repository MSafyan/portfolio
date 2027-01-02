import Image from "next/image";
import type { CaseStudy } from "@/lib/work";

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

/** Ten shops and the online store, one set of numbers. */
function Stores() {
  return (
    <div aria-hidden="true" className="draw-scope flex h-full items-center p-5">
      <svg viewBox="0 0 480 300" className="h-full w-full">
        {Array.from({ length: 11 }, (_, i) => {
          const x = 35 + i * 41;
          const online = i === 10;
          return (
            <g key={i}>
              <path d={`M${x} 78C${x} 150 240 120 240 196`} fill="none" pathLength={1} className="draw-line stroke-accent" strokeWidth="2" />
              <rect x={x - 14} y="46" width="28" height="32" rx={online ? 14 : 5} strokeWidth="2" className={online ? "fill-accent stroke-accent" : "fill-surface stroke-accent"} />
            </g>
          );
        })}
        <rect x="150" y="194" width="180" height="66" rx="16" className="fill-accent" />
        <path d="m222 227 12 12 24-26" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent-ink" />
      </svg>
    </div>
  );
}

/** One hundred cells: 15 covered at the start, 75 at the end. */
function Coverage() {
  return (
    <div aria-hidden="true" className="draw-scope grid h-full grid-cols-20 content-center gap-1.5 p-6 sm:p-8">
      {Array.from({ length: 100 }, (_, i) => {
        // Filled column by column, so the share reads left to right.
        const n = (i % 20) * 5 + Math.floor(i / 20);
        const tone = n < 15 ? "bg-accent" : n < 75 ? "draw-pop bg-accent/55" : "border border-accent/35";
        return <span key={i} className={`aspect-[1/2] rounded-[3px] ${tone}`} style={{ "--i": n / 4 } as React.CSSProperties} />;
      })}
    </div>
  );
}

/** A rugby league pitch covered in match events. Positions are decorative, not data. */
function Pitch() {
  const events = Array.from({ length: 170 }, (_, i) => ({
    x: 44 + ((i * 83.7 + (i % 7) * 19) % 392),
    y: 44 + ((i * 47.3 + (i % 5) * 31) % 212),
    strong: i % 6 === 0,
  }));
  return (
    <div aria-hidden="true" className="flex h-full items-center p-4">
      <svg viewBox="0 0 480 300" className="h-full w-full">
        <g fill="none" className="stroke-accent/50" strokeWidth="2">
          <rect x="30" y="30" width="420" height="240" rx="4" />
          {[65, 142, 240, 338, 415].map((x) => (
            <line key={x} x1={x} x2={x} y1="30" y2="270" strokeDasharray={x === 142 || x === 338 ? "6 6" : undefined} />
          ))}
        </g>
        {events.map((e, i) => (
          <circle key={i} cx={e.x.toFixed(1)} cy={e.y.toFixed(1)} r={e.strong ? 5 : 2.5} className={e.strong ? "fill-accent" : "fill-accent/50"} />
        ))}
      </svg>
    </div>
  );
}

/** A page written section by section: each one is checked, and a faulty one goes back before it is saved. */
function Checked() {
  const rows = [58, 110, 162, 214];
  const redo = 2;
  return (
    <div aria-hidden="true" className="draw-scope flex h-full items-center p-4">
      <svg viewBox="0 0 480 300" className="h-full w-full">
        <rect x="70" y="26" width="200" height="248" rx="14" strokeWidth="2" className="fill-surface stroke-accent" />
        {rows.map((y, i) => (
          <g key={y}>
            <rect x="88" y={y - 14} width="164" height="40" rx="7" className={i === redo ? "fill-none stroke-accent" : "fill-accent/20"} strokeWidth="2" strokeDasharray={i === redo ? "5 5" : undefined} />
            <rect x="100" y={y - 4} width={[92, 120, 76, 108][i]} height="6" rx="3" className="fill-accent" />
            <rect x="100" y={y + 9} width={[128, 84, 112, 70][i]} height="5" rx="2.5" className="fill-accent/45" />
            <path d={`M252 ${y + 6}H352`} pathLength={1} className="draw-line stroke-accent" strokeWidth="2" />
            <circle cx="370" cy={y + 6} r="17" strokeWidth="2" className={i === redo ? "fill-surface stroke-accent" : "fill-accent stroke-accent"} />
            {i === redo ? (
              <path d={`M364 ${y}l12 12m0-12-12 12`} strokeWidth="3" strokeLinecap="round" className="stroke-accent" />
            ) : (
              <path d={`m362 ${y + 6} 6 6 10-12`} fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent-ink" />
            )}
          </g>
        ))}
        <path d="M387 168C430 168 430 194 400 194H268" fill="none" strokeWidth="2" strokeDasharray="5 5" className="stroke-accent" />
        <path d="m276 187-9 7 9 7" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent" />
      </svg>
    </div>
  );
}

const DRAWN: Record<string, () => React.ReactNode> = {
  "insurance-lead-gen-sites": Sites,
  "wesion-ai-matching": Matching,
  "ai-content-pipeline": Checked,
  "mechanical-contractor-data-warehouse": Tables,
  "shopify-retail-data-warehouse": Stores,
  "ecommerce-intelligence-etl": Coverage,
  "cvr-sports-analytics": Pitch,
};

/** A live site in the same browser frame on the same ground, or a drawing in the site's own colours. */
export function StudyVisual({ study, wide = false, priority }: { study: CaseStudy; wide?: boolean; priority?: boolean }) {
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
        priority={priority}
        sizes={wide ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 768px) 540px, 100vw"}
        className="w-full"
      />
    </div>
  );
}
