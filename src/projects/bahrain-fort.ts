import { asset } from "@/lib/asset";
import { bahrainFortPrototype } from "./prototypes/bahrain-fort";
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
    "A website that tells the story of Bahrain Fort, shows visitors where to go and what they are looking at, and lets them book. It opens from a code at the fort, with no app to download. Based on interviews with 8 visitors at the site.",
  facts: [
    { label: "Team", value: "Team of five" },
    { label: "When", value: "Dec 2026, about 2 weeks" },
    { label: "Tools", value: "Figma, Canva" },
    { label: "Screens", value: "Desktop and mobile" },
  ],
  screenshot: {
    src: asset("/projects/bahrain-fort.webp"),
    width: 1280,
    height: 1010,
    alt: "Bahrain Fort home page with the fort at dusk",
  },
  prototype: bahrainFortPrototype,
  glance: {
    need: "Know where to go in the fort, and what you are looking at.",
    approach: "8 interviews at the fort, an expert consultation and a review of similar websites.",
    result: "A responsive website with a map, the fort’s story and bookings, improved after testing with 5 people.",
  },

  challenge: {
    accent: "4,000 years of history, and nothing to explain it",
    text: [
      "Visitors come to explore the fort and learn its history, but directions and information are not easy to find. They do not know which way to walk or what they are seeing, and they leave without the story.",
      "The website had to work on the spot, without an app to download, and give people a reason to visit.",
    ],
  },
  research: {
    accent: "8 interviews at the fort",
    text: [
      "Visitors were interviewed at the fort in December 2026: tourists, residents and people who only came to walk. The team also consulted an archaeology engineer and compared the current app, Visit Bahrain and the national museum.",
      "Many visitors walk around the fort without going into the museum, which is where the information is.",
    ],
    stats: [
      ["5 of 8", "say there is not enough clear information outside the museum"],
      ["6 of 8", "come for the walk, the view or time with friends"],
      ["4 of 8", "find codes to scan around the site useful"],
      ["3 of 8", "want a guide or a map"],
    ],
    quote: {
      text: "There wasn’t as much for me to understand what I was looking at.",
      who: "A teacher who lives in Bahrain, on her first visit to the fort.",
    },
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
  testing: {
    accent: "5 people, and three things to fix",
    text: ["Five people tried the first version. It showed where the design was not clear enough, and version 2 answers each point."],
    points: [
      ["The layers", "People did not know they could press them. The chosen layer now lights up, with Next and Previous buttons."],
      ["The story cards", "One card looked like a button and was not. All four now look the same."],
      ["“Where is my ticket?”", "There was no place to find a booking again. My bookings was added to the menu."],
    ],
  },
  next: {
    accent: "for people who leave the phone in the pocket",
    text: [
      "Add a projector at the fort that shows its story, for visitors who would rather not use a phone.",
      "Improve the existing app too, with a better map and directions.",
    ],
  },
};
