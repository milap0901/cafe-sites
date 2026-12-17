import Link from "next/link";
import type { Project } from "@/data/projects";

// Browser-window frame: shows the real screenshot if the project has one, otherwise the CSS concept mockup.
export function Mock({ p }: { p: Project }) {
  return (
    <div className={`mock tilt ${p.variant}`}>
      <div className="mbar">
        <i />
        <i />
        <i />
        <span>{p.url}</span>
      </div>
      {p.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img loading="lazy" decoding="async" src={p.image} alt={p.imageAlt ?? `${p.name} website`} />
      ) : (
        <div className="mbody">
          <div className="mnav">
            <span>{p.navLeft}</span>
            <span>{p.navRight}</span>
          </div>
          <h4>
            {p.lead}
            <em>{p.em}</em>
          </h4>
          <div className="mrow">
            <span>{p.foot}</span>
            <span className="mcta">{p.cta}</span>
          </div>
        </div>
      )}
    </div>
  );
}

const strong = { color: "var(--ink)", fontWeight: 500 } as const;

export default function ProjectCard({
  p,
  index,
  compact = false,
}: {
  p: Project;
  index: number;
  compact?: boolean;
}) {
  const flip = index % 2 === 1;
  return (
    <Link className={`proj rv${flip ? " flip" : ""}`} href={compact ? "/work" : "/contact"} data-cursor="View">
      <div>
        <p className="tag">{compact ? p.kind : `${String(index + 1).padStart(2, "0")} — ${p.kind}`}</p>
        {compact ? <h3 style={{ fontSize: "2.2rem" }}>{p.name}</h3> : <h2>{p.name}</h2>}
        {compact ? (
          <p style={{ color: "var(--mute)" }}>{p.short}</p>
        ) : (
          <>
            <p style={{ color: "var(--mute)" }}>
              <strong style={strong}>The need:</strong> {p.need}
            </p>
            <p style={{ color: "var(--mute)", marginTop: 10 }}>
              <strong style={strong}>What we did:</strong> {p.did}
            </p>
          </>
        )}
        <div className="meta">
          {!compact && !p.image && <span className="chip">Concept</span>}
          {p.chips.map(c => (
            <span className="chip" key={c}>
              {c}
            </span>
          ))}
        </div>
        {compact && (
          <p style={{ marginTop: 20 }}>
            <span className="arrow">→</span> View project
          </p>
        )}
      </div>
      <Mock p={p} />
    </Link>
  );
}
