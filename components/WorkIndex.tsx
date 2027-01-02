import Link from "next/link";
import { getService } from "@/lib/services";
import type { CaseStudy } from "@/lib/work";
import { StudyVisual } from "./StudyVisual";
import { Heading } from "./ui";

/**
 * Every case study as one line: name, client, headline number. On wide screens the picture of the row under
 * the pointer shows beside the list. The pictures are stacked in order, so the first visible row's is on top.
 */
export function WorkIndex({ studies }: { studies: CaseStudy[] }) {
  return (
    <ul className="work-index relative border-b border-line lg:pr-[27rem]">
      {studies.map((w, i) => (
        <li key={w.slug} data-service={w.service}>
          <Link href={`/work/${w.slug}`} className="grid gap-x-8 gap-y-2 border-t border-line py-6 sm:grid-cols-[1fr_9.5rem]">
            <span>
              <span className="row-title block font-serif text-2xl leading-[1.15] font-medium tracking-tight text-pretty transition-colors">
                <Heading text={w.name} />
              </span>
              <span className="mt-1.5 block text-sm text-muted">
                {w.client}, {w.period} · {getService(w.service)?.name}
              </span>
            </span>
            <span className="flex items-baseline gap-2 sm:block">
              <span className="text-lg font-semibold tabular-nums">{w.metrics[0].value}</span>
              <span className="text-sm leading-snug text-muted sm:block">{w.metrics[0].label}</span>
            </span>
          </Link>
          <div aria-hidden="true" className="row-picture pointer-events-none absolute inset-y-0 right-0 hidden w-96 lg:block" style={{ zIndex: studies.length - i }}>
            <div className="drawn sticky top-28 h-60 overflow-hidden rounded-3xl bg-accent-soft">
              <div className="absolute inset-0 bg-accent-soft">
                <StudyVisual study={w} />
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
