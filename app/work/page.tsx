import { introductions } from "@/data/content";
import { Intro, Arrow } from "@/components/Shared";
import Portfolio from "@/components/Portfolio";
import Feature from "@/components/cinder/Feature";
import Studio from "@/components/Studio";
import { pages } from "@/data/site";
export const metadata = pages.work;
export default function Work() {
  return (
    <>
      <Intro {...introductions.work}>{introductions.work.copy}</Intro>
      <section aria-label="Sample websites" className="wrap bottom">
        <Feature />
        <Portfolio />
        <a className="textlink" style={{ marginTop: 32 }} href="#studio">
          Try your café name and colours <Arrow angle={90} />
        </a>
      </section>
      <div className="tint bottom">
        <Studio />
      </div>
    </>
  );
}
