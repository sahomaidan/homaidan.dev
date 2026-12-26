import { asset } from "@/lib/asset";
import type { Project } from "./types";

// To add a project:
// 1. Copy this file, name it after the project, and fill it in.
// 2. Put the pictures in public/projects/ and the cover in public/covers/.
// 3. Add it to the TOP of the list in index.ts.
// Parts marked "optional" can be deleted. The page renumbers itself.
export const newProject: Project = {
  slug: "new-project",
  title: "Project name",
  tagline: "what it does, in a few words",
  tone: "blue", // blue, red or cream: use a different one from the project below it
  kind: "website", // website or app
  origin: "First project at General Assembly", // optional
  card: {
    meta: "Role, team, year",
    summary: "One sentence for the home page.",
    cover: { src: asset("/covers/new-project.webp"), width: 1760, height: 1056, alt: "What the cover shows" },
  },

  field: "Type of product",
  description: "Two sentences: what it is, who it is for and what it is based on.",
  facts: [
    { label: "Role", value: "" },
    { label: "Team", value: "" },
    { label: "When", value: "" },
    { label: "Tools", value: "" },
  ],
  screenshot: { src: asset("/projects/new-project.webp"), width: 1280, height: 960, alt: "What the screen shows" },
  // optional: copy a file in prototypes/ and list the screens, what can be pressed and what the tour explains
  // prototype: newProjectPrototype,
  glance: { need: "", approach: "", result: "" },

  challenge: { accent: "", text: [""] },
  // optional
  research: { accent: "", text: [""], stats: [["8 of 10", "what they said"]], quote: { text: "", who: "" } },
  design: {
    accent: "",
    text: [""],
    points: [["Feature", "What it does."]], // optional
    phone: { src: asset("/projects/new-project-phone.webp"), width: 640, height: 3900, alt: "" }, // optional
    screens: [], // optional: more screens, each with a title, an accent and a text
  },
  // optional
  testing: { accent: "", text: [""], points: [["Problem", "What was fixed."]] },
  // optional
  next: { accent: "", text: [""] },
};
