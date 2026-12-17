import type { Metadata } from "next";
import Link from "next/link";
import Split from "@/components/Split";
import Marquee from "@/components/Marquee";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Café websites designed by CafeSites: a specialty roaster, a garden bistro and a corner bakery.",
};

export default function Work() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="tag">Work</p>
          <h1>
            <Split text="Three cafés, three *different* websites." />
          </h1>
          <p className="lede">
            A roaster, a bistro and a bakery have nothing in common except hungry customers. Here is how each one gets its own look.
          </p>
        </div>
      </section>

      <Marquee items={["Selected work", "Fresh pours", "Real cafés", "New looks"]} variant="lime" rot={-1.5} />

      <section className="wrap" style={{ paddingBottom: "clamp(64px,10vw,140px)" }}>
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} />
        ))}
        <p className="note rv" style={{ marginTop: 36, maxWidth: "60ch" }}>
          These three are concept designs that show the range of what we do. Live examples from our client projects are available on request.
        </p>
      </section>

      <section className="sec cta-band">
        <div className="wrap">
          <p className="big rv">
            Your café could be <em>next.</em>
          </p>
          <Link className="btn rv" href="/contact">
            Start a project →
          </Link>
        </div>
      </section>
    </>
  );
}
