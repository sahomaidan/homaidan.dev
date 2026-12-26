import { asset } from "@/lib/asset";
import type { Prototype, Screen } from "../types";

const screen = (id: string, name: string, links: Screen["links"], notes: Screen["notes"]): Screen => ({
  id,
  name,
  src: asset(`/prototypes/pause-point/${id}.webp`),
  height: 874,
  links,
  notes,
});

export const pausePointPrototype: Prototype = {
  url: "https://www.figma.com/proto/yLX7VGGXTEgQWi6OFZcJWM/Untitled?node-id=10-380",
  width: 402,
  screens: [
    screen("start", "Start", [{ box: [32, 741, 317, 93], label: "Get started", to: "pick" }], [
      { box: [10, 742, 380, 98], title: "Start on paper", text: "The first version is drawn by hand, so ideas can change before any time goes into colours. Press Get started." },
    ]),
    screen("pick", "Pick apps", [{ box: [10, 765, 320, 98], label: "Next", to: "limit" }], [
      { box: [12, 225, 340, 112], title: "The app that pulls", text: "People choose what to keep an eye on. Reels is first, because 5 of the 7 people interviewed open Instagram for one task and drift into it." },
    ]),
    screen("limit", "Set your limit", [{ box: [44, 706, 312, 96], label: "Next", to: "level" }], [
      { box: [28, 212, 312, 178], title: "You set the limit", text: "The limit comes from the person, not from the app, and it is easy to raise or lower." },
    ]),
    screen("level", "Level", [{ box: [12, 780, 380, 88], label: "Start", to: "notice" }], [
      { box: [18, 280, 336, 390], title: "How firm to be", text: "Light sends one message at the limit. Medium also sends one every 15 minutes, and Strong every 10 minutes." },
    ]),
    screen("notice", "Notification", [{ box: [37, 36, 349, 129], label: "Open the message from Pause Point", to: "today" }], [
      { box: [52, 44, 306, 116], title: "A message, not a block", text: "One participant quit a blocker app because the sudden block was frustrating. This only reminds, and the choice stays with the person." },
    ]),
    screen("today", "Results for today", [{ box: [0, 0, 402, 874], label: "See the week", to: "week" }], [
      { box: [8, 194, 276, 306], title: "12 of 30 minutes", text: "One number against the limit. It takes a second to read. Press the screen to see the week." },
    ]),
    screen("week", "Results for the week", [{ box: [260, 776, 142, 90], label: "Settings", to: "settings" }], [
      { box: [40, 324, 340, 222], title: "See the pattern", text: "5 of the 7 had tried to cut back and could not keep it up. A week at a glance shows whether it is working." },
    ]),
    screen("settings", "Settings", [], [
      { box: [10, 146, 384, 408], title: "Change your mind", text: "Limit, level and apps are all in one place, so the setup can change with the week." },
    ]),
  ],
};
