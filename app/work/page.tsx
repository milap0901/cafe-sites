import { introductions } from "@/data/content";
import { Intro } from "@/components/Shared";
import Portfolio from "@/components/Portfolio";
import { pages } from "@/data/site";
export const metadata = pages.work;
export default function Work() {
  return (
    <>
      <Intro {...introductions.work}>{introductions.work.copy}</Intro>
      <section aria-label="Projects" className="wrap bottom">
        <Portfolio full />
      </section>
    </>
  );
}
