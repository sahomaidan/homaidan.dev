"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AnimatedLogo from "./AnimatedLogo";
import PageLink from "./PageLink";

const nav = [
  { label: "Projects", href: "/projects/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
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

  const items = nav.map((n) => (
    <PageLink
      key={n.href}
      href={n.href}
      className="nav-link"
      aria-current={path.startsWith(n.href) ? "page" : undefined}
      onClick={() => setOpen(false)}
    >
      {n.label}
    </PageLink>
  ));

  return (
    <header className="site-header">
      <div className="wrap site-bar">
        <PageLink href="/" className="site-logo" aria-label="Homaidan.dev, home" onClick={() => setOpen(false)}>
          <AnimatedLogo />
        </PageLink>
        <nav className="site-nav" aria-label="Main">
          {items}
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
        {items}
      </nav>
    </header>
  );
}
