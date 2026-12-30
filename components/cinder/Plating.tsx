"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import type { Special } from "@/data/cinder";
import styles from "./plating.module.css";

// Final dimensions and initial offsets use percentages of the square stage.
// Each layer lands during its own interval of the scroll, from 0 to 1.
type Layer = [
  cell: number,
  x: number,
  y: number,
  width: number,
  height: number,
  start?: number,
  end?: number,
  lift?: number,
  drift?: number,
  twist?: number,
  angle?: number,
];
const layers: Record<Special["id"], Layer[]> = {
  burger: [
    [5, 50, 77, 98, 98],
    [4, 50, 72, 65, 51, 0, 0.23, 1, 1, -3],
    [3, 50, 65, 70, 63, 0.04, 0.38, 10, -3, -4, -2],
    [2, 50, 57.5, 69, 64, 0.18, 0.53, 18, 3, 4, 2],
    [1, 50, 46, 72, 52, 0.31, 0.69, 29, -3, -3, -2],
    [0, 50, 30.5, 66, 66, 0.43, 0.88, 35, 3, 5, 1],
  ],
  pizza: [
    [1, 50, 57, 97, 77],
    [0, 50, 50, 91, 77, 0, 0.42, 13, 0, -9],
    [2, 31, 43, 12, 8, 0.06, 0.44, 23, -11, 62, 12],
    [2, 58, 36, 12, 8, 0.1, 0.48, 26, 2, -54, -9],
    [2, 47, 52, 13, 9, 0.15, 0.52, 34, -5, 90, 5],
    [2, 72, 47, 13, 9, 0.21, 0.56, 29, 9, -74, -11],
    [2, 25, 54, 13, 9, 0.25, 0.6, 19, -14, 68, -6],
    [2, 60, 59, 14, 10, 0.3, 0.64, 32, 5, -46, 10],
    [3, 42, 39, 13, 10, 0.32, 0.71, 35, -17, 54, 40],
    [3, 61, 46, 15, 10, 0.35, 0.75, 31, -9, -78, -18],
    [3, 35, 50, 15, 10, 0.4, 0.8, 23, -3, 42, 78],
    [3, 44, 61, 16, 11, 0.44, 0.84, 57, -1, -48, 34],
    [3, 71, 55, 14, 10, 0.48, 0.88, 52, 5, 91, 140],
  ],
  steak: [
    [1, 50, 54, 96, 84],
    [0, 49, 49, 75, 56, 0, 0.49, 35, -3, -8],
    [2, 57, 46, 24, 20, 0.2, 0.68, 46, 14, 24, 4],
    [3, 43, 47, 46, 37, 0.37, 0.88, 50, -12, 12, -14],
  ],
};

export default function Plating({
  dish,
  preview = false,
  heat = true,
}: {
  dish: Special;
  preview?: boolean;
  heat?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const src = "/photos/" + dish.sheet + ".webp";

  // The small portfolio card assembles as it scrolls towards the centre.
  // The full menu gets the same CSS variable from its pinned section.
  useEffect(() => {
    if (!preview) return;
    const node = ref.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      const box = node.getBoundingClientRect();
      const progress = (window.innerHeight - box.top - box.height / 2) / (window.innerHeight * 0.5);
      node.style.setProperty("--assembly", String(media.matches ? 1 : Math.min(1, Math.max(0, progress))));
    }
    update();
    media.addEventListener("change", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [preview]);

  const rows = dish.id === "burger" ? 3 : 2;
  return (
    <span ref={ref} className={styles.stage} data-dish={dish.id} aria-hidden="true">
      {!preview && heat && <canvas className={styles.heat} width={208} height={156} />}
      <span className={styles.stack}>
        {layers[dish.id].map(
          ([cell, x, y, w, h, start, end = 1, lift = 0, drift = 0, twist = 0, angle = 0], i) => (
            <span
              key={i}
              className={start === undefined ? styles.plate : styles.piece}
              style={
                {
                  left: x + "%",
                  top: y + "%",
                  width: w + "%",
                  height: h + "%",
                  backgroundImage: "url(" + src + ")",
                  backgroundSize: "200% " + rows * 100 + "%",
                  backgroundPosition:
                    (cell % 2) * 100 + "% " + (Math.floor(cell / 2) * 100) / (rows - 1) + "%",
                  "--end": end,
                  "--rate": 1 / (end - (start ?? 0)),
                  "--lift": -lift + "cqw",
                  "--drift": drift + "cqw",
                  "--twist": twist + "deg",
                  "--angle": angle + "deg",
                } as CSSProperties
              }
            />
          ),
        )}
      </span>
    </span>
  );
}
