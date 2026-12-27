import Planner from "./Planner";
import Link from "next/link";
import { packages } from "@/data/content";
import { Arrow, Star } from "./Shared";
export default function Packages() {
  return (
    <section className="tint">
      <div className="wrap block">
        <p className="tag">
          <Star />
          Website packages
        </p>
        <h2>
          Find <em>your fit.</em>
        </h2>
        <div className="packages">
          {packages.map((p) => (
            <article key={p.name} className={`reveal package ${p.featured ? "featured" : ""}`}>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <ul>
                {p.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link
                className="btn"
                href={`/contact?package=${encodeURIComponent(p.name)}`}
                aria-label={`Get a quote for ${p.name}`}
              >
                Get a quote <Arrow />
              </Link>
            </article>
          ))}
        </div>
        <Planner />
      </div>
    </section>
  );
}
