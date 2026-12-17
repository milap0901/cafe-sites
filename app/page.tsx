import Link from "next/link";
import Split from "@/components/Split";
import ScrubText from "@/components/ScrubText";
import Marquee from "@/components/Marquee";
import Stickers from "@/components/Stickers";
import Packages from "@/components/Packages";
import HeroDevices from "@/components/HeroDevices";
import Badge from "@/components/Badge";
import ShowcaseCard from "@/components/ShowcaseCard";
import { projects } from "@/data/projects";
import { TAGLINE } from "@/data/site";

const jobs = [
  ["Show the menu", "People decide before they arrive. A clear menu with real prices, readable on a phone in bright sunlight, beats a PDF nobody can zoom into."],
  ["Say where you are", "Opening hours, map, phone number and parking, identical on your site and on Google. Wrong hours cost you more guests than a plain design ever will."],
  ["Make the next step easy", "Book a table, order ahead, or call. One obvious button, on every page, that works with one thumb."],
];

const steps = [
  ["Listen", "A short call about your café, your regulars and what you want more of."],
  ["Design", "You see the look and the menu layout before anything is built."],
  ["Build", "Fast pages with your menu, map and booking connected and tested on real phones."],
  ["Launch", "We go live together, then stay on hand while you get used to it."],
];

const fixes = [
  ["Website not bringing guests?", "We look at what's slowing it down, like a hard-to-read menu, wrong hours or a hidden booking button, and fix it. No need to start from scratch."],
  ["Menu that's hard to read", "We redesign your menu so guests can read it on a phone, see real prices and order or book in one tap."],
  ["Logo and look feel tired?", "A fresh logo, colours and photos that match your café, so your site, Instagram and signage all feel like one place."],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Stickers />
        <div className="wrap">
          <div className="hero-main">
            <div>
              <p className="tag">{TAGLINE}</p>
              <h1>
                <Split text="Your café deserves more than an *Instagram page.*" />
              </h1>
              <p className="lede">
                We build beautiful websites that turn coffee lovers into loyal customers.{" "}
                <strong>Menu, hours, map and booking</strong>, all easy to find and easy to keep up to date.
              </p>
              <div className="cta">
                <Link className="btn lg" href="/contact">
                  Build my café website →
                </Link>
                <Link className="link" href="/work">
                  See our work <span>→</span>
                </Link>
              </div>
            </div>
            <HeroDevices />
          </div>
          <div className="hero-foot">
            <div className="who">
              <p className="tag">We build for</p>
              <ul>
                <li>Coffee shops</li>
                <li>Bakeries</li>
                <li>Bistros &amp; restaurants</li>
                <li>Independent roasters</li>
              </ul>
            </div>
          </div>
        </div>
        <Badge />
      </section>

      <Marquee items={["Menus", "Booking", "Google Maps", "Instagram", "Mobile first", "Easy edits"]} variant="lime" rot={-2} />
      <Marquee items={["Coffee shops", "Bakeries", "Bistros", "Roasters", "Brunch spots"]} variant="tomato" reverse rot={1.5} />

      <section className="sec">
        <div className="wrap">
          <p className="tag rv" style={{ marginBottom: 28 }}>01 — The brief</p>
          <ScrubText text="A café website has *three jobs.* Show the menu. Say where you are. Make the next step easy. Everything else is *decoration.*" />
          <ol className="rows" style={{ marginTop: "clamp(48px,7vw,96px)" }}>
            {jobs.map(([t, d], i) => (
              <li className="rv" key={t}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="hs">
        <div className="hs-pin">
        <div className="wrap hs-head sec-head" style={{ marginBottom: 48 }}>
          <p className="tag">02 — Selected work</p>
          <h2>Every café looks like <em>itself.</em></h2>
        </div>
        <div className="hs-track">
          {projects.map((p, i) => (
            <ShowcaseCard key={p.slug} p={p} index={i} />
          ))}
        </div>
        <div className="hs-bar" aria-hidden="true">
          <i />
        </div>
        </div>
      </section>

      <Packages />

      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="tag">03 — How it works</p>
            <h2>From first chat to first guest.</h2>
          </div>
          <ol className="steps">
            {steps.map(([t, d]) => (
              <li className="rv" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="tag">04 — Already have a café site?</p>
            <h2>Not working well? <em>We&apos;ll help you fix it.</em></h2>
          </div>
          <ol className="rows">
            {fixes.map(([t, d], i) => (
              <li className="rv" key={t}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <Link className="btn rv" href="/contact" style={{ marginTop: 40 }}>
            Get a free site check →
          </Link>
        </div>
      </section>

      <section className="sec cta-band">
        <div className="wrap">
          <p className="big rv">
            Tell us about <em>your café.</em>
          </p>
          <Link className="btn rv" href="/contact">
            Start a project →
          </Link>
        </div>
      </section>
    </>
  );
}
