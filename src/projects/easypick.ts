import { asset } from "@/lib/asset";
import { easyPickPrototype } from "./prototypes/easypick";
import type { Project } from "./types";

export const easyPick: Project = {
  slug: "easypick",
  title: "EasyPick",
  tagline: "the full price, up front",
  tone: "blue",
  kind: "website",
  origin: "Second project at General Assembly",
  card: {
    meta: "UX research and design, team of three, 2026",
    summary: "Based on 10 user interviews and 10 competitor reviews, then refined after testing with 5 users.",
    cover: {
      src: asset("/covers/easypick.webp"),
      width: 1760,
      height: 1056,
      alt: "The EasyPick website on a laptop, beside a paper bag of groceries and a price tag",
    },
  },

  field: "Grocery e-commerce",
  description:
    "A responsive desktop and mobile prototype for an online grocery store in Bahrain. Based on 10 user interviews and 10 competitor reviews, it shows the full price with delivery up front, and was refined after usability testing with 5 users.",
  facts: [
    { label: "Role", value: "UX research and design" },
    { label: "Team", value: "Team of three" },
    { label: "When", value: "Nov 2026, about 2 weeks" },
    { label: "Tools", value: "Figma, Canva" },
  ],
  screenshot: {
    src: asset("/projects/easypick.webp"),
    width: 1280,
    height: 1080,
    alt: "EasyPick home page with offers that end this week and products in stock nearby",
  },
  prototype: easyPickPrototype,
  glance: {
    need: "See the full price, with delivery, before checkout.",
    approach: "10 user interviews and 10 competitor reviews.",
    result: "A responsive prototype, refined after testing with 5 users.",
  },

  challenge: {
    accent: "one easy place to find deals and see the real price",
    text: [
      "Budget-conscious shoppers in Bahrain need one place to find deals and see the full price, because offers end, fees show up late, and switching between stores wastes their time.",
      "Trend seekers need to find trending items that are in stock.",
    ],
  },
  research: {
    accent: "10 interviews and 10 competitors",
    text: [
      "Interviews with 5 budget shoppers and 5 trend seekers, plus a review of 10 grocery competitors in Bahrain, including Lulu and Al Jazira.",
    ],
    stats: [
      ["10 of 10", "shop on their phone"],
      ["9 of 10", "hit an ended offer or a sold-out product"],
      ["7 of 10", "want prices, offers and new products in one place"],
      ["6 of 10", "competitor sites make delivery fees hard to find"],
    ],
    quote: {
      text: "I found the cheapest option, then the delivery fee showed up at checkout and it wasn’t cheap anymore.",
      who: "Hasan Maki, 48, primary persona. An accountant and father of two who shops on a budget.",
    },
  },
  design: {
    accent: "a website that shows the full price",
    text: ["Designed for desktop and mobile, 11 screens each."],
    points: [
      ["For Hasan", "The full price including delivery, offer end times with stock left, and a budget tracker in the basket."],
      [
        "For Shahad",
        "Trending and new items, stock per branch, and a back-in-stock message. Shahad Naser, 24, is the secondary persona, a trend seeker.",
      ],
    ],
    phone: { src: asset("/projects/easypick-phone.webp"), width: 640, height: 3900, alt: "EasyPick mobile screens" },
  },
  testing: {
    accent: "5 people, one prototype",
    text: [
      "A moderated in-person test with the Figma prototype. Deals and trending items were easy to find. Version 2 fixes these problems:",
    ],
    points: [
      ["Basket", "The basket button did not work on every page, and prices in the basket did not match."],
      ["Home", "There were no arrows for horizontal scrolling, and the opening page moved too fast."],
    ],
    image: {
      src: asset("/projects/easypick-deals.webp"),
      width: 1280,
      height: 960,
      alt: "EasyPick deals page listing products with their old and new prices",
    },
  },
};
