"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/site";
import { Brand, Arrow } from "./Shared";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    function close(e: Event) {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        toggle.current?.focus();
      } else if ((e.target as Element).closest("header")) return;
      setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <header>
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <button
          ref={toggle}
          className="toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={path === n.href || path.startsWith(n.href + "/") ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link className="btn small" href="/contact">
          Get a quote <Arrow />
        </Link>
      </div>
    </header>
  );
}
