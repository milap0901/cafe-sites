import { type CSSProperties, useId } from "react";
import { sundaes } from "@/data/stories";
import s from "./sundae.module.css";

function Scoop({ index }: { index: number }) {
  return (
    <span
      className={s.scoop}
      style={{ backgroundPosition: (index % 3) * 50 + "% " + Math.floor(index / 3) * 50 + "%" }}
    />
  );
}

function Glass() {
  const id = useId();
  return (
    <svg className={s.glass} viewBox="0 0 400 400" fill="none">
      <defs>
        <linearGradient id={id} x2="1" y2=".14">
          {["#be324c", "#ff8299", "#ffd6cb", "#ff95a2", "#fa758c", "#ce365f", "#932c52", "#ff7588"].map(
            (color, i) => (
              <stop key={i} offset={i / 7} stopColor={color} />
            ),
          )}
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`} stroke="#bb3963" strokeWidth="1.5">
        <ellipse cx="200" cy="375" rx="76" ry="13" />
        <path d="M185 313Q199 366 145 372Q200 383 255 372Q201 366 215 313Z" />
        <ellipse cx="200" cy="327" rx="31" ry="10" />
        <path d="M68 224Q81 327 200 327T332 224Z" />
        <path d="M62 221Q200 251 338 221Q347 226 340 237Q200 269 60 237Q53 226 62 221Z" />
      </g>
      <g stroke="white" strokeLinecap="round">
        <path d="M70 226Q190 253 322 228M144 373Q172 378 214 377" strokeWidth="4" opacity=".8" />
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={`M${92 + 18 * i} ${248 + 9 * Math.sin((i * Math.PI) / 12)} q${(6 - i) * 4} 44 ${(6 - i) * 11} 60`}
            strokeWidth="7"
            opacity=".27"
          />
        ))}
      </g>
    </svg>
  );
}

export function Sundae({ flavour = 0 }: { flavour?: number }) {
  return (
    <span className={s.sundae} aria-hidden="true">
      <span className={s.rim} />
      <span className={s.wafers}>
        <i />
        <i />
      </span>
      {sundaes[flavour].scoops.map((index, i) => (
        <span className={s.ball} data-ball={i} key={i}>
          <Scoop index={index} />
        </span>
      ))}
      <Glass />
      <span className={s.cherry}>
        <Scoop index={8} />
      </span>
      {Array.from({ length: 33 }, (_, i) => {
        const x = Math.cos(i * 2.4) * Math.sqrt(i) * 2.45;
        const y = Math.sin(i * 2.4) * Math.sqrt(i) * 1.8;
        return (
          <i
            key={i}
            className={s.sprinkle}
            style={
              {
                "--delay": (i % 7) * 0.022,
                "--start": (i % 2 ? -1 : 1) * (i % 9) * 3 + "cqw",
                left: (i % 3 === 0 ? 50 : i % 3 === 1 ? 32 : 68) + x + "%",
                top: (i % 3 === 0 ? 24 : 44) + y + "%",
                backgroundColor: ["#ff285d", "#fbd448", "#fffdee", "#2ab4ad", "#763253"][i % 5],
                "--rotation": i * 73 + "deg",
              } as CSSProperties
            }
          />
        );
      })}
    </span>
  );
}

export function Sky() {
  return (
    <span className={s.sky} aria-hidden="true">
      <span className={s.sun}>
        <i />
      </span>
      <span className={s.cloud} />
      <span className={s.cloud} />
      <span className={s.cloud} />
      <span className={s.cloud} />
      <span className={s.stars}>✦</span>
    </span>
  );
}
