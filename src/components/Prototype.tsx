"use client";

import { useEffect, useRef, useState } from "react";
import type { Box, Image as Picture, Prototype as Data } from "@/projects/types";
import { ArrowOut } from "./icons";

type Props = { prototype: Data; title: string; kind: "website" | "app"; cover: Picture };

/** Shows the cover until it is asked to play, so the screens load only when wanted. */
export default function Prototype(props: Props) {
  const [playing, setPlaying] = useState(false);
  if (playing) return <Player {...props} />;
  return (
    <div className="prototype tone-java">
      <button type="button" className="prototype-play" onClick={() => setPlaying(true)}>
        <img {...props.cover} alt="" loading="lazy" />
        <span className="button button-cream">
          <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
            <path d="M0 0l14 8-14 8z" />
          </svg>
          Play the prototype
        </span>
      </button>
    </div>
  );
}

function Player({ prototype, title, kind }: Props) {
  const { screens, width, url } = prototype;
  const tour = screens.flatMap((screen) => screen.notes.map((note) => ({ ...note, screen: screen.id })));

  // `step` is the tour stop on show, or null on a screen or state the tour does not describe.
  const [view, setView] = useState<{ screen: string; state: number; step: number | null }>({
    screen: screens[0].id,
    state: tour[0]?.show ?? 0,
    step: 0,
  });
  const [last, setLast] = useState(0);
  const [missed, setMissed] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const screen = screens.find(({ id }) => id === view.screen)!;
  const note = view.step === null ? null : tour[view.step];

  const place = ([left, top, w, h]: Box) => ({
    left: `${(left / width) * 100}%`,
    top: `${(top / screen.height) * 100}%`,
    width: `${(w / width) * 100}%`,
    height: `${(h / screen.height) * 100}%`,
  });

  function goToStep(step: number) {
    const next = tour[step];
    setView({ screen: next.screen, state: next.show ?? 0, step });
    setLast(step);
  }

  function goToScreen(id: string) {
    const step = tour.findIndex((stop) => stop.screen === id);
    if (step >= 0) goToStep(step);
    else setView({ screen: id, state: 0, step: null });
  }

  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
  }, []);

  // Bring the highlighted part into view, inside the frame only.
  const shown = useRef("");
  useEffect(() => {
    const frame = viewport.current;
    if (!frame) return;
    const moved = shown.current !== view.screen;
    shown.current = view.screen;
    if (view.step === null && !moved) return;
    const scale = (frame.firstElementChild as HTMLElement).offsetWidth / width;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (view.step === null) {
      frame.scrollTo({ top: 0, left: 0 });
      return;
    }
    const [left, top, w, h] = tour[view.step].box;
    const centre = (start: number, size: number, room: number) =>
      size * scale > room - 48 ? start * scale - 24 : (start + size / 2) * scale - room / 2;
    frame.scrollTo({
      top: centre(top, h, frame.clientHeight),
      left: centre(left, w, frame.clientWidth),
      behavior: calm ? "auto" : "smooth",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view.step, view.screen]);

  // The screens that can be opened from here are fetched ahead.
  useEffect(() => {
    const ids = new Set(screen.links.map(({ to }) => to));
    screens.filter(({ id }) => ids.has(id)).forEach(({ src }) => (new Image().src = src));
    screen.part?.src.forEach((src) => (new Image().src = src));
  }, [screen, screens]);

  const links = screen.links.filter(({ when }) => when === undefined || when === view.state);

  return (
    <div className={`prototype player player-${kind} tone-java`}>
      <div className="player-device">
        {kind === "website" && (
          <p className="browser-bar" aria-hidden="true">
            <span />
            <span />
            <span />
            <b>
              {title} / {screen.name}
            </b>
          </p>
        )}
        <div className="player-view" ref={viewport} tabIndex={0} role="region" aria-label={`${title}, ${screen.name} screen`}>
          <div
            className="player-screen"
            key={screen.id}
            data-missed={missed || undefined}
            style={{ aspectRatio: `${width} / ${screen.height}` }}
            onClick={(event) => {
              // A press on nothing shows what can be pressed.
              if (!(event.target as Element).closest("button")) setMissed((n) => n + 1);
            }}
          >
            <img src={screen.src} width={width} height={screen.height} alt={`${title}, ${screen.name}`} />
            {screen.part && view.state > 0 && (
              <img key={view.state} className="player-part" src={screen.part.src[view.state - 1]} style={place(screen.part.box)} alt="" />
            )}
            {note && (
              <span className="player-mark" key={view.step} style={place(note.box)} aria-hidden="true">
                <i />
                <b>{view.step! + 1}</b>
              </span>
            )}
            {links.map(({ box, label, to, show }, i) => (
              <button
                key={`${i}-${missed}`}
                type="button"
                className="player-link"
                data-shown={missed > 0 || undefined}
                style={place(box)}
                aria-label={label}
                onClick={() => (to ? goToScreen(to) : setView({ ...view, state: show ?? 0, step: null }))}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="player-panel" ref={panel} tabIndex={-1}>
        <p className="player-count">
          <span>
            {String((view.step ?? last) + 1).padStart(2, "0")} / {String(tour.length).padStart(2, "0")}
          </span>
          {screen.name}
        </p>
        <div className="player-note" key={note ? view.step : "free"} aria-live="polite">
          <h3>{note ? note.title : "You are exploring"}</h3>
          <p>{note ? note.text : "Keep pressing, or go on with the tour from where you left it."}</p>
        </div>
        <div className="player-bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${((view.step ?? last) + 1) / tour.length})` }} />
        </div>
        <div className="player-buttons">
          <button type="button" className="button player-back" disabled={last === 0 && view.step === 0} onClick={() => goToStep(view.step === null ? last : last - 1)}>
            Back
          </button>
          <button type="button" className="button button-cream" onClick={() => goToStep((last + 1) % tour.length)}>
            {last === tour.length - 1 ? "Start again" : "Next"}
          </button>
        </div>
        <p className="player-hint">Press the screen itself too. The buttons and links work.</p>
        <a className="text-link" href={url} target="_blank" rel="noopener">
          Open in Figma
          <ArrowOut />
        </a>
      </div>
    </div>
  );
}
