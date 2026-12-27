import { Intro, Process, Rows, Star } from "@/components/Shared";
import { pages } from "@/data/site";
import { introductions, principles } from "@/data/content";
import Cup from "@/components/Cup";
export const metadata = pages.about;
export default function About() {
  return (
    <>
      <div className="wrap about">
        <Intro {...introductions.about}>{introductions.about.copy}</Intro>
        <Cup />
      </div>
      <section className="tint">
        <div className="wrap block">
          <p className="tag">
            <Star />
            How we think
          </p>
          <h2>
            Built around <em>your day.</em>
          </h2>
          <Rows items={principles} />
        </div>
      </section>
      <Process />
    </>
  );
}
