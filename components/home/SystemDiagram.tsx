// The hero visual: what the work usually is — several sources feeding one database, which then
// feeds AI, reports and search. Server-rendered SVG; the pulses are CSS (see "Home page" in globals.css).

const SOURCES = [
  { x: 0, name: "Store", tool: "Shopify" },
  { x: 168, name: "Payments", tool: "Stripe" },
  { x: 336, name: "Mobile app", tool: "Flutter" },
];
const OUTPUTS = [
  { x: 0, name: "AI features", tool: "OpenAI" },
  { x: 168, name: "Reports", tool: "Power BI" },
  { x: 336, name: "Web app", tool: "Next.js" },
];
const ROWS = ["Orders", "Payments", "Customers"];

const IN = ["M72 76C72 142 156 128 156 194", "M240 76V194", "M408 76C408 142 324 128 324 194"];
const OUT = ["M156 366C156 432 72 418 72 484", "M240 366V484", "M324 366C324 432 408 418 408 484"];

function Node({ x, y, name, tool }: { x: number; y: number; name: string; tool: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0.5" y="0.5" width="143" height="75" rx="16" className="fill-surface stroke-line" />
      <text x="18" y="33" className="fill-ink text-[18px] font-semibold">{name}</text>
      <text x="18" y="56" className="fill-muted text-[15px]">{tool}</text>
    </g>
  );
}

export function SystemDiagram() {
  return (
    <div className="system relative">
      <svg
        viewBox="0 0 480 560"
        className="w-full"
        role="img"
        aria-label="Diagram: an online store, payments and a mobile app feed one database, which feeds AI features, reports and a web app"
      >
        {[...IN, ...OUT].map((d, i) => (
          <g key={d} fill="none" strokeLinecap="round">
            <path d={d} className="stroke-line" strokeWidth="2" />
            <path
              d={d}
              pathLength={100}
              className="pulse stroke-accent"
              strokeWidth="4"
              style={{ animationDelay: `${(i % 3) * -0.9 + (i > 2 ? -1.3 : 0)}s` }}
            />
          </g>
        ))}
        {SOURCES.map((n) => <Node key={n.name} y={0} {...n} />)}
        {OUTPUTS.map((n) => <Node key={n.name} y={484} {...n} />)}

        <rect x="72" y="194" width="336" height="172" rx="22" className="fill-accent" />
        <text x="98" y="234" className="fill-accent-ink text-[21px] font-semibold">One database</text>
        {ROWS.map((row, i) => (
          <g key={row} transform={`translate(98 ${250 + i * 34})`}>
            <line x2="284" className="stroke-accent-ink" strokeOpacity="0.25" />
            <text y="23" className="fill-accent-ink text-[16px]">{row}</text>
            <path d="m268 17 5 5 9-10" fill="none" className="stroke-accent-ink" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </svg>
      {/* No-JS pause control: anything that moves for more than five seconds needs one. */}
      <label className="motion-toggle absolute -bottom-9 right-0 cursor-pointer text-xs font-medium text-muted hover:text-ink has-focus-visible:outline-2 has-focus-visible:outline-accent">
        <input type="checkbox" className="sr-only" />
        <span>Pause animation</span>
      </label>
    </div>
  );
}
