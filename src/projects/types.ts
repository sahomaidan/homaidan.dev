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
  card: { meta: string; summary: string; cover: Image };

  /** Top of the case study */
  field: string;
  description: string;
  facts: { label: "Role" | "Team" | "When" | "Tools" | "Screens"; value: string }[];
  screenshot: Image;
  prototype?: string;
  /** Three lines for someone with ten seconds */
  glance: { need: string; approach: string; result: string };

  challenge: Part;
  research?: Part & { stats?: Point[]; quote?: { text: string; who: string } };
  design: Part & { phone?: Image; screens?: (Image & { title: string; accent: string; text: string })[] };
  testing?: Part & { image?: Image };
  next?: Part;
};

type Part = {
  /** The light line under the section title */
  accent: string;
  text: string[];
  points?: Point[];
};
