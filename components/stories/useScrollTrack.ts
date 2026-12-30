import { useEffect, useRef, useState } from "react";

const clamp = (x: number) => Math.min(1, Math.max(0, x));

// The page is the timeline. Only the active step needs a React render.
export function useScrollTrack(stops: number) {
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const node = track.current!;
    const panel = node.firstElementChild!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let previous = -1;
    let active = -1;
    let distance = 0;
    let frame = 0;
    function update() {
      frame = 0;
      const box = node.getBoundingClientRect();
      const length = box.height - panel.getBoundingClientRect().height;
      if (length <= 0) return;
      let progress = clamp(-box.top / length);
      if (distance && length !== distance && previous >= 0 && box.bottom > 0) {
        // Keep the current page on rotation and mobile toolbar changes.
        progress = previous;
        window.scrollTo({ top: window.scrollY + box.top + progress * length, behavior: "instant" });
      }
      distance = length;
      if (progress === previous) return;
      previous = progress;
      node.style.setProperty("--progress", String(progress));
      const next = Math.round(progress * (stops - 1));
      if (next !== active) {
        active = next;
        setStep(next);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function reset() {
      previous = active = -1;
      distance = 0;
      update();
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(node);
    observer.observe(panel);
    motion.addEventListener("change", reset);
    window.addEventListener("scroll", schedule, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", reset);
      cancelAnimationFrame(frame);
    };
  }, [stops]);

  function seek(index: number) {
    const node = track.current!;
    const box = node.getBoundingClientRect();
    const distance = box.height - node.firstElementChild!.getBoundingClientRect().height;
    if (distance <= 0) {
      setStep(index);
      node.style.setProperty("--progress", String(index / (stops - 1)));
      return;
    }
    window.scrollTo({ top: window.scrollY + box.top + (distance * index) / (stops - 1), behavior: "smooth" });
  }
  return { track, step, seek };
}
