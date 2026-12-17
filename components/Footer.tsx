import Link from "next/link";
import { CONTACT_EMAIL, NAV, TAGLINE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="big">Let’s make your café easy to find.</p>
        <Link className="btn" href="/contact" style={{ marginBottom: 56 }}>
          Start your project →
        </Link>
        <div className="fcols">
          <div>
            <p className="tag">CafeSites</p>
            <p style={{ color: "var(--mute)" }}>{TAGLINE}</p>
          </div>
          <div>
            <p className="tag">Pages</p>
            {[...NAV, { href: "/contact", label: "Contact" }].map(n => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </div>
          <div>
            <p className="tag">Say hello</p>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>
        <p className="tiny">© {new Date().getFullYear()} CafeSites</p>
        <p className="wordmark" aria-hidden="true">
          cafesites
        </p>
      </div>
    </footer>
  );
}
