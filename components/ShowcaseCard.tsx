import Link from "next/link";
import type { Project } from "@/data/projects";
import { Mock } from "./ProjectCard";

// Card for the sideways-scrolling showcase on the homepage.
export default function ShowcaseCard({ p, index }: { p: Project; index: number }) {
  return (
    <Link className="hs-card" href="/work" data-cursor="View">
      <Mock p={p} />
      <div className="info">
        <h3>
          <span className="tag" style={{ marginRight: 12 }}>{String(index + 1).padStart(2, "0")}</span>
          {p.name}
        </h3>
        <span className="tag">{p.kind}</span>
      </div>
    </Link>
  );
}
