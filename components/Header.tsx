"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/data/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]); // close the mobile menu after navigating

  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/">
          cafe<i>sites</i>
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
