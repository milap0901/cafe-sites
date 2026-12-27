import { introductions } from "@/data/content";
import { Intro } from "@/components/Shared";
import Link from "next/link";
import Portfolio from "@/components/Portfolio";
import { pages } from "@/data/site";
export const metadata = pages.work;
export default function Work() {
  return (
    <>
      <Intro {...introductions.work}>{introductions.work.copy}</Intro>
      <section aria-label="Projects" className="wrap bottom">
        <Portfolio full />
        <Link className="btn" style={{ marginTop: 48 }} href="/demo">
          Try the menu and kitchen demo ↗
        </Link>
      </section>
    </>
  );
}
