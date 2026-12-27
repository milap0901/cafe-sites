import Link from "next/link";
import { CONTACT_EMAIL, NAV, WHATSAPP_NUMBER } from "@/data/site";
import { Brand, Arrow } from "./Shared";
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="invite">
          <h2>
            Let’s talk <em>coffee.</em>
          </h2>
          <Link className="btn" href="/contact">
            Start a project <Arrow />
          </Link>
        </div>
        <div className="links">
          <Brand />
          <div>
            {NAV.map((n) => (
              <Link href={n.href} key={n.href}>
                {n.label}
              </Link>
            ))}
          </div>
          <div>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`}>
              WhatsApp <Arrow />
            </a>
          </div>
        </div>
        <small>© {new Date().getFullYear()} CafeSites</small>
      </div>
    </footer>
  );
}
