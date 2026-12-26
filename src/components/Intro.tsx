"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedLogo from "./AnimatedLogo";

const HOLD_MS = 350;
const EXIT_MS = 1000;
const EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

/** The logo writes itself, then flies to its place in the header. */
export default function Intro() {
  const box = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const el = box.current;
    if (!el || root.dataset.intro !== "on") return;
    let left = false;
    const timers: number[] = [];

    const leave = () => {
      if (left) return;
      left = true;
      root.dataset.intro = "out";
      const logo = el.querySelector<HTMLElement>(".intro-logo")!;
      const from = logo.getBoundingClientRect();
      const to = document.querySelector(".site-logo svg")!.getBoundingClientRect();
      const timing = { duration: EXIT_MS, easing: EASE, fill: "forwards" } as const;
      logo.animate(
        { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})` },
        timing,
      );
      el.querySelector(".intro-page")!.animate({ transform: "translateY(-100%)" }, timing);
      el.querySelector(".intro-band")!.animate({ transform: "translateY(-100%)" }, { ...timing, delay: 110 });
      timers.push(window.setTimeout(() => setGone(true), EXIT_MS + 130));
      // The header logo has its own first run. By now it is over, so letting
      // go of it does not start it again.
      timers.push(window.setTimeout(() => delete root.dataset.intro, Math.max(EXIT_MS + 130, 5000 - performance.now())));
    };

    const last = el.querySelector(".logo-cl")!.getAnimations()[0];
    const wait = last ? last.finished : Promise.resolve();
    wait.then(() => timers.push(window.setTimeout(leave, HOLD_MS))).catch(() => {});

    // Nobody has to wait: a click or a key opens the site.
    window.addEventListener("pointerdown", leave);
    window.addEventListener("keydown", leave);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("pointerdown", leave);
      window.removeEventListener("keydown", leave);
      delete root.dataset.intro;
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={box} className="intro" aria-hidden="true">
      <div className="intro-band" />
      <div className="intro-page" />
      <div className="intro-logo">
        <AnimatedLogo />
      </div>
    </div>
  );
}
