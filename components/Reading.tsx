// Helps on long pages. CSS only (see "Reading" in globals.css): where the browser lacks support, the
// progress line stays hidden and the list is a plain list of links.

/** Thin line under the header that fills as the element marked `reading` is read. */
export function ReadingProgress() {
  return <span aria-hidden="true" className="reading-progress" />;
}

/** Section links; the one being read is marked. */
export function OnThisPage({ items, className = "" }: { items: { id: string; text: string }[]; className?: string }) {
  return (
    <nav aria-label="On this page" className={`rounded-3xl border border-line p-6 text-sm ${className}`}>
      <p className="font-semibold">On this page</p>
      <ol className="toc mt-3">
        {items.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className="block border-l-2 border-line py-1.5 pl-4 text-muted transition-colors hover:text-accent">
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
