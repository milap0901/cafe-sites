import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import Concept from "@/components/Concept";
import { themes } from "@/data/studio";
import { Arrow, Intro, Rows } from "@/components/Shared";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await project(props);
  return { title: p.name, description: p.short };
}
export default async function ProjectPage(props: Props) {
  const p = await project(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <Intro label={p.kind + (p.concept ? " · Concept design" : "")} title="" accent={p.name}>
        {p.short}
      </Intro>
      <article className="wrap bottom study">
        {p.concept ? (
          <Concept brand={{ name: p.name, theme: p.variant, palette: themes[p.variant].palette }} project />
        ) : (
          p.image && <img src={p.image} alt={p.imageAlt || p.name} style={{ width: "100%" }} />
        )}
        <Rows
          items={[
            ["The brief", p.need],
            ["The design", p.did],
            ["Key features", p.chips.join(" · ")],
          ]}
        />
        <div className="actions">
          <Link className="btn" href="/contact">
            Start a similar project <Arrow />
          </Link>
          <Link className="textlink" href={`/work/${next.slug}`}>
            Next project <Arrow angle={0} />
          </Link>
        </div>
      </article>
    </>
  );
}
