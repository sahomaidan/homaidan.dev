"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { designProcess as steps } from "@/lib/content";
import { ArrowRight } from "./icons";

// Two faceted gems joined at the tip, turned in 3D and drawn as flat SVG
// facets. Each half is one step, with a point to press where the step starts.
const SIDES = 8;
const HALF_WIDTH = 320;
const RADIUS = 150;
const CAMERA = 1100;
const MIDDLE = 165;
const VIEW = { left: -40, width: 1360, height: 350 };
const TURN_MS = 900;
/** Where the held section sits, just under the header */
const TOP = 96;
const LIGHT = [-0.36, -0.62, 0.7];

type Rgb = [number, number, number];
/** Facet colour in shade and in light, for each step */
const COLOURS: [Rgb, Rgb][] = [
  [[104, 137, 174], [196, 213, 232]],
  [[205, 197, 138], [252, 247, 214]],
  [[74, 5, 16], [160, 28, 48]],
  [[42, 6, 9], [112, 26, 32]],
];

/** One half of a gem: a facet for each side, hidden when it faces away. */
function facets(step: number, spin: number) {
  const side = step % 2 === 0 ? -1 : 1;
  const centre = step < 2 ? HALF_WIDTH : HALF_WIDTH * 3;
  const [dark, light] = COLOURS[step];
  const lean = RADIUS / Math.hypot(RADIUS, HALF_WIDTH);
  const up = Math.sqrt(1 - lean * lean);
  const ring = (i: number) => {
    const angle = spin + (i * 2 * Math.PI) / SIDES;
    const scale = CAMERA / (CAMERA - RADIUS * Math.sin(angle));
    return [centre, MIDDLE + RADIUS * Math.cos(angle) * scale];
  };

  return Array.from({ length: SIDES }, (_, i) => {
    const mid = spin + ((i + 0.5) * 2 * Math.PI) / SIDES;
    const lit = side * lean * LIGHT[0] + up * (Math.cos(mid) * LIGHT[1] + Math.sin(mid) * LIGHT[2]);
    const amount = Math.min(1, Math.max(0, 0.46 + lit * 0.54));
    const points = [[centre + side * HALF_WIDTH, MIDDLE], ring(i), ring(i + 1)];
    return {
      points: points.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" "),
      fill: `rgb(${dark.map((d, k) => Math.round(d + (light[k] - d) * amount)).join(",")})`,
      visible: ring(i)[1] > ring(i + 1)[1],
    };
  });
}

const spinAt = (step: number) => 0.26 + (step * 2 * Math.PI) / SIDES;
const pointAt = (step: number) => `${(((step * HALF_WIDTH - VIEW.left) / VIEW.width) * 100).toFixed(3)}%`;

export default function DesignProcess() {
  const [active, setActive] = useState(0);
  const halves = useRef<(SVGGElement | null)[]>([]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const spin = useRef(spinAt(0));

  const track = useRef<HTMLDivElement>(null);
  const journey = useRef<ScrollTrigger | null>(null);

  // On a screen with room for it, the section holds still and the scroll walks
  // through the steps.
  useEffect(() => {
    const box = track.current;
    const stage = box?.firstElementChild as HTMLElement | undefined;
    if (!box || !stage) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 1101px) and (prefers-reduced-motion: no-preference)", () => {
      box.dataset.held = "true";
      const room = window.innerHeight - TOP;
      if (stage.offsetHeight > room) {
        delete box.dataset.held;
        return;
      }
      box.style.height = `${stage.offsetHeight + window.innerHeight * 1.8}px`;
      journey.current = ScrollTrigger.create({
        trigger: box,
        start: `top ${TOP}px`,
        end: () => `+=${box.offsetHeight - stage.offsetHeight}`,
        onUpdate: ({ progress }) => setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length))),
      });
      return () => {
        journey.current?.kill();
        journey.current = null;
        delete box.dataset.held;
        box.style.height = "";
      };
    });
    return () => media.revert();
  }, []);

  const go = (step: number) => {
    const held = journey.current;
    if (!held) return setActive(step);
    window.scrollTo({ top: held.start + ((held.end - held.start) * (step + 0.5)) / steps.length, behavior: "smooth" });
  };

  // Rolls the gems round to the next facet each time the step changes.
  useEffect(() => {
    const from = spin.current;
    const to = spinAt(active);
    if (from === to) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let start = 0;
    const turn = (now: number) => {
      start ||= now;
      const t = still ? 1 : Math.min(1, (now - start) / TURN_MS);
      spin.current = from + (to - from) * (1 - Math.pow(1 - t, 3));
      halves.current.forEach((half, step) =>
        facets(step, spin.current).forEach((facet, i) => {
          const shape = half?.children[i];
          shape?.setAttribute("points", facet.points);
          shape?.setAttribute("fill", facet.fill);
          shape?.setAttribute("stroke", facet.fill);
          shape?.setAttribute("visibility", facet.visible ? "visible" : "hidden");
        }),
      );
      if (t < 1) frame = requestAnimationFrame(turn);
    };
    frame = requestAnimationFrame(turn);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = steps.length - 1;
    const target = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    go(target);
    tabs.current[target]?.focus();
  };

  const next = (active + 1) % steps.length;

  return (
    <div ref={track} className="process-track">
      <div className="process">
        <div className="process-stage">
          <svg viewBox={`${VIEW.left} 0 ${VIEW.width} ${VIEW.height}`} aria-hidden="true">
            <defs>
              <radialGradient id="process-shade">
                <stop offset="0" stopColor="#231815" stopOpacity="0.26" />
                <stop offset="1" stopColor="#231815" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="320" cy="336" rx="230" ry="13" fill="url(#process-shade)" />
            <ellipse cx="960" cy="336" rx="230" ry="13" fill="url(#process-shade)" />
            {steps.map((step, index) => (
              <g
                key={step.title}
                ref={(el) => {
                  halves.current[index] = el;
                }}
                className="process-gem"
                data-active={index === active}
                strokeWidth="0.8"
                strokeLinejoin="round"
              >
                {facets(index, spinAt(0)).map((facet, i) => (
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
          <div className="process-points" role="tablist" aria-label="Steps of my design process" onKeyDown={onKeyDown}>
            <span className="process-marker" style={{ left: pointAt(active) }} aria-hidden="true" />
            {steps.map((step, index) => (
              <button
                key={step.title}
                ref={(el) => {
                  tabs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`step-${index}`}
                aria-controls={`step-panel-${index}`}
                aria-selected={index === active}
                aria-label={step.title}
                tabIndex={index === active ? 0 : -1}
                className="process-point"
                style={{ left: pointAt(index) }}
                onClick={() => go(index)}
              >
                <span>{index + 1}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Every panel sits in the same place, so the page never jumps. */}
        <div className="process-panels">
          {steps.map((step, index) => (
            <div
              key={step.title}
              role="tabpanel"
              id={`step-panel-${index}`}
              aria-labelledby={`step-${index}`}
              className="process-panel"
              data-active={index === active}
            >
              <div>
                <h3>{step.title}</h3>
                <p className="process-question">{step.question}</p>
                <p className="lead">{step.text}</p>
              </div>
              <div className="process-lists">
                {[
                  { side: "For the user", items: step.user },
                  { side: "For the business", items: step.business },
                ].map(({ side, items }) => (
                  <div key={side}>
                    <h4>{side}</h4>
                    <ul>
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="button button-line process-next" onClick={() => go(next)}>
          {next === 0 ? "Start again" : `Next: ${steps[next].title}`}{" "}
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
