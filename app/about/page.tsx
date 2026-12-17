import type { Metadata } from "next";
import Link from "next/link";
import Split from "@/components/Split";
import Marquee from "@/components/Marquee";

export const metadata: Metadata = {
  title: "About",
  description: "CafeSites builds websites only for cafés. Here is how we think about the work and how we work with you.",
};

const values = [
  ["Phone first", "Most guests look you up on a phone, often on the way over. If it isn’t quick and clear there, nothing else matters."],
  ["Plain language", "We explain what we’re doing and why, without jargon. You should always know what you’re paying for."],
  ["Honest advice", "If you don’t need online ordering, we’ll say so. If a cheaper option does the job, we’ll tell you that too."],
  ["Easy to keep up", "A website that’s hard to update goes stale. We build yours so changing the specials takes minutes, not a phone call."],
];

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="tag">About</p>
          <h1>
            <Split text="We only build for *cafés.*" />
          </h1>
          <p className="lede">
            Websites for cafés are not like websites for anyone else. The menu changes, the hours change, and the customer is standing outside deciding where to go. That’s the problem we like.
          </p>
        </div>
      </section>

      <Marquee items={["Phone first", "Plain language", "Honest advice", "Easy to keep up"]} variant="ink" rot={-1.5} />

      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="tag">How we think</p>
            <h2>Four things we hold to.</h2>
          </div>
          <ol className="rows">
            {values.map(([t, d], i) => (
              <li className="rv" key={t}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="cols2">
            <div className="rv">
              <p className="tag">Working together</p>
              <h2 style={{ margin: "16px 0 0" }}>What to expect from us.</h2>
            </div>
            <div className="rv">
              <p>
                You’ll know who is working on your site and where it stands at each step. We show you designs before we build, and we show you the site before we launch.
              </p>
              <p>
                When something isn’t right, we want to hear it early. Changes are easier to make on day three than on day thirty.
              </p>
              <p>And after launch, we’re still here.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec cta-band">
        <div className="wrap">
          <p className="big rv">
            Let’s talk about <em>your café.</em>
          </p>
          <Link className="btn rv" href="/contact">
            Get in touch →
          </Link>
        </div>
      </section>
    </>
  );
}
