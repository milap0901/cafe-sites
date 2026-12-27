"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import type { Special } from "@/data/cinder";
import { heat } from "./heat";
import styles from "./plating.module.css";

// Centre and size are percentages of a square stage. The first piece stays on the table.
type Layer = [
  cell: number,
  x: number,
  y: number,
  width: number,
  height: number,
  delay?: number,
  angle?: number,
];
const layers: Record<Special["id"], Layer[]> = {
  burger: [
    [5, 50, 77, 98, 98],
    [4, 50, 72, 65, 51, 0],
    [3, 50, 65, 70, 63, 260, -2],
    [2, 50, 57.5, 69, 64, 510, 2],
    [1, 50, 46, 72, 52, 780, -2],
    [0, 50, 30.5, 66, 66, 1050, 1],
  ],
  pizza: [
    [1, 50, 57, 97, 77],
    [0, 50, 50, 91, 77, 0],
    [2, 31, 43, 12, 8, 320, 12],
    [2, 58, 36, 12, 8, 400, -9],
    [2, 47, 52, 13, 9, 480, 5],
    [2, 72, 47, 13, 9, 550, -11],
    [2, 25, 54, 13, 9, 610, -6],
    [2, 60, 59, 14, 10, 680, 10],
    [3, 42, 39, 13, 10, 790, 40],
    [3, 61, 46, 15, 10, 870, -18],
    [3, 35, 50, 15, 10, 930, 78],
    [3, 44, 61, 16, 11, 1020, 34],
    [3, 71, 55, 14, 10, 1090, 140],
  ],
  steak: [
    [1, 50, 54, 96, 84],
    [0, 49, 49, 75, 56, 0],
    [2, 57, 46, 24, 20, 560, 4],
    [3, 43, 47, 46, 37, 1040, -14],
  ],
};

export default function Plating({ dish, preview = false }: { dish: Special; preview?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const flames = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  const src = "/photos/" + dish.sheet + ".webp";
  useEffect(() => {
    const node = ref.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let ready = false,
      visible = false,
      disposed = false;
    function update() {
      if (!disposed) setPlaying(visible && ready && !media.matches);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.45) visible = true;
        if (!entry.isIntersecting) visible = false;
        update();
      },
      { threshold: [0, 0.45] },
    );
    io.observe(node);
    media.addEventListener("change", update);
    const img = new Image();
    img.src = src;
    img
      .decode()
      .then(() => {
        ready = true;
        update();
      })
      .catch(() => {
        ready = true;
        update();
      });
    return () => {
      disposed = true;
      io.disconnect();
      media.removeEventListener("change", update);
    };
  }, [src]);
  useEffect(() => {
    if (playing && flames.current) return heat(flames.current, dish.id === "steak" ? 520 : 1320);
  }, [playing, dish.id]);
  const rows = dish.id === "burger" ? 3 : 2;
  return (
    <span ref={ref} className={styles.stage} data-playing={playing} data-dish={dish.id} aria-hidden="true">
      {!preview && playing && <canvas className={styles.heat} ref={flames} width={208} height={156} />}
      <span className={styles.stack}>
        {layers[dish.id].map(([cell, x, y, w, h, delay, angle = 0], i) => (
          <span
            key={i}
            className={delay === undefined ? styles.plate : styles.piece}
            style={
              {
                left: x + "%",
                top: y + "%",
                width: w + "%",
                height: h + "%",
                backgroundImage: "url(" + src + ")",
                backgroundSize: "200% " + rows * 100 + "%",
                backgroundPosition: (cell % 2) * 100 + "% " + (Math.floor(cell / 2) * 100) / (rows - 1) + "%",
                "--delay": (delay ?? 0) + "ms",
                "--twist": (i % 2 ? 1 : -1) * (w < 50 ? 82 : 9) + "deg",
                "--drift": (i % 2 ? 1 : -1) * (w < 50 ? 9 : 4) + "cqw",
                "--angle": angle + "deg",
              } as CSSProperties
            }
          />
        ))}
      </span>
    </span>
  );
}
