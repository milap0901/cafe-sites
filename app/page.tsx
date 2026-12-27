import Link from "next/link";
import { Arrow, Star, Process } from "@/components/Shared";
import CafeDemo from "@/components/CafeDemo";
import Studio from "@/components/Studio";
import Cup from "@/components/Cup";
import { audiences, hero } from "@/data/content";
import Packages from "@/components/Packages";
import Portfolio from "@/components/Portfolio";

export default function Home() {
  return (
    <>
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
            <Link href="#studio" className="btn primary">
              Preview my café <Arrow angle={90} />
            </Link>
            <Link href="#demo" className="textlink">
              Try the demo <Arrow angle={90} />
            </Link>
          </div>
        </div>
        <Cup />
      </section>
      <div className="ticker">
        {[0, 1].map((i) => (
          <div key={i} aria-hidden={i === 1}>
            {audiences.map((x) => (
              <span key={x}>
                <Star />
                {x}
              </span>
            ))}
          </div>
        ))}
      </div>
      <Studio />
      <CafeDemo />
      <section className="wrap bottom" id="work">
        <p className="tag">
          <Star />
          Selected work
        </p>
        <div className="sectionHead">
          <h2>
            Fresh from <em>the studio.</em>
          </h2>
          <Link className="textlink" href="/work">
            All projects <Arrow />
          </Link>
        </div>
        <Portfolio />
      </section>
      <Packages />
      <Process />
    </>
  );
}
