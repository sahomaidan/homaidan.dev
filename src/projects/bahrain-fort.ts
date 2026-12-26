import { asset } from "@/lib/asset";
import type { Project } from "./types";

export const bahrainFort: Project = {
  slug: "bahrain-fort",
  title: "Bahrain Fort",
  tagline: "one place to plan a visit",
  tone: "red",
  kind: "website",
  origin: "Third project at General Assembly",
  card: {
    meta: "Website for desktop and mobile, team project",
    summary: "The fort’s story, a map of fourteen numbered places, and museum tickets.",
    cover: {
      src: asset("/covers/bahrain-fort.webp"),
      width: 1760,
      height: 1056,
      alt: "The Bahrain Fort website on a laptop, with a small model of the fort standing on the keyboard",
    },
  },

  field: "Cultural tourism",
  description:
    "A visitor website for Bahrain Fort that tells the fort’s story, with a map of its numbered stops and a simple way to book tickets. Based on interviews with visitors at the fort.",
  facts: [
    { label: "Team", value: "Team project" },
    { label: "Tools", value: "Figma" },
    { label: "Screens", value: "Desktop and mobile" },
  ],
  screenshot: {
    src: asset("/projects/bahrain-fort.webp"),
    width: 1280,
    height: 1010,
    alt: "Bahrain Fort home page with the fort at dusk",
  },
  glance: {
    need: "Plan a visit to the fort in one place.",
    approach: "Interviews with visitors at the fort.",
    result: "A website for desktop and mobile, with a map and museum tickets.",
  },

  challenge: {
    accent: "one place, one clear action",
    text: [
      "A visit has several parts: the fort’s story, the museum, the map and the tickets. The website brings them together.",
      "The home page opens with the fort at dusk and one clear action: plan your visit. From there, visitors can read the story, look through the museum, open the map or book.",
    ],
  },
  research: {
    accent: "at the fort, with visitors",
    text: ["The design is based on interviews with people visiting the fort."],
  },
  design: {
    accent: "the same visit on every screen",
    text: ["Visitors can plan on a computer at home and use the same site on a phone while they walk."],
    points: [
      ["Book", "Museum tickets or a fort guide."],
      ["Keep track", "Past and upcoming visits in My bookings."],
      ["Recover", "Error states designed for every form."],
    ],
    phone: { src: asset("/projects/fort-phone.webp"), width: 640, height: 3899, alt: "Bahrain Fort mobile screens" },
    screens: [
      {
        title: "The map",
        accent: "a map you can walk with",
        text: "Fourteen numbered places on a plan of the fort. Choosing a number shows what that place is, with audio to listen to on the spot.",
        src: asset("/projects/fort-map.webp"),
        width: 1280,
        height: 1090,
        alt: "Plan of the fort with numbered places to visit",
      },
      {
        title: "The museum",
        accent: "artefacts up close",
        text: "Finds from the site have their own pages, including a limestone anchor, a cylinder-seal, a Dilmun stamp-seal and a hoard of silver coins.",
        src: asset("/projects/fort-museum.webp"),
        width: 1280,
        height: 660,
        alt: "Museum page with artefacts found at the site",
      },
      {
        title: "The tickets",
        accent: "clear about what needs a ticket",
        text: "The fort is free to enter and only the museum needs a ticket, so the booking page says so. Visitors pick a date, a time and the number of people, and see the total before they confirm.",
        src: asset("/projects/fort-tickets.webp"),
        width: 1280,
        height: 1060,
        alt: "Museum ticket booking page",
      },
    ],
  },
};
