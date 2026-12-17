import Link from "next/link";

const packages = [
  { name: "Essential", for: "For small cafés", items: ["Beautiful landing page", "Menu section", "Contact information", "Mobile responsive design"] },
  { name: "Signature", for: "For established cafés", badge: "Popular choice", items: ["Multi-page website", "Interactive menu", "Gallery", "Google Maps integration", "WhatsApp integration"] },
  { name: "Experience", for: "For premium coffee brands", badge: "Premium", items: ["Everything in Signature", "Online ordering", "E-commerce functionality", "Advanced animations", "Custom branding experience"] },
];

export default function Packages() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head rv">
          <p className="tag">Website packages</p>
          <h2>Pick the site that fits <em>your café.</em></h2>
        </div>
        <div className="pkgs">
          {packages.map(p => (
            <article className={`pkg rv${p.name === "Signature" ? " feat" : ""}`} key={p.name}>
              {p.badge && <span className="pkg-badge">{p.badge}</span>}
              <h3>{p.name}</h3>
              <p className="pkg-for">{p.for}</p>
              <ul>
                {p.items.map(i => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <Link className="btn sm" href="/contact">
                Get a quote →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
