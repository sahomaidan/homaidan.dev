"use client";

import { useEffect, useRef, useState } from "react";
import type { Skill } from "@/lib/content";
import skillArt from "./art/SkillArt";

/** Plays its drawing when it scrolls into view, and again on hover. */
export default function SkillCard({ skill }: { skill: Skill }) {
  const card = useRef<HTMLLIElement>(null);
  const [state, setState] = useState<"still" | "ready" | "play">("still");
  const [run, setRun] = useState(0);
  const Art = skillArt[skill.art];

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    if (el.getBoundingClientRect().top > window.innerHeight) setState("ready");
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("play");
        watcher.disconnect();
      },
      { threshold: 0.35 },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  return (
    <li
      ref={card}
      className={`skill tone-${skill.tone}`}
      data-state={state}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && state === "play") setRun(run + 1);
      }}
    >
      <svg key={run} className="skill-art" viewBox="0 0 240 150" fill="none" aria-hidden="true">
        <Art />
      </svg>
      <h3>{skill.title}</h3>
      <p>{skill.text}</p>
      <ul className="skill-list">
        {skill.items.map((item, i) => (
          <li key={item} style={{ "--i": i } as React.CSSProperties}>
            {item}
          </li>
        ))}
      </ul>
    </li>
  );
}
