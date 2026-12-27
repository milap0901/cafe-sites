import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { Preview } from "@/components/Portfolio";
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
        <div
          role="img"
          aria-label={p.imageAlt || `${p.name} preview. ${p.lead}${p.em} Primary action: ${p.cta}`}
        >
          <Preview p={p} />
        </div>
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
