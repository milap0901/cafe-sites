import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import { Arrow } from "./Shared";

import { themes } from "@/data/studio";

export function Preview({ p }: { p: Project }) {
  return (
    <div className={`preview ${p.variant}`} aria-hidden="true">
      {p.image ? (
        <img src={p.image} alt="" />
      ) : (
        <div className="mock">
          <div>
            <strong>{p.navLeft}</strong>
            <span>{p.navRight}</span>
          </div>
          <div className="composition">
            <div>
              <b>
                {p.lead}
                <i>{p.em}</i>
              </b>
              <small>{p.foot}</small>
              <span>{p.cta} ↗</span>
            </div>
            <img
              width={508}
              height={508}
              loading="lazy"
              className="art"
              src={`/photos/${themes[p.variant].shot}.webp`}
              alt=""
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function Portfolio({ full = false }: { full?: boolean }) {
  return (
    <div className={full ? "portfolio full" : "portfolio"}>
      {projects.map((p) => (
        <Link key={p.slug} className="project reveal" href={`/work/${p.slug}`}>
          <Preview p={p} />
          <div className="caption">
            <p className="meta">
              {p.kind}
              {p.concept ? " · Concept" : ""}
            </p>
            <h3>
              {p.name}
              <Arrow />
            </h3>
            {full && (
              <>
                <p>{p.short}</p>
                <span className="textlink">
                  View project <Arrow angle={0} />
                </span>
              </>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
