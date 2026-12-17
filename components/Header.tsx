"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/data/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]); // close the mobile menu after navigating

  // while the mobile menu is open, a tap outside the header or Escape closes it
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !(e.target as Element).closest("header.top")) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/">
          <svg className="mark" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
            <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 2v3M12 2v3" />
          </svg>
          <span>cafe <i>sites</i></span>
        </Link>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(o => !o)}>
          Menu
        </button>
        <nav id="menu" aria-label="Main" className={open ? "open" : undefined}>
          {NAV.map(n => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <Link className="btn sm" href="/contact" aria-current={path === "/contact" ? "page" : undefined}>
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
}
