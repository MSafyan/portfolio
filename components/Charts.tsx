import type { Chart } from "@/lib/work";
import { GrowthChart } from "./GrowthChart";

// Server-rendered, no JS. Colours validated with the dataviz palette checker
// (light and dark, CVD-safe); values are always printed beside the marks, so
// colour never carries meaning alone and the printed labels double as the table.

export function ChartCard({ chart }: { chart: Chart }) {
  const series = chart.type === "series";
  return (
    <figure className={`flex flex-col ${series ? "md:col-span-full" : "draw-scope border-t border-line pt-6"}`}>
      <figcaption className={series ? "font-serif text-3xl font-medium tracking-tight" : "font-semibold"}>{chart.title}</figcaption>
      <div className={series ? "mt-8" : "mt-5 flex-1"}>{series ? <GrowthChart chart={chart} /> : <BeforeAfter chart={chart} />}</div>
      {chart.source && <p className="mt-4 text-sm text-muted">{chart.source}</p>}
    </figure>
  );
}

function BeforeAfter({ chart }: { chart: Extract<Chart, { type: "beforeAfter" }> }) {
  const max = Math.max(chart.before.value, chart.after.value);
  const rows = [
    { key: "Before", ...chart.before, color: "var(--chart-muted)" },
    { key: "After", ...chart.after, color: "var(--chart-strong)" },
  ];
  return (
    <>
      <dl className="space-y-4">
        {rows.map((r) => (
          <div key={r.key}>
            <dt className="flex items-baseline justify-between gap-3 text-sm">
              <span className="text-muted">{r.key}</span>
              <span className="font-semibold">{r.display}</span>
            </dt>
            <dd className="mt-1.5 h-3 rounded-r bg-line/60" title={`${r.key}: ${r.display}`}>
              <span
                className="draw-bar block h-full origin-left rounded-r"
                style={{ width: `${Math.max((r.value / max) * 100, 1.5)}%`, background: r.color }}
              />
            </dd>
          </div>
        ))}
      </dl>
      {chart.change && <p className="pt-5 font-serif text-3xl font-medium text-accent">{chart.change}</p>}
    </>
  );
}
