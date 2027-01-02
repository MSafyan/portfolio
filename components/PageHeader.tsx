import Link from "next/link";
import type { ReactNode } from "react";
import { Container, Heading } from "./ui";

/** Dark opening of every page. `visual` sits beside the title on wide screens and under it on phones. */
export function PageHeader({
  crumbs,
  title,
  intro,
  visual,
  footer,
  children,
}: {
  crumbs: { name: string; path: string }[];
  title: string;
  intro?: string;
  visual?: ReactNode;
  /** Full-width row at the bottom, e.g. a case study's numbers. */
  footer?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="stage opening overflow-hidden">
      <Container className="pt-10 pb-14 sm:pt-12 sm:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < crumbs.length - 1 ? (
                  <Link href={c.path} className="hover:text-ink">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className={`mt-10 sm:mt-14 ${visual ? "grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16" : ""}`}>
          <div className={visual ? "" : "max-w-4xl"}>
            <h1 className="font-serif text-[2.5rem] leading-[1.04] font-medium tracking-[-0.02em] text-pretty sm:text-5xl xl:text-6xl">
              <Heading text={title} />
            </h1>
            {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{intro}</p>}
            {children}
          </div>
          {/* Already on screen at load, so its drawings are shown finished. */}
          {visual && <div className="drawn min-w-0">{visual}</div>}
        </div>
        {footer && <div className="mt-14">{footer}</div>}
      </Container>
    </section>
  );
}
