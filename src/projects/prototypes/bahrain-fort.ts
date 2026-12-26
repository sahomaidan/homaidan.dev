import { asset } from "@/lib/asset";
import type { Box, Hotspot, Prototype } from "../types";

const picture = (name: string) => asset(`/prototypes/bahrain-fort/${name}.webp`);

const header: Hotspot[] = [
  { box: [76, 14, 234, 48], label: "Bahrain Fort, home", to: "home" },
  { box: [710, 14, 50, 46], label: "Visit", to: "plan" },
  { box: [770, 14, 92, 46], label: "Fort Story", to: "story" },
  { box: [872, 14, 82, 46], label: "Museum", to: "museum" },
  { box: [963, 14, 48, 46], label: "Map", to: "map" },
  { box: [1092, 14, 114, 46], label: "My bookings", to: "bookings" },
];
/** The white button in the strip above the footer */
const strip = (top: number): Hotspot => ({ box: [964, top, 236, 68], label: "Plan your visit", to: "plan" });

// Numbers on the plan: place, then the middle of each of its pins
const pins: [number, ...[number, number][]][] = [
  [1, [80, 147], [284, 262], [447, 158]],
  [2, [104, 54], [135, 291]],
  [3, [138, 114], [143, 191]],
  [4, [275, 206]],
  [5, [256, 14]],
  [6, [496, 46]],
  [7, [594, 69]],
  [8, [435, 44]],
  [9, [292, 159]],
  [10, [354, 128]],
  [11, [263, 117]],
  [12, [230, 121]],
  [13, [333, 90]],
  [14, [256, 69]],
];
const layers = [1, 2, 3, 4, 5, 6, 7];

export const bahrainFortPrototype: Prototype = {
  url: "https://www.figma.com/proto/1rhlelRSjHREvCEBxCrbRW/test?node-id=109-2153&starting-point-node-id=109%3A2153&page-id=104%3A2153&scaling=scale-down&content-scaling=fixed",
  width: 1280,
  screens: [
    {
      id: "home",
      name: "Home",
      src: picture("home"),
      height: 3992,
      links: [
        ...header,
        { box: [892, 832, 276, 52], label: "Plan your visit", to: "plan" },
        { box: [740, 1636, 460, 60], label: "Fort Story", to: "story" },
        { box: [72, 2646, 300, 60], label: "View details of the Tylos gallery", to: "museum" },
        strip(3513),
      ],
      notes: [
        {
          box: [860, 628, 340, 288],
          title: "One clear first step",
          text: "Visitors told us it is hard to find information before they come. The home page opens with one action: plan your visit.",
        },
      ],
    },
    {
      id: "plan",
      name: "Plan your visit",
      src: picture("plan"),
      height: 2060,
      links: [
        ...header,
        { box: [121, 1307, 195, 52], label: "Book a fort guide", to: "guide" },
        { box: [700, 1307, 216, 52], label: "Buy museum tickets", to: "tickets" },
      ],
      notes: [
        {
          box: [80, 828, 1120, 572],
          title: "Two places, one visit",
          text: "The fort is free and only the museum needs a ticket. Putting them side by side answers that before anyone starts to book.",
        },
      ],
    },
    {
      id: "map",
      name: "Map",
      src: picture("map"),
      height: 1635,
      part: { box: [80, 616, 1120, 402], src: pins.slice(1).map(([n]) => picture(`map-${n}`)) },
      links: [
        ...header,
        ...pins.flatMap(([n, ...spots]) =>
          spots.map(([x, y]): Hotspot => ({ box: [80 + x - 16, 616 + y - 16, 32, 32], label: `Place ${n}`, show: n - 1 })),
        ),
        strip(1158),
      ],
      notes: [
        {
          box: [80, 616, 680, 402],
          title: "A map to walk with",
          text: "Visitors did not know which way to go. A code at the entrance opens this map, and fourteen numbers show what is around them.",
        },
        {
          box: [792, 616, 408, 352],
          show: 5,
          title: "Read it or listen",
          text: "Each number opens a few lines about the place, with audio for people who would rather look up than read. Press another number to try it.",
        },
      ],
    },
    {
      id: "story",
      name: "Fort Story",
      src: picture("story"),
      height: 5081,
      part: { box: [0, 1788, 1280, 905], src: layers.map((n) => picture(`layer-${n}`)) },
      links: [
        ...header,
        { box: [851, 738, 318, 54], label: "Explore the map", to: "map" },
        ...layers.map((n): Hotspot => ({ box: [80, 1861 + (n - 1) * 68, 480, 68], label: `Layer ${n}`, show: n })),
        { box: [1030, 2452, 170, 47], label: "Start exploring", show: 1, when: 0 },
        ...layers.flatMap((n): Hotspot[] => [
          { box: [n === 7 ? 1035 : 884, 2452, 165, 47], label: "Previous layer", show: n - 1, when: n },
          ...(n < 7 ? [{ box: [1061, 2452, 139, 47] as Box, label: "Next layer", show: n + 1, when: n }] : []),
        ]),
        strip(4603),
      ],
      notes: [
        {
          box: [88, 1162, 1104, 468],
          title: "A story, not loose facts",
          text: "Visitors wanted one connected story. Four short cards tell it in order. In testing, one card looked like a button and was not, so all four now look the same.",
        },
        {
          box: [80, 1861, 1120, 762],
          show: 4,
          title: "Seven layers, one at a time",
          text: "In the first version people did not know they could press the layers. Now the chosen layer lights up in the photo, and Next and Previous buttons lead the way.",
        },
      ],
    },
    {
      id: "museum",
      name: "Museum",
      src: picture("museum"),
      height: 5126,
      links: [...header, { box: [993, 780, 176, 52], label: "Buy tickets", to: "tickets" }, strip(4648)],
      notes: [
        {
          box: [80, 2195, 1120, 460],
          title: "A reason to go inside",
          text: "People who only walk around the fort never reach the information in the museum. The finds are shown here first.",
        },
      ],
    },
    {
      id: "tickets",
      name: "Museum tickets",
      src: picture("tickets"),
      height: 1762,
      links: [...header, { box: [696, 936, 464, 52], label: "Confirm booking", to: "booked" }, strip(1284)],
      notes: [
        {
          box: [656, 616, 544, 412],
          title: "The total comes first",
          text: "The order summary sits beside the form, so the price is clear before the booking is confirmed. Press Confirm booking.",
        },
      ],
    },
    {
      id: "booked",
      name: "Ticket confirmation",
      src: picture("booked"),
      height: 2015,
      links: [
        ...header,
        { box: [377, 1170, 277, 64], label: "View my bookings", to: "bookings" },
        { box: [670, 1170, 232, 64], label: "Back to home", to: "home" },
        strip(1546),
      ],
      notes: [
        {
          box: [376, 864, 528, 282],
          title: "Everything to show at the door",
          text: "Reference, date, time and total on one card, with a clear way to find it again.",
        },
      ],
    },
    {
      id: "bookings",
      name: "My bookings",
      src: picture("bookings"),
      height: 1697,
      links: [...header, strip(1228)],
      notes: [
        {
          box: [1092, 14, 114, 48],
          title: "“Where is my ticket?”",
          text: "That is what we heard in the usability test. The first version had no place for it, so My bookings joined the menu.",
        },
        {
          box: [80, 616, 1120, 472],
          title: "Confirmed or requested",
          text: "A ticket is confirmed at once and a guide has to be arranged. The labels keep the two apart.",
        },
      ],
    },
    {
      id: "guide",
      name: "Book a fort guide",
      src: picture("guide"),
      height: 1962,
      links: [...header, { box: [696, 1136, 464, 52], label: "Book a guide", to: "requested" }, strip(1484)],
      notes: [
        {
          box: [80, 616, 544, 612],
          title: "A person, not a screen",
          text: "Some visitors want to put the phone away and hear the story from someone. They can ask for a guide and choose the language of the tour.",
        },
      ],
    },
    {
      id: "requested",
      name: "Guide request confirmation",
      src: picture("requested"),
      height: 2015,
      links: [
        ...header,
        { box: [377, 1170, 277, 64], label: "View my bookings", to: "bookings" },
        { box: [670, 1170, 232, 64], label: "Back to home", to: "home" },
        strip(1546),
      ],
      notes: [],
    },
  ],
};
