import Link from "next/link";
import { Arrow } from "../ui";

// The hero visual: three systems from the case studies, one at a time. The visitor picks one; the switch is
// radio buttons and CSS (".system" in globals.css), so it ships no JavaScript. Facts come from lib/work.ts.

type Part = { name: string; tool: string };
type System = {
  tab: string;
  slug: string;
  link: string;
  /** Read out instead of the drawing. */
  alt: string;
  sources: [Part, Part, Part];
  core: string;
  rows: [string, string, string];
  outputs: [Part, Part, Part];
};

const SYSTEMS: System[] = [
  {
    tab: "Data",
    slug: "shopify-retail-data-warehouse",
    link: "See the data warehouse",
    alt: "Diagram: an online store, ten shops and wholesale feed one Azure database, which feeds sales reports, a stock history and alerts",
    sources: [
      { name: "Online store", tool: "Shopify" },
      { name: "10 shops", tool: "Shopify" },
      { name: "Wholesale", tool: "Apparel Magic" },
    ],
    core: "One Azure database",
    rows: ["Sales", "Returns", "Stock"],
    outputs: [
      { name: "Reports", tool: "Power BI" },
      { name: "Stock history", tool: "Every day" },
      { name: "Alerts", tool: "By email" },
    ],
  },
  {
    tab: "Marketplace",
    slug: "the-gala-events-marketplace",
    link: "See The Gala marketplace",
    alt: "Diagram: a customer app, a provider app and an admin panel use one Laravel back end, which connects to MyFatoorah, Tabby and Tamara",
    sources: [
      { name: "Customers", tool: "Flutter app" },
      { name: "Providers", tool: "Flutter app" },
      { name: "Admin", tool: "React" },
    ],
    core: "One Laravel back end",
    rows: ["Bookings", "Payments", "Payouts"],
    outputs: [
      { name: "Cards", tool: "MyFatoorah" },
      { name: "Pay later", tool: "Tabby" },
      { name: "Pay later", tool: "Tamara" },
    ],
  },
  {
    tab: "AI",
    slug: "wesion-ai-matching",
    link: "See the AI matching",
    alt: "Diagram: members' strengths, interests and values feed 11 AI services, which produce matches, video recommendations and weekly summaries",
    sources: [
      { name: "Strengths", tool: "Pinecone" },
      { name: "Interests", tool: "Pinecone" },
      { name: "Values", tool: "Pinecone" },
    ],
    core: "11 AI services",
    rows: ["Matching", "Recommendations", "Content checks"],
    outputs: [
      { name: "Matches", tool: "40+ out of 100" },
      { name: "Videos", tool: "Per member" },
      { name: "Summaries", tool: "Every week" },
    ],
  },
];

const X = [0, 168, 336];
const IN = ["M72 76C72 142 156 128 156 194", "M240 76V194", "M408 76C408 142 324 128 324 194"];
const OUT = ["M156 366C156 432 72 418 72 484", "M240 366V484", "M324 366C324 432 408 418 408 484"];

function Node({ x, y, name, tool }: { x: number; y: number } & Part) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0.5" y="0.5" width="143" height="75" rx="16" className="fill-surface stroke-line" />
      <text x="18" y="33" className="fill-ink text-[18px] font-semibold">{name}</text>
      <text x="18" y="56" className="fill-muted text-[15px]">{tool}</text>
    </g>
  );
}

function Drawing({ system }: { system: System }) {
  return (
    <svg viewBox="0 0 480 560" className="w-full" role="img" aria-label={system.alt}>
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
      {system.sources.map((n, i) => <Node key={i} x={X[i]} y={0} {...n} />)}
      {system.outputs.map((n, i) => <Node key={i} x={X[i]} y={484} {...n} />)}

      <rect x="72" y="194" width="336" height="172" rx="22" className="fill-accent" />
      <text x="98" y="234" className="fill-accent-ink text-[21px] font-semibold">{system.core}</text>
      {system.rows.map((row, i) => (
        <g key={row} transform={`translate(98 ${250 + i * 34})`}>
          <line x2="284" className="stroke-accent-ink" strokeOpacity="0.25" />
          <text y="23" className="fill-accent-ink text-[16px]">{row}</text>
          <path d="m268 17 5 5 9-10" fill="none" className="stroke-accent-ink" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </svg>
  );
}

export function SystemDiagram() {
  return (
    <div className="system">
      <fieldset className="mb-7">
        <legend className="mb-3 text-sm text-muted">Pick a system I have built</legend>
        <div className="switch grid grid-cols-3">
          {SYSTEMS.map((s, i) => (
            <label key={s.slug}>
              <input type="radio" name="system" value={i} defaultChecked={i === 0} className="sr-only" />
              {s.tab}
            </label>
          ))}
        </div>
      </fieldset>
      {SYSTEMS.map((s, i) => (
        <div key={s.slug} className="system-panel" data-panel={i}>
          <Drawing system={s} />
          <Link href={`/work/${s.slug}`} data-cta="hero-system" className="mt-5 inline-flex items-center gap-1.5 pr-32 text-sm font-semibold text-accent">
            {s.link} <Arrow />
          </Link>
        </div>
      ))}
      {/* No-JS pause control: anything that moves for more than five seconds needs one. */}
      <label className="motion-toggle -mt-5 ml-auto w-fit cursor-pointer text-xs leading-5 font-medium text-muted hover:text-ink has-focus-visible:outline-2 has-focus-visible:outline-accent">
        <input type="checkbox" className="sr-only" />
        <span>Pause animation</span>
      </label>
    </div>
  );
}
