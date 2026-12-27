import { asset } from "@/lib/asset";
import { bahrainFortPrototype } from "./prototypes/bahrain-fort";
import type { Project } from "./types";

export const bahrainFort: Project = {
  slug: "bahrain-fort",
  title: "Bahrain Fort",
  tagline: "one place to plan a visit",
  tone: "red",
  kind: "website",
  card: {
    cover: {
      src: asset("/covers/bahrain-fort.webp"),
      width: 1760,
      height: 1056,
      alt: "The Bahrain Fort website on a laptop, with a small model of the fort standing on the keyboard",
    },
  },

  description: "A website that helps visitors find their way around the fort and understand what they are seeing.",
  facts: [
    { label: "Project type", value: "Third course project, General Assembly" },
    { label: "My role", value: "UX Researcher and Designer" },
    { label: "Team", value: "Team of five" },
    { label: "Timeline", value: "December 2026" },
    { label: "Tools", value: "Figma, Canva" },
  ],
  prototype: bahrainFortPrototype,

  process: [
    {
      title: "Discover",
      accent: "why do visitors leave without the story?",
      tone: "blue",
      role: "UX Researcher",
      text: "Bahrain Fort holds 4,000 years of history, but visitors struggle to find their way and to understand what they are looking at. Before designing anything, we went to find out why.",
      steps: [
        {
          title: "Plan the research",
          when: "3 December",
          goal: "Agree on what we need to know before we talk to anyone.",
          did: "Wrote a research plan and an interview guide. We chose to speak with tourists and locals, above all those who plan ahead and like history.",
          learned: "Two questions were enough to guide everything that came after.",
          visual: {
            kind: "questions",
            items: ["How do visitors find information about the fort?", "Do they know which way to go, and where to start and finish?"],
          },
        },
        {
          title: "Interview visitors",
          when: "5 December",
          goal: "Hear about the visit from people while they are in it.",
          did: "Went to the fort and interviewed 8 people: tourists, residents and people who only came to walk.",
          learned: "The fort does not explain itself. The information is inside the museum, and many people walk past it.",
          visual: {
            kind: "quotes",
            items: [
              ["There wasn’t as much for me to understand what I was looking at.", "Teacher living in Bahrain, first visit"],
              ["We didn’t know whether to go left or right.", "Tourist visiting a friend"],
              ["My information isn’t structured.", "Resident"],
            ],
          },
        },
        {
          title: "Compare competitors",
          when: "7 December",
          goal: "See what visitors can already use, and what is missing.",
          did: "Checked the same list of features on Visit Bahrain, the current fort app and the National Museum page.",
          learned: "No one place has it all. Only the app has a map of the fort, and none of them has ticket information.",
          visual: {
            kind: "matrix",
            label: "Features found on each competitor",
            columns: ["Visit Bahrain", "Fort app", "National Museum"],
            rows: [
              ["Story and history", true, true, false],
              ["Opening hours", true, false, true],
              ["Directions", true, false, false],
              ["Photos", true, false, false],
              ["Audio guide", false, true, false],
              ["Map of the fort", false, true, false],
              ["Ticket information", false, false, false],
            ],
          },
        },
        {
          title: "Test the current app",
          goal: "Find what goes wrong today, so we do not repeat it.",
          did: "Gave 5 classmates the same 5 tasks on the fort’s app, such as finding a place on the map and listening to it. They thought out loud and we took notes.",
          learned: "Our website needed a menu that explains itself, a simpler map, and audio that stops when you move on.",
          visual: {
            kind: "scores",
            figures: [
              ["15 of 25", "tasks completed"],
              ["2 of 5", "average rating"],
            ],
            outOf: 5,
            people: [
              [4, "had the app slow down or freeze"],
              [3, "did not understand the menu"],
              [2, "heard the old audio at the next stop"],
            ],
          },
        },
        {
          title: "Ask an expert",
          when: "13 December",
          goal: "Get the history right.",
          did: "Met an archaeology engineer at the fort and read the book about the site.",
          learned: "The facts behind the fort’s places and its seven layers, which the website now tells in a few lines each.",
        },
      ],
    },
  ],
  design: {
    accent: "the same visit on every screen",
    text: ["Visitors can plan on a computer at home and use the same site on a phone while they walk."],
    points: [
      ["Book", "Museum tickets or a fort guide."],
      ["Keep track", "Past and upcoming visits in My bookings."],
      ["Recover", "Error states designed for every form."],
    ],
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
