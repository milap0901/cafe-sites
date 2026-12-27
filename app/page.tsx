import Link from "next/link";
import { Arrow } from "@/components/Shared";
import CafeDemo from "@/components/CafeDemo";
import Cup from "@/components/Cup";
import { hero } from "@/data/content";
import Portfolio from "@/components/Portfolio";
import { WHATSAPP_NUMBER } from "@/data/site";
import HomeAnchors from "@/components/HomeAnchors";

export default function Home() {
  return (
    <>
      <HomeAnchors />
      <section className="hero wrap">
        <div className="pitch">
          <p className="tag">
            <i />
            {hero.label}
          </p>
          <h1>
            {hero.title}
            <br />
            <em>{hero.accent}</em>
          </h1>
          <p className="lead">{hero.intro}</p>
          <div className="actions">
            <a href="#demo" className="btn primary">
              Try a menu <Arrow angle={90} />
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="textlink">
              WhatsApp us <Arrow />
            </a>
          </div>
        </div>
        <Cup />
      </section>
      <div className="tint">
        <CafeDemo />
      </div>
      <section className="wrap block" id="work">
        <div className="sectionHead">
          <h2>
            Sample <em>websites.</em>
          </h2>
          <Link className="textlink" href="/work#studio">
            Try your café name <Arrow />
          </Link>
        </div>
        <Portfolio />
      </section>
    </>
  );
}
