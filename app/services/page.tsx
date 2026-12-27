import { Intro, Rows, Star } from "@/components/Shared";
import Link from "next/link";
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
      <Packages />
      <section className="wrap more-services" aria-label="Service details">
        <details className="service-list">
          <summary>What else can you help with?</summary>
          <Rows items={services} />
          <Link className="textlink" href="/demo">
            Try a menu <span aria-hidden="true">↗</span>
          </Link>
        </details>
      </section>
      <section className="wrap block">
        <p className="tag">
          <Star />
          FAQ
        </p>
        <h2>
          Common <em>questions.</em>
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
