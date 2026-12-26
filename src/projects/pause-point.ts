import { asset } from "@/lib/asset";
import { pausePointPrototype } from "./prototypes/pause-point";
import type { Project } from "./types";

export const pausePoint: Project = {
  slug: "pause-point",
  title: "Pause Point",
  tagline: "calm reminders, not blocking",
  tone: "cream",
  kind: "app",
  origin: "First project at General Assembly",
  card: {
    meta: "UX research and design, solo project, 2026",
    summary: "For Instagram Reels, based on interviews with 7 people who use it.",
    cover: {
      src: asset("/covers/pause-point.webp"),
      width: 1760,
      height: 1056,
      alt: "Two phones showing the Pause Point app, beside a large pause button",
    },
  },

  field: "Digital wellbeing",
  description:
    "An app that helps people notice how long they spend on Instagram Reels. Based on interviews with 7 Reels users, it sends calm reminders instead of blocking the app, so people remember why they opened it.",
  facts: [
    { label: "Role", value: "UX research and design" },
    { label: "Team", value: "Solo project" },
    { label: "When", value: "Nov 2026" },
    { label: "Tools", value: "Figma, FigJam" },
  ],
  screenshot: {
    src: asset("/projects/pause-point.webp"),
    width: 1690,
    height: 906,
    alt: "Four hand-drawn Pause Point screens: start, set your limit, notification and results for the week",
  },
  prototype: pausePointPrototype,
  glance: {
    need: "Notice the time spent on Reels, and remember why the app was opened.",
    approach: "7 interviews with people who use Reels.",
    result: "A low-fidelity prototype with eight screens.",
  },

  challenge: {
    accent: "a quick visit turns into a long session",
    text: [
      "Instagram Reels users need to notice how long they scroll and why they opened the app. A quick visit often turns into a long session, and they lose track of time and of what they came to do.",
    ],
  },
  research: {
    accent: "7 interviews with Reels users",
    text: [
      "Semi-structured interviews, 2 to 4 November 2026, about when, where and how long people watch, how it feels, and what happened when they tried to cut back.",
    ],
    stats: [
      ["6 of 7", "start because of boredom or free time"],
      ["5 of 7", "open Instagram for one task and drift into Reels"],
      ["4 of 7", "say it hurts focus, patience or sleep"],
      ["5 of 7", "tried to cut back but could not keep it up"],
    ],
    quote: {
      text: "I open Instagram to fill a free moment or do one thing, but I get pulled into Reels and lose track of time. I try to cut back, but it does not stick.",
      who: "Noor, 24, persona. She wants to fill free moments without losing time, and to remember why she opened the app.",
    },
  },
  design: {
    accent: "is this what you planned?",
    text: [
      "One participant quit a blocker app because the sudden block was frustrating. They wanted a reminder before the limit. So Pause Point tracks Reels minutes, sends a calm message, and shows a daily and weekly summary.",
      "The Figma prototype has eight screens: Start, Pick apps, Set your limit, Level, Notification, Results for today, Results for the week, and Settings.",
    ],
    points: [
      ["Light", "One notification at the daily limit."],
      ["Medium", "Every 15 minutes and at the limit."],
      ["Strong", "Every 10 minutes, on opening Reels, and at the limit."],
    ],
    phone: { src: asset("/projects/pause-phone.webp"), width: 640, height: 4173, alt: "Hand-drawn Pause Point screens" },
  },
  next: {
    accent: "test it, and measure",
    text: ["Next, I will test it with new users, and measure whether people notice their time and scroll less."],
  },
};
