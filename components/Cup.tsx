"use client";
import { useEffect, useRef, useState } from "react";
import { scene } from "@/data/site";

export default function Cup() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const canvas = ref.current!;
    if (
      !scene.enabled ||
      !window.WebGL2RenderingContext ||
      !canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" })
    )
      return;
    let active = true;
    let dispose: (() => void) | undefined;
    const mug = new Image();
    mug.src = "/mug.svg";
    Promise.all([import("./coffee"), mug.decode(), document.fonts.load('950 120px "DM Sans Variable"')])
      .then(([module]) => {
        if (!active) return;
        dispose = module.mount(canvas, mug, () => {
          dispose?.();
          setReady(false);
        });
        setReady(true);
      })
      .catch(() => setReady(false));
    return () => {
      active = false;
      dispose?.();
    };
  }, []);
  return (
    <div className={`cup ${ready ? "ready" : ""}`}>
      <div className="shade" />
      <img src="/cup.webp" alt="" className="poster" fetchPriority="high" />
      <canvas
        ref={ref}
        role="button"
        tabIndex={ready ? 0 : -1}
        aria-hidden={!ready}
        aria-label="Spin the coffee cup. Drag or use the arrow keys."
      />
      <svg
        className="rays"
        viewBox="0 0 80 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M12 43Q20 24 19 10M28 53Q45 33 58 24M38 68Q55 62 71 62" />
      </svg>
      {ready && (
        <span className="spin">
          Give it a spin
          <svg
            viewBox="0 0 108 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M102 48C50 57 44 11 62 17C84 25 27 58 6 6M4 24 5 4 23 13" />
          </svg>
        </span>
      )}
    </div>
  );
}
