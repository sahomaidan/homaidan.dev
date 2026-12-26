import { asset } from "@/lib/asset";
import type { Hotspot, Prototype } from "../types";

const picture = (name: string) => asset(`/prototypes/easypick/${name}.webp`);

const header = (basket: "empty" | "basket" = "empty"): Hotspot[] => [
  { box: [76, 16, 150, 44], label: "EasyPick, home", to: "home" },
  { box: [240, 18, 54, 42], label: "Home", to: "home" },
  { box: [304, 18, 54, 42], label: "Deals", to: "deals" },
  { box: [366, 18, 116, 42], label: "Trending and new", to: "trending" },
  { box: [998, 16, 206, 44], label: "Basket", to: basket },
];

export const easyPickPrototype: Prototype = {
  url: "https://www.figma.com/proto/N2YjuzcQSRAMlHt0yfGb9c/easypick?node-id=729-4872&page-id=711%3A5104&starting-point-node-id=729%3A4872&scaling=scale-down",
  width: 1280,
  screens: [
    {
      id: "home",
      name: "Home",
      src: picture("home"),
      height: 2279,
      links: [
        ...header(),
        { box: [80, 211, 548, 284], label: "Shop deals", to: "deals" },
        { box: [652, 211, 548, 284], label: "See what is new and trending", to: "trending" },
      ],
      notes: [
        {
          box: [80, 211, 1120, 284],
          title: "One door for each shopper",
          text: "Research showed two groups: people on a budget and people after what is trending. Each gets a way in at the top of the home page.",
        },
        {
          box: [1190, 804, 50, 50],
          title: "An arrow after testing",
          text: "The test showed that nothing told people this row moves sideways. Version 2 adds an arrow.",
        },
      ],
    },
    {
      id: "deals",
      name: "Deals and offers",
      src: picture("deals"),
      height: 2037,
      links: [...header(), { box: [391, 211, 112, 32], label: "Trending now", to: "trending" }],
      notes: [
        {
          box: [56, 108, 672, 88],
          title: "No ended deals",
          text: "9 of the 10 people interviewed had found an ended offer or a sold-out product. So each offer says when it ends and how many are left.",
        },
      ],
    },
    {
      id: "trending",
      name: "Trending and new",
      src: picture("trending"),
      height: 1514,
      links: [...header(), { box: [1030, 1091, 170, 368], label: "The EasyPick protein shake", to: "product" }],
      notes: [
        {
          box: [60, 260, 232, 40],
          title: "Trending, and really there",
          text: "Trend seekers need items that are in stock, so this list follows one branch at a time.",
        },
        {
          box: [1030, 1091, 170, 368],
          title: "Try this one",
          text: "The orange card opens the product. Press it to go through a whole order, from the shelf to the delivery.",
        },
      ],
    },
    {
      id: "product",
      name: "Product",
      src: picture("product"),
      height: 1314,
      links: [...header(), { box: [856, 587, 344, 40], label: "Add to basket", to: "basket" }],
      notes: [
        {
          box: [752, 357, 448, 207],
          title: "Stock at every branch",
          text: "In stock, low or out, branch by branch. If it is out, a message can say when it is back.",
        },
        {
          box: [752, 580, 448, 96],
          title: "The delivery fee, early",
          text: "The fee is written under the button, before anything is in the basket. Press Add to basket.",
        },
      ],
    },
    {
      id: "basket",
      name: "Basket",
      src: picture("basket"),
      height: 825,
      links: [...header("basket"), { box: [752, 673, 448, 40], label: "Continue to checkout", to: "signin" }],
      notes: [
        {
          box: [752, 211, 448, 216],
          title: "This is the final price",
          text: "Products and delivery in one total, with a line that says no fees are added later. Fees that show up late were one of the main problems in the research.",
        },
        {
          box: [752, 447, 448, 169],
          title: "A budget that keeps count",
          text: "For Hasan, who shops on a budget: how much of the month is left after this order.",
        },
      ],
    },
    {
      id: "signin",
      name: "Sign in or guest",
      src: picture("signin"),
      height: 801,
      links: [...header("basket"), { box: [360, 484, 560, 40], label: "Continue", to: "delivery" }],
      notes: [
        {
          box: [336, 164, 460, 44],
          title: "No price changes here",
          text: "Sign in, make an account or go on as a guest. The total stays the same, and the page says so.",
        },
      ],
    },
    {
      id: "delivery",
      name: "Delivery and slot",
      src: picture("delivery"),
      height: 846,
      links: [...header("basket"), { box: [752, 461, 448, 40], label: "Continue to payment", to: "payment" }],
      notes: [
        {
          box: [80, 414, 640, 322],
          title: "Each slot shows its fee",
          text: "The time and its cost are on the same line, and collecting from the branch is free.",
        },
      ],
    },
    {
      id: "payment",
      name: "Payment and review",
      src: picture("payment"),
      height: 797,
      links: [...header("basket"), { box: [752, 453, 448, 40], label: "Place order", to: "confirmed" }],
      notes: [
        {
          box: [752, 184, 448, 310],
          title: "The same total, again",
          text: "It matches the basket, and the button repeats the amount. Nothing new shows up on the last step.",
        },
      ],
    },
    {
      id: "confirmed",
      name: "Order confirmed",
      src: picture("confirmed"),
      height: 797,
      links: [
        ...header(),
        { box: [360, 544, 274, 40], label: "Track order", to: "tracking" },
        { box: [646, 544, 274, 40], label: "Continue shopping", to: "home" },
      ],
      notes: [
        {
          box: [360, 398, 560, 131],
          title: "Asking if it worked",
          text: "One quick question measures the goal of the project: how sure were you of the final price before paying?",
        },
      ],
    },
    {
      id: "tracking",
      name: "Delivery tracking",
      src: picture("tracking"),
      height: 797,
      links: header(),
      notes: [
        {
          box: [360, 211, 560, 117],
          title: "Where the order is",
          text: "Four steps, from confirmed to delivered, and the same total at the end.",
        },
      ],
    },
    {
      id: "empty",
      name: "Basket",
      src: picture("empty"),
      height: 825,
      links: [...header(), { box: [752, 673, 448, 40], label: "Continue shopping", to: "home" }],
      notes: [],
    },
  ],
};
