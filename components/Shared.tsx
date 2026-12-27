import Link from "next/link";
import { processSteps } from "@/data/content";

export function Arrow({ angle = -45 }: { angle?: number }) {
  return (
    <svg
      className="arrow"
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: `rotate(${angle}deg)` }}
    >
      <path d="M3 12h18m-8-8 8 8-8 8" />
    </svg>
  );
}

export function Star() {
  return (
    <svg className="star" width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      {[0, 30, 60, 90, 120, 150].map((a) => (
        <rect
          key={a}
          x="17.6"
          y="1"
          width="4.8"
          height="38"
          fill="currentColor"
          transform={`rotate(${a} 20 20)`}
        />
      ))}
    </svg>
  );
}

export function Brand() {
  return (
    <Link className="brand" href="/">
      <img src="/mug.svg" width="46" height="46" alt="" />
      CafeSites
    </Link>
  );
}

export function Intro({
  label,
  title,
  accent,
  children,
}: {
  label: string;
  title: string;
  accent: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="wrap intro">
      <p className="tag">
        <Star />
        {label}
      </p>
      <h1>
        {title} <em>{accent}</em>
      </h1>
      {children && <p className="lead">{children}</p>}
    </section>
  );
}

export function Rows({ items }: { items: string[][] }) {
  return (
    <ol className="rows">
      {items.map(([title, copy], i) => (
        <li className="reveal" key={title}>
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </li>
      ))}
    </ol>
  );
}

export function Process() {
  return (
    <section className="wrap block">
      <p className="tag">
        <Star />
        Our process
      </p>
      <h2>
        From first chat to <em>launch.</em>
      </h2>
      <Rows items={processSteps} />
    </section>
  );
}
