import Link from "next/link";
import { useEffect, useRef } from "react";
import { menus } from "@/data/stories";
import { Arrow } from "../Shared";
import { Book } from "./Book";
import { Sky, Sundae } from "./Sundae";
import s from "./highlights.module.css";

export default function Highlights() {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cards = Array.from(grid.current!.querySelectorAll("a"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function draw() {
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const distance = Math.min(innerHeight * 0.55, rect.height * 0.96);
        const progress = (innerHeight - rect.top) / distance;
        card.style.setProperty("--reveal", String(reduced.matches ? 1 : Math.min(1, Math.max(0, progress))));
      });
    }
    draw();
    reduced.addEventListener("change", draw);
    window.addEventListener("scroll", draw, { passive: true });
    window.addEventListener("resize", draw);
    return () => {
      reduced.removeEventListener("change", draw);
      window.removeEventListener("scroll", draw);
      window.removeEventListener("resize", draw);
    };
  }, []);
  return (
    <div className={s.grid} ref={grid}>
      {(["storybook", "sundae"] as const).map((key) => (
        <Link key={key} href={"/demo/" + key} className={s.card} data-menu={key}>
          {key === "sundae" && <Sky />}
          <span className={s.art}>{key === "storybook" ? <Book preview /> : <Sundae />}</span>
          <span className={s.copy}>
            <strong>{menus[key].label}</strong>
            <span>{menus[key].instruction}</span>
            <span className={s.cta}>
              Try the demo <Arrow angle={0} />
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
