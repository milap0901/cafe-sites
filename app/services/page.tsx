import { Intro, Rows, Star } from "@/components/Shared";
import CafeDemo from "@/components/CafeDemo";
import Packages from "@/components/Packages";
import { pages } from "@/data/site";
import { introductions, services, faqs } from "@/data/content";
export const metadata = pages.services;
export default function Services() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />
      <Intro {...introductions.services}>{introductions.services.copy}</Intro>
      <section aria-label="Services" className="wrap">
        <Rows items={services} />
      </section>
      <CafeDemo />
      <Packages />
      <section className="wrap block">
        <p className="tag">
          <Star />
          FAQ
        </p>
        <h2>
          Before we <em>start.</em>
        </h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
