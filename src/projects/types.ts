// The template every project fills in. Each case study shows the same parts in
// the same order; a part that is left out is skipped and the numbers close up.

export type Tone = "blue" | "red" | "cream";
export type Image = { src: string; width: number; height: number; alt: string };
/** A short bold title and a line of text */
export type Point = [title: string, text: string];

export type Project = {
  /** The address: /projects/<slug>/ */
  slug: string;
  title: string;
  tagline: string;
  tone: Tone;
  /** A website is shown in a browser window, an app is not. */
  kind: "website" | "app";
  /** Where it was made, such as "Third project at General Assembly" */
  origin?: string;
  /** Card on the home page. `cover` has a see-through background. */
  card: {
    meta: string;
    /** Up to three, short enough to take in at a glance. They replace the summary. */
    numbers?: [number: string, label: string][];
    summary?: string;
    cover: Image;
  };

  /** Top of the case study */
  field: string;
  description: string;
  facts: { label: "Role" | "Team" | "When" | "Tools" | "Screens"; value: string }[];
  prototype?: Prototype;
  /** Three lines for someone with ten seconds */
  glance: { need: string; approach: string; result: string };

  challenge: Part;
  research?: Part & { stats?: Point[]; quote?: { text: string; who: string } };
  design: Part & { screens?: (Image & { title: string; accent: string; text: string })[] };
  testing?: Part & { image?: Image };
  next?: Part;
};

/** left, top, width, height in the pixels of the screen's own picture */
export type Box = [left: number, top: number, width: number, height: number];

/** A real, pressable prototype built from the Figma screens and links. */
export type Prototype = {
  /** The same prototype in Figma, open to anyone with the link */
  url: string;
  /** Width of every screen picture */
  width: number;
  /** The first screen is where it starts. */
  screens: Screen[];
};

export type Screen = {
  id: string;
  name: string;
  src: string;
  height: number;
  /** Areas that can be pressed */
  links: Hotspot[];
  /** What the guided tour points at on this screen, in order */
  notes: { box: Box; title: string; text: string; show?: number }[];
  /** A part of the screen that changes without leaving it. `src[0]` is state 1. */
  part?: { box: Box; src: string[] };
};

export type Hotspot = {
  box: Box;
  label: string;
  /** Opens another screen */
  to?: string;
  /** Puts the changing part in this state (0 is the screen as drawn) */
  show?: number;
  /** Only while the changing part is in this state */
  when?: number;
};

type Part = {
  /** The light line under the section title */
  accent: string;
  text: string[];
  points?: Point[];
};
