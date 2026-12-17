import type { Metadata } from "next";
import Link from "next/link";
import Split from "@/components/Split";
import Packages from "@/components/Packages";
import Marquee from "@/components/Marquee";

export const metadata: Metadata = {
  title: "Services",
  description: "What CafeSites does for cafés: design, menus, booking and ordering, local search, and a site you can edit yourself.",
};

const services = [
  ["Design & build", "A look that matches your café, built to be fast on a phone. We use tools your team can edit, such as WordPress or Shopify, and go custom only when the project needs it."],
  ["Menus that read well", "Photos, prices and dietary tags in text, not a locked PDF. Easy to read outdoors, easy for you to change when the specials change."],
  ["Booking & ordering", "Table reservations or order-ahead, connected to the tools you already use where possible, so nothing is typed in twice."],
  ["Local search", "Your Google Business Profile, opening hours and map pin set up to match your site, so people nearby see the right information first."],
  ["Social, kept in sync", "Your Instagram feed appears on the site, so a fresh post is a fresh homepage with no extra work."],
  ["Edit it yourself", "We show you how to change hours, specials and photos, in plain language. No developer needed for everyday changes."],
];

const bring = [
  "Your logo, if you have one",
  "Your current menu and prices",
  "Opening hours and address",
  "A few photos of the café, the food and the people",
  "Links to your Instagram and Google profile",
];

const faqs = [
  ["How long does a website take?", "It depends on the size of your menu and whether you need booking or ordering. After our first call we give you a clear timeline in writing."],
  ["How much does it cost?", "It depends on what you need, so we don’t quote before we’ve spoken. After the first call you get a fixed, written quote with no surprises."],
  ["I already have a website. Can you improve it?", "Yes. Send us the link and we’ll tell you honestly whether it needs a refresh or a rebuild."],
  ["Will it work on phones?", "That’s where we start. Most café visitors are on a phone, so every page is designed for a small screen first."],
  ["What happens after launch?", "We stay available for questions and updates. If you’d rather make changes yourself, we show you how."],
];

// Same questions as below, in a form Google can show as expandable answers in search results.
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Services() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className="page-head">
        <div className="wrap">
          <p className="tag">Services</p>
          <h1>
            <Split text="Everything a café needs online, *nothing it doesn’t.*" />
          </h1>
          <p className="lede">
            One site that does its job quietly: it gets found, shows what you serve and turns visitors into guests.
          </p>
        </div>
      </section>

      <Marquee items={["Design", "Menus", "Booking", "Local search", "Instagram", "Edit it yourself"]} variant="tomato" reverse rot={1.5} />

      <section className="wrap" style={{ paddingBottom: "clamp(64px,10vw,140px)" }}>
        <ol className="rows">
          {services.map(([t, d], i) => (
            <li className="rv" key={t}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <Packages />

      <section className="sec alt">
        <div className="wrap">
          <div className="cols2">
            <div className="rv">
              <p className="tag">What we need from you</p>
              <h2 style={{ margin: "16px 0 24px" }}>Bring the basics. We’ll do the rest.</h2>
              <p className="lede">
                You don’t need a perfect brief or professional photos to start. We’ll tell you what’s worth improving first.
              </p>
            </div>
            <ul className="list-plain rv">
              {bring.map(b => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="tag">Questions</p>
            <h2>Things café owners ask us.</h2>
          </div>
          {faqs.map(([q, a]) => (
            <details className="rv" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="sec cta-band">
        <div className="wrap">
          <p className="big rv">
            Not sure? <em>Just ask.</em>
          </p>
          <Link className="btn rv" href="/contact">
            Talk to us →
          </Link>
        </div>
      </section>
    </>
  );
}
