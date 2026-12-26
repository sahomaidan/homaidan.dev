"use client";

import { useEffect, useRef, useState } from "react";
import { designProcess } from "@/lib/content";

// Two faceted gems, turned in 3D and drawn as flat SVG facets. Each half of a
// gem is one step: it opens out to explore, then closes in on a decision.
const SIDES = 8;
const HALF_WIDTH = 304;
const RADIUS = 148;
const CAMERA = 1100;
const STEP_SECONDS = 3.4;
const LIGHT = [-0.36, -0.62, 0.7];

type Rgb = [number, number, number];
/** Facet colour in shade and in light, for each of the four steps */
const COLOURS: [Rgb, Rgb][] = [
  [[104, 137, 174], [196, 213, 232]],
  [[205, 197, 138], [252, 247, 214]],
  [[74, 5, 16], [160, 28, 48]],
  [[42, 6, 9], [112, 26, 32]],
];

/** One half of a gem: a facet for each side, hidden when it faces away. */
function facets(step: number, spin: number, sway: number, open: number, glow: number) {
  const side = step % 2 === 0 ? -1 : 1;
  const [cos, sin] = [Math.cos(sway), Math.sin(sway)];
  const turn = (x: number, y: number, z: number) => [x * cos + z * sin, y, z * cos - x * sin];
  const ring = (i: number) => {
    const angle = spin + (i * 2 * Math.PI) / SIDES;
    return turn(0, RADIUS * open * Math.cos(angle), RADIUS * open * Math.sin(angle));
  };
  const tip = turn(side * HALF_WIDTH, 0, 0);
  const [dark, light] = COLOURS[step];

  return Array.from({ length: SIDES }, (_, i) => {
    const corners = [tip, ring(i), ring(i + 1)];
    const flat = corners.map(([x, y, z]) => {
      const scale = CAMERA / (CAMERA - z);
      return [320 + x * scale, 165 + y * scale];
    });
    const [a, b, c] = flat;
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);

    const mid = spin + ((i + 0.5) * 2 * Math.PI) / SIDES;
    const lean = RADIUS / Math.hypot(RADIUS, HALF_WIDTH);
    const up = Math.sqrt(1 - lean * lean);
    const normal = turn(side * lean, up * Math.cos(mid), up * Math.sin(mid));
    const lit = normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2];
    const amount = Math.min(1, Math.max(0, 0.42 + lit * 0.5 + glow * 0.16));

    return {
      points: flat.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" "),
      fill: `rgb(${dark.map((d, k) => Math.round(d + (light[k] - d) * amount)).join(",")})`,
      visible: area * side > 0,
    };
  });
}

const REST = { spin: 0.3, sway: 0.16 };
const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

export default function DesignProcess() {
  const root = useRef<HTMLDivElement>(null);
  const [canMove, setCanMove] = useState(false);
  const [paused, setPaused] = useState(false);
  const clock = useRef(0);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanMove(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const box = root.current;
    if (!box || !canMove) return;
    const halves = [...box.querySelectorAll<SVGGElement>("[data-half]")];
    const shadows = [...box.querySelectorAll<SVGElement>("[data-shadow]")];
    const steps = [...box.querySelectorAll<HTMLElement>("[data-step]")];

    const draw = () => {
      const time = clock.current;
      const total = (time / STEP_SECONDS) % 4;
      const active = Math.floor(total);
      const within = total - active;

      halves.forEach((half, step) => {
        const gem = step < 2 ? 0 : 1;
        const open = 0.04 + 0.96 * easeOut((time - gem * 0.45) / 1.4);
        const glow = step === active ? Math.sin(Math.PI * within) : 0;
        const sway = REST.sway * Math.cos(time * 0.55 + gem * 1.3);
        facets(step, REST.spin + time * 0.42 + gem * 0.5, sway, open, glow).forEach((facet, i) => {
          const shape = half.children[i];
          shape.setAttribute("points", facet.points);
          shape.setAttribute("fill", facet.fill);
          shape.setAttribute("stroke", facet.fill);
          shape.setAttribute("visibility", facet.visible ? "visible" : "hidden");
        });
        if (step % 2 === 0) shadows[gem].style.opacity = String(open);
      });
      steps.forEach((el, step) => {
        el.style.setProperty("--progress", String(step < active ? 1 : step === active ? within : 0));
      });
    };

    draw();
    if (paused) return;

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      if (last) clock.current += Math.min(0.05, (now - last) / 1000);
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    // Runs only while the section is on screen.
    const watcher = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        last = 0;
        if (entry.isIntersecting) frame = requestAnimationFrame(tick);
      },
      { threshold: 0.15 },
    );
    watcher.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
    };
  }, [canMove, paused]);

  return (
    <div ref={root} className="process">
      {designProcess.map((half, gem) => (
        <div key={half.focus} className="process-half">
          <svg viewBox="0 0 640 372" aria-hidden="true">
            <defs>
              <radialGradient id={`shade-${gem}`}>
                <stop offset="0" stopColor="#231815" stopOpacity="0.26" />
                <stop offset="1" stopColor="#231815" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse data-shadow cx="320" cy="348" rx="230" ry="20" fill={`url(#shade-${gem})`} />
            {[gem * 2, gem * 2 + 1].map((step) => (
              <g key={step} data-half strokeWidth="0.8" strokeLinejoin="round">
                {facets(step, REST.spin + gem * 0.5, REST.sway, 1, 0).map((facet, i) => (
                  <polygon
                    key={i}
                    points={facet.points}
                    fill={facet.fill}
                    stroke={facet.fill}
                    visibility={facet.visible ? "visible" : "hidden"}
                  />
                ))}
              </g>
            ))}
          </svg>
          <p className="process-focus">{half.focus}</p>
          <ol className="process-steps" start={gem * 2 + 1}>
            {half.steps.map((step) => (
              <li key={step.title} data-step>
                <h3>{step.title}</h3>
                <p className="process-question">{step.question}</p>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}
      {canMove && (
        <button type="button" className="process-toggle" onClick={() => setPaused(!paused)}>
          {paused ? "Play animation" : "Pause animation"}
        </button>
      )}
    </div>
  );
}
