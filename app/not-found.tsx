import { ButtonLink, Container } from "@/components/ui";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="stage">
      <Container className="flex min-h-[70svh] flex-col justify-center py-24">
        <p className="font-serif text-8xl font-medium tracking-tight text-accent sm:text-9xl">404</p>
        <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight sm:text-6xl">This page doesn&rsquo;t exist</h1>
        <p className="mt-5 text-lg text-muted">It may have moved when the site was rebuilt.</p>
        <div className="mt-8 flex gap-3">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/work" variant="secondary">
            Case studies
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
