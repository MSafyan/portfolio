import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Container, H2 } from "@/components/ui";
import { BUSINESS_ID, breadcrumbs, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Hire Muhammad Safyan — Contact",
  description:
    "Start a project with Muhammad Safyan: send a short brief about your SaaS, AI or data project by form or email, or hire through Upwork with payment protection.",
  path: "/contact",
});

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

const BRIEF = [
  "What you are building, and who it is for",
  "What exists today — code, data, infrastructure",
  "What is blocking you, or what success looks like",
  "Your timeline, and a budget range if you have one",
];

function Channels() {
  const channels = [
    { label: "Email", value: SITE.email, href: `mailto:${SITE.email}?subject=Project%20enquiry`, note: "Write directly from your inbox" },
    { label: "Upwork", value: "Hire on Upwork", href: SITE.profiles.upwork, note: "Payment protection, hourly or fixed price" },
    { label: "LinkedIn", value: "Connect on LinkedIn", href: SITE.profiles.linkedin, note: "Full-time and contract roles" },
  ];

  return (
    <>
      <ul className="divide-y divide-line border-y border-line">
        {channels.map((c) => (
          <li key={c.label}>
            <a
              href={c.href}
              {...(c.href.startsWith("http") ? { target: "_blank", rel: "me noopener" } : {})}
              className="flex items-baseline justify-between gap-4 py-4 hover:text-accent"
            >
              <span className="font-semibold">{c.label}</span>
              <span className="text-right text-sm text-muted break-all">{c.label === "Email" ? c.value : c.note}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-muted">
        Based in {SITE.location}, {SITE.countryName} (UTC+5). Working remotely with clients worldwide.
      </p>
    </>
  );
}

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph(breadcrumbs(CRUMBS), {
          "@type": "ContactPage",
          url: absoluteUrl("/contact"),
          about: { "@id": BUSINESS_ID },
        })}
      />
      <PageHeader
        crumbs={CRUMBS}
        title="Tell me about your project"
        intro="A few lines are enough to start. I will reply by email with questions, or with a short plan if the brief is clear."
        visual={
          <>
            <h2 className="sr-only">Send a message</h2>
            <ContactForm />
          </>
        }
      >
        {/* On phones the form comes first, so these move below it. */}
        <div className="mt-10 hidden lg:block">
          <Channels />
        </div>
      </PageHeader>
      <Container className="py-20 sm:py-28">
        <div className="mb-16 lg:hidden">
          <h2 className={H2}>Other ways to reach me</h2>
          <div className="mt-8">
            <Channels />
          </div>
        </div>
        <h2 className={H2}>What to include</h2>
        <ul className="mt-10 grid gap-x-14 gap-y-8 sm:grid-cols-2">
          {BRIEF.map((b) => (
            <li key={b} className="border-t-2 border-accent pt-5 font-serif text-2xl leading-snug">
              {b}
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
