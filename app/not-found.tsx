import Link from "next/link";
import { Intro, Arrow } from "@/components/Shared";
export default function NotFound() {
  return (
    <div className="bottom">
      <Intro label="404 · Page not found" title="Off the" accent="menu.">
        This page has moved or no longer exists.
      </Intro>
      <div className="wrap">
        <Link href="/" className="btn">
          Back home <Arrow />
        </Link>
      </div>
    </div>
  );
}
