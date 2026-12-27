import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import { Arrow } from "./Shared";

function Art({ variant }: { variant: Project["variant"] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 260" className="art">
      {variant === "m1" ? (
        <g transform="rotate(10 120 130)">
          <path fill="#c54a1b" d="m43 18 146 2 8 37 13 183-182 1L44 55z" />
          <path fill="#f16b2f" d="m43 18 146 2-4 33 7 182-164 6L44 55z" />
          <path stroke="#943311" opacity=".65" strokeWidth="2" d="m47 30 138 2M44 51l140 2M34 231l152-5" />
          <circle cx="114" cy="62" r="5" fill="#a3421a" />
          <path fill="#ffedc7" d="M52 95 172 92 176 201 47 205z" />
          <g fill="#351810" textAnchor="middle" fontFamily="Georgia">
            <text x="112" y="121" fontSize="16">
              Ember &amp; Oak
            </text>
            <path d="M111 134q-27 26 0 34-9-10 3-18-3 8 4 16 21-11-2-31l-1 10z" />
            <text x="112" y="189" letterSpacing="2" fontSize="9">
              SINGLE ORIGIN
            </text>
          </g>
        </g>
      ) : variant === "m2" ? (
        <g>
          <path d="M67 237Q76 128 189 18" stroke="#405235" strokeWidth="5" fill="none" />
          <path
            fill="#325839"
            d="M130 89Q141 20 39 6q5 83 91 83M111 127Q178 31 231 78q-29 57-120 49M89 162Q86 89 8 99q6 65 81 63M74 200Q166 127 219 201q-54 54-145-1"
          />
          <path fill="#f3b22a" d="M75 107q49 26 1 86-12 13-31 14l-7 4-6-9Q-2 119 75 107" />
          <path fill="#ffd45a" d="M151 92q62 2 52 61l-3 22-12 1q-83 7-66-61l7-14z" />
          <path
            d="M72 36 125 84M218 82 136 113M100 196l87 7M138 107q-18 30 15 51M60 119q-25 15-21 43"
            fill="none"
            stroke="#fff6d7"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g stroke="#9d273e" strokeWidth="4" strokeLinejoin="round">
          <ellipse cx="120" cy="211" rx="116" ry="22" fill="#e63447" />
          <path fill="#fff1ca" d="M23 104v92q95 38 194 0v-92z" />
          <path fill="#f998a8" d="M23 135q98 42 194 0v23q-96 43-194 0z" />
          <path fill="#fff8eb" d="M23 97v37q15 36 28 0 26 74 46 9 30 42 50-6 27 78 41-7 15 20 29-4V97z" />
          <ellipse cx="120" cy="97" rx="97" ry="26" fill="#ffe6db" />
          {[68, 115, 162].map((x, i) => (
            <g key={x} transform={`translate(${x} ${i === 1 ? 69 : 83})`}>
              <path d="M0 1Q0-39 20-53" strokeLinecap="round" fill="none" />
              <circle r="19" fill="#e62d40" />
              <circle cx="-6" cy="-7" r="4" fill="#fff" stroke="none" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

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
            <Art variant={p.variant} />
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
