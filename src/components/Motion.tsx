"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** What rises into view as the page scrolls. Heroes have their own entrance. */
const REVEAL = [
  ".heading",
  ".lead",
  ".actions",
  ".card",
  ".skill",
  ".process",
  ".row",
  ".stats > li",
  ".picture",
  ".phone-stage",
  ".quote blockquote",
  ".quote figcaption",
  ".profile > div",
  ".next-title",
  ".next-tagline",
  ".footer-invite > .button",
].join(",");

/** Everything that moves with the scroll. The page is complete without it. */
export default function Motion() {
  const path = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only what is still below the fold is hidden, so nothing flashes.
    const waiting = [...document.querySelectorAll<HTMLElement>(REVEAL)].filter(
      (el) =>
        !el.closest(".hero, .case-top") &&
        !el.parentElement?.closest(REVEAL) &&
        el.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    waiting.forEach((el) => (el.dataset.reveal = "wait"));
    const timers: number[] = [];
    const watcher = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting || entry.boundingClientRect.top < 0)
          .forEach(({ target }, i) => {
            const el = target as HTMLElement;
            const delay = Math.min(i, 5) * 90;
            el.style.setProperty("--delay", `${delay}ms`);
            el.dataset.reveal = "in";
            watcher.unobserve(el);
            timers.push(window.setTimeout(() => delete el.dataset.reveal, 1300 + delay));
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    waiting.forEach((el) => watcher.observe(el));

    // The big background words slide sideways, each row its own way.
    const ghosts = [...document.querySelectorAll<HTMLElement>(".ghost")];
    let frame = 0;
    const draw = () => {
      frame = 0;
      const length = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("transform", `scaleX(${length > 0 ? Math.min(1, window.scrollY / length) : 0})`);
      ghosts.forEach((ghost) => {
        const box = ghost.parentElement!.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) return;
        const start = Math.min(window.innerHeight, box.top + window.scrollY);
        const passed = (start - box.top) / (start + box.height);
        ghost.style.setProperty("--slide", passed.toFixed(4));
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      watcher.disconnect();
      timers.forEach(clearTimeout);
      waiting.forEach((el) => delete el.dataset.reveal);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [path]);

  return <div ref={bar} className="scroll-bar" aria-hidden="true" />;
}
