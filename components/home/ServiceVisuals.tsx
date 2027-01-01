import Image from "next/image";

// One small picture per service, each taken from a real project. Keyed by service slug.

function FullStack() {
  return (
    <div className="relative h-full min-h-64 overflow-hidden">
      <div className="absolute top-8 left-8 w-[92%] overflow-hidden rounded-xl border border-line shadow-2xl shadow-black/15 transition-transform duration-500 group-hover:-translate-y-1.5">
        <Image
          src="/images/work/carlister-app.webp"
          alt="CarLister page listing cars priced under their market value"
          width={1400}
          height={900}
          sizes="(min-width: 1024px) 640px, 100vw"
          // The screenshot starts mid-sidebar; begin at the results instead.
          className="-ml-[14%] w-[114%] max-w-none"
        />
      </div>
    </div>
  );
}

function Seo() {
  const C = 2 * Math.PI * 70;
  return (
    <div className="draw-scope flex h-full min-h-64 flex-col items-center justify-center p-8">
      <svg viewBox="0 0 180 180" className="w-44" role="img" aria-label="Mobile Lighthouse score, 60 before and 98 after">
        <g fill="none" strokeWidth="13" transform="rotate(-90 90 90)">
          <circle cx="90" cy="90" r="70" className="stroke-line" />
          <circle
            cx="90" cy="90" r="70" stroke="var(--chart-strong)" strokeLinecap="round"
            strokeDasharray={`${C * 0.98} ${C}`}
            className="draw-gauge" style={{ "--from": `${C * 0.38}` } as React.CSSProperties}
          />
        </g>
        <text x="90" y="106" textAnchor="middle" className="fill-ink font-serif text-[52px] font-medium">98</text>
      </svg>
      <p className="mt-4 text-center text-sm text-muted">Mobile Lighthouse after a theme rebuild, up from 60</p>
    </div>
  );
}

function Ai() {
  // Shape only: the rule (nothing under 40 is shown) is real, the bars are not data.
  const bars = [86, 71, 58, 34, 22];
  return (
    <div className="draw-scope flex h-full min-h-64 flex-col justify-center p-6 sm:p-8">
      <div className="relative space-y-2 sm:space-y-2.5" aria-hidden="true">
        {bars.map((b) => (
          <div key={b} className="flex items-center gap-3">
            <span className={`size-7 shrink-0 rounded-full ${b >= 40 ? "bg-accent" : "bg-line"}`} />
            <span className={`draw-bar h-3 origin-left rounded-r ${b >= 40 ? "bg-accent" : "bg-line"}`} style={{ width: `calc((100% - 2.5rem) * ${b / 100})` }} />
          </div>
        ))}
        <span className="absolute -inset-y-2 left-[calc(2.5rem+(100%-2.5rem)*0.4)] border-l-2 border-dashed border-ink/50" />
      </div>
      <p className="mt-6 text-sm text-muted">Member matching for Wesion: below 40 out of 100, nobody is suggested. Illustration.</p>
    </div>
  );
}

function Data() {
  return (
    <div className="flex h-full min-h-64 flex-col justify-center p-8">
      <table className="w-full text-sm">
        <caption className="caption-bottom pt-4 text-left text-muted">Checks from two warehouse projects</caption>
        <thead className="text-left text-muted">
          <tr>
            <th scope="col" className="pb-2 font-medium">Source</th>
            <th scope="col" className="pb-2 font-medium">Warehouse</th>
            <th scope="col" className="pb-2 text-right font-medium">Gap</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Shopify sales", "Azure SQL", "$0.00"],
            ["UKG hours", "Azure SQL", "0.00 h"],
          ].map(([a, b, gap]) => (
            <tr key={a} className="border-t border-line">
              <th scope="row" className="py-3.5 text-left font-semibold">{a}</th>
              <td className="py-3.5 text-muted">{b}</td>
              <td className="py-3.5 text-right font-serif text-2xl font-medium text-accent tabular-nums">{gap}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const SERVICE_VISUALS: Record<string, () => React.ReactNode> = {
  "full-stack-development": FullStack,
  "technical-seo": Seo,
  "ai-integration": Ai,
  "data-engineering": Data,
};
