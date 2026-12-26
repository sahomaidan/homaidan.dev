"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** What rises into view as the page scrolls. Heroes have their own entrance. */
const REVEAL = [
  ".heading",
  ".lead",
  ".actions",
  ".row",
  ".stats > li",
  ".glance dl > div",
  ".quote figcaption",
  ".next-tagline",
  ".footer-invite > .button",
].join(",");

/** Movement tied to the scroll position. Runs forwards and backwards with it. */
function scrollScenes() {
  const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
  const wide = window.matchMedia("(min-width: 821px)").matches;

  // Home: the name opens as the page leaves it.
  all(".hero-name .letters").forEach((word, i) => {
    gsap.to(word, {
      xPercent: i ? 14 : -22,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: { trigger: ".hero-name", start: "top 76px", end: "bottom 76px", scrub: 0.6 },
    });
  });
  all(".marquee-row").forEach((row) => {
    gsap.fromTo(row, { xPercent: 0 }, { xPercent: -25, ease: "none", scrollTrigger: { trigger: row, scrub: 0.8 } });
  });

  // Home: each project slides over the one before, which steps back.
  const cards = all(".card");
  cards.forEach((card, i) => {
    const approach = { trigger: card, end: "top 100px", scrub: 0.4 };
    gsap.fromTo(card.querySelector(".card-cover"), { scale: 0.84, yPercent: 9 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: approach });
    gsap.fromTo(card.querySelector(".card-word"), { xPercent: 0 }, { xPercent: -14, ease: "none", scrollTrigger: { ...approach, end: "top -40%" } });
    if (wide && cards[i + 1]) {
      gsap.to(card, {
        scale: 0.93,
        ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 100px", scrub: true },
      });
    }
  });

  // Longer thoughts light up at reading pace.
  all(".lit").forEach((text) => {
    gsap.fromTo(
      text.querySelectorAll(".word"),
      { opacity: 0.22 },
      { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: text, start: "top 88%", end: "bottom 58%", scrub: 0.4 } },
    );
  });

  // Case studies: screens grow into place, numbers count, phones scroll.
  all(".stage, .browser, .prototype").forEach((picture) => {
    if (picture.parentElement!.closest(".stage")) return;
    gsap.fromTo(
      picture,
      { scale: 0.88, transformOrigin: "50% 0%" },
      { scale: 1, ease: "none", scrollTrigger: { trigger: picture, start: "top bottom", end: "top 35%", scrub: 0.5 } },
    );
  });
  all(".stat-figure").forEach((figure) => {
    const words = figure.textContent!.split(" ");
    const count = { value: 0 };
    gsap.to(count, {
      value: Number(words[0]),
      duration: 1.1,
      ease: "power2.out",
      scrollTrigger: { trigger: figure, start: "top 88%", once: true },
      onUpdate: () => {
        figure.textContent = [Math.round(count.value), ...words.slice(1)].join(" ");
      },
    });
  });
  all(".phone").forEach((phone) => {
    const roll = gsap.to(phone, {
      scrollTop: () => Math.min(phone.scrollHeight - phone.clientHeight, 1500),
      ease: "none",
      scrollTrigger: { trigger: phone, start: "top 45%", end: "bottom 15%", scrub: 0.6, invalidateOnRefresh: true },
    });
    // It is the visitor's phone from the first touch.
    const release = () => {
      roll.scrollTrigger?.kill();
      roll.kill();
    };
    ["wheel", "touchstart", "pointerdown", "keydown"].forEach((type) =>
      phone.addEventListener(type, release, { once: true, passive: true }),
    );
  });
  all(".next-title").forEach((title) => {
    gsap.from(title, { x: wide ? 260 : 80, ease: "none", scrollTrigger: { trigger: title, end: "top 62%", scrub: 0.6 } });
  });

  // About: skill cards arrive from their own side.
  all(".skill").forEach((card, i) => {
    gsap.from(card, {
      x: wide ? (i % 2 ? 140 : -140) : 0,
      y: wide ? 0 : 60,
      rotation: wide ? (i % 2 ? 2.5 : -2.5) : 0,
      ease: "none",
      scrollTrigger: { trigger: card, start: "top bottom", end: "top 66%", scrub: 0.5 },
    });
  });
}

/** Everything that moves with the scroll. The page is complete without it. */
export default function Motion() {
  const path = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only what is still below the fold is hidden, so nothing flashes.
    const waiting = [...document.querySelectorAll<HTMLElement>(REVEAL)].filter(
      (el) =>
        !el.closest(".hero, .case-top, .process") &&
        !el.matches(".lit") &&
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

    gsap.registerPlugin(ScrollTrigger);
    const scenes = gsap.context(scrollScenes);
    let live = true;
    document.fonts.ready.then(() => live && ScrollTrigger.refresh());

    // A project reached with the keyboard may be under the pile: bring it up.
    const pile = document.querySelector<HTMLElement>(".cards");
    const onFocus = (event: FocusEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>(".card");
      if (!card || !pile || !(event.target as HTMLElement).matches(":focus-visible")) return;
      const index = [...pile.children].indexOf(card);
      const top = pile.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + index * (card.offsetHeight + 24) - 100 });
    };
    pile?.addEventListener("focusin", onFocus);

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
      live = false;
      scenes.revert();
      pile?.removeEventListener("focusin", onFocus);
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
