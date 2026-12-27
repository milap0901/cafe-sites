import { Intro, Process } from "@/components/Shared";
import { pages } from "@/data/site";
import { introductions } from "@/data/content";
import Cup from "@/components/Cup";
export const metadata = pages.about;
export default function About() {
  return (
    <>
      <div className="wrap about">
        <Intro {...introductions.about}>{introductions.about.copy}</Intro>
        <Cup />
      </div>
      <div className="tint">
        <Process />
      </div>
    </>
  );
}
