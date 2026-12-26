"use client";

import { useEffect, useState } from "react";

/** Numbered links to the parts of a case study. Stays under the header. */
export default function SectionNav({ sections }: { sections: { id: string; title: string }[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const parts = sections.map(({ id }) => document.getElementById(id)!);
    const update = () => {
      const passed = parts.filter((part) => part.getBoundingClientRect().top < window.innerHeight * 0.4);
      setActive(passed.at(-1)?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);

  return (
    <nav className="section-nav" aria-label="Parts of this case study">
      <ol className="wrap">
        {sections.map(({ id, title }, i) => (
          <li key={id}>
            <a className="nav-link" href={`#${id}`} aria-current={active === id ? "true" : undefined}>
              <span>{String(i + 1).padStart(2, "0")}</span> {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
