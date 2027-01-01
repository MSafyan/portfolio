import { SITE } from "@/lib/site";
import { Arrow, ButtonLink, Container } from "./ui";

export function ContactCta({ title = "Have a project in mind?", flush = false }: { title?: string; /** Follows a tinted band, so no gap above. */ flush?: boolean }) {
  return (
    <section aria-labelledby="cta-heading" className={`stage ${flush ? "" : "mt-24 sm:mt-32"}`}>
      <Container className="py-20 sm:py-28">
        <h2 id="cta-heading" className="max-w-3xl font-serif text-5xl leading-[1.02] font-medium tracking-[-0.02em] text-balance sm:text-7xl">
          {title}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Tell me what you are building and where it hurts, and I will come back with questions or a plan.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/contact" data-cta="footer-panel">
            Start a project <Arrow />
          </ButtonLink>
          <a
            href={`mailto:${SITE.email}?subject=Project%20enquiry`}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-semibold transition-colors hover:border-ink"
          >
            {SITE.email}
          </a>
        </div>
      </Container>
    </section>
  );
}
