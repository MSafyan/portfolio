import type { Chart } from "@/lib/work";

type Series = Extract<Chart, { type: "series" }>;

const W = 1040;
const H = 300;
const TOP = 44;
const LEFT = 30;
const RIGHT = 60;

// Labels look like "20 Sep"; the axis is real time, so uneven gaps between points stay uneven.
const day = (label: string) => Date.parse(`${label} 2026 UTC`) / 86_400_000;

/** One series over time, drawn as the reader scrolls. Values are printed, so nothing depends on hover. */
export function GrowthChart({ chart }: { chart: Series }) {
  const first = day(chart.points[0].label);
  const span = day(chart.points[chart.points.length - 1].label) - first;
  const max = Math.max(...chart.points.map((p) => p.value));
  const px = (label: string) => LEFT + ((day(label) - first) / span) * (W - LEFT - RIGHT);
  const pts = chart.points.map((p) => ({ ...p, x: px(p.label), y: H - (p.value / max) * (H - TOP) }));
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");
  const last = pts[pts.length - 1];
  const event = chart.event && { ...chart.event, x: px(chart.event.date) };

  return (
    <div className="draw-scope">
      <svg
        viewBox={`0 0 ${W} ${H + 40}`}
        className="hidden w-full sm:block"
        role="img"
        aria-label={`${chart.title}: ${chart.points.map((p) => `${p.label} ${p.display}`).join(", ")}`}
      >
        <line x1="0" x2={W} y1={H} y2={H} className="stroke-line" />
        {event && (
          <>
            <line x1={event.x} x2={event.x} y1={TOP} y2={H} className="stroke-muted" strokeDasharray="3 5" />
            <text x={event.x - 10} y={TOP + 12} textAnchor="end" className="fill-muted text-[14px]">{event.label}</text>
          </>
        )}
        <path d={`${line}L${last.x} ${H}L${pts[0].x} ${H}Z`} className="draw-fade fill-accent-soft" />
        <path d={line} pathLength={1} className="draw-line" fill="none" stroke="var(--chart-strong)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {pts.map((p, i) => (
          <g key={p.label}>
            <title>{`7 days to ${p.label}: ${p.display}`}</title>
            <circle cx={p.x} cy={p.y} r="16" fill="transparent" />
            <circle cx={p.x} cy={p.y} r="5.5" fill="var(--chart-strong)" className="stroke-bg" strokeWidth="2" />
            <text
              x={p.x - (i ? 12 : 0)}
              y={p.y - 14}
              textAnchor={i ? "end" : "middle"}
              className={`fill-ink font-semibold ${p === last ? "text-[20px]" : "text-[15px]"}`}
            >
              {p.display}
            </text>
            <text x={p.x} y={H + 26} textAnchor="middle" className="fill-muted text-[14px]">{p.label}</text>
          </g>
        ))}
      </svg>
      {/* Phones: the same points as bars, readable at 350px. */}
      <dl className="space-y-3 sm:hidden">
        {chart.points.map((p) => (
          <div key={p.label} className="grid grid-cols-[3.5rem_1fr_3.5rem] items-center gap-3 text-sm">
            <dt className="text-muted">{p.label}</dt>
            <dd className="contents">
              <span className="h-3">
                <span
                  className="draw-bar block h-full origin-left rounded-r"
                  style={{ width: `${Math.max((p.value / max) * 100, 1)}%`, background: "var(--chart-strong)" }}
                />
              </span>
              <span className="text-right font-semibold tabular-nums">{p.display}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
