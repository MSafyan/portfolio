import { REVIEWS } from "@/lib/profile";
import { SITE } from "@/lib/site";
import { Arrow, Container } from "../ui";

// Shortest, most concrete praise first.
const ORDER = ["Nick Jarvis", "B. Bolliglu", "glowoutapp", "Will Badel", "kiwangreenaway"];
const SORTED = [...REVIEWS].sort((a, b) => ORDER.indexOf(a.author) - ORDER.indexOf(b.author));

/** The whole review, with the line that matters marked. */
function Quote({ quote, highlight }: { quote: string; highlight: string }) {
  const at = quote.indexOf(highlight);
  if (at < 0) throw new Error(`Review highlight is not in the quote: "${highlight}"`);
  return (
    <>
      &ldquo;{quote.slice(0, at)}
      <mark className="marker text-ink">{highlight}</mark>
      {quote.slice(at + highlight.length)}&rdquo;
    </>
  );
}

export function Reviews({ headingClass }: { headingClass: string }) {
  return (
    <section aria-labelledby="reviews-heading" className="mt-24 sm:mt-32">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="reviews-heading" className={headingClass}>What clients say after the project</h2>
          <p className="mt-8 font-serif text-7xl leading-none font-medium tracking-tight text-accent sm:text-8xl">100%</p>
          <p className="mt-3 max-w-xs text-lg leading-snug text-muted">Job Success Score on Upwork, with the Top Rated badge</p>
          <a
            href={SITE.profiles.upwork}
            target="_blank"
            rel="noopener"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
          >
            See my Upwork profile <Arrow />
          </a>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {SORTED.map((r) => (
            <li key={r.author} className="draw-scope py-9 sm:py-10">
              <figure>
                <blockquote className="font-serif text-[1.35rem] leading-[1.5] text-muted text-pretty sm:text-2xl sm:leading-[1.45]">
                  <Quote quote={r.quote} highlight={r.key} />
                </blockquote>
                <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm">
                  <span>
                    <span className="font-semibold">{r.author}</span>
                    <span className="text-muted">, {r.context}</span>
                  </span>
                  <span className="text-muted">{r.platform}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
