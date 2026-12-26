"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AnimatedLogo from "./AnimatedLogo";

const nav = [
  { label: "Projects", href: "/#projects", section: "/projects" },
  { label: "About", href: "/about/", section: "/about" },
  { label: "Contact", href: "/contact/", section: "/contact" },
];

export default function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // On wide screens Contact is a button. In the small-screen menu every item
  // is a plain link.
  const items = (contactClass: string) =>
    nav.map((n) => (
      <Link
        key={n.href}
        href={n.href}
        className={n.label === "Contact" ? contactClass : "nav-link"}
        aria-current={path.startsWith(n.section) ? "page" : undefined}
        onClick={() => setOpen(false)}
      >
        {n.label}
      </Link>
    ));

  return (
    <header className="site-header">
      <div className="wrap site-bar">
        <Link href="/" className="site-logo" aria-label="Homaidan.dev, home" onClick={() => setOpen(false)}>
          <AnimatedLogo />
        </Link>
        <nav className="site-nav" aria-label="Main">
          {items("button button-line button-small")}
        </nav>
        <button
          type="button"
          className="menu-button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 17h18"} />
          </svg>
        </button>
      </div>
      <nav id="menu" className="wrap site-menu" aria-label="Menu" hidden={!open}>
        {items("nav-link")}
      </nav>
    </header>
  );
}
