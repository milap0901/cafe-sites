import type { CSSProperties } from "react";

// Scrolling ticker band. Purely decorative, so it is hidden from screen readers. Speeds up while the page scrolls.
export default function Marquee({
  items,
  variant = "lime",
  reverse = false,
  rot = -2,
}: {
  items: string[];
  variant?: "lime" | "tomato" | "ink";
  reverse?: boolean;
  rot?: number;
}) {
  return (
    <div className="mq-wrap" aria-hidden="true">
      <div className={`mq ${variant}${reverse ? " rev" : ""}`} style={{ ["--rot" as string]: `${rot}deg` } as CSSProperties}>
        <div className="mq-track">
          {[0, 1, 2, 3].map(k => (
            <div className="mq-set" key={k}>
              {items.map(t => (
                <span key={t}>
                  {t}
                  <b>✦</b>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
