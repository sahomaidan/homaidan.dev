// Words and links used in more than one place. Each case study keeps its own
// text in src/projects/.

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Path to a file in public/, wherever the site is served from. */
export const asset = (file: string) => `${basePath}${file}`;

export const site = {
  url: "https://sahomaidan.github.io",
  name: "Sarah Homaidan",
  description:
    "Portfolio of Sarah Homaidan, a Software Engineering graduate in Bahrain working across full-stack development and UX design.",
};

export const links = {
  email: "sa.homaidan@gmail.com",
  linkedin: "https://www.linkedin.com/in/sarahomaidan",
  github: "https://github.com/sahomaidan",
  cv: "https://docs.google.com/document/d/1VdhN_3GXrgvLrVTjpq9JJXT3CrFNcQgMjm6VeolstJ4/export?format=pdf",
};

export type Slug = "easypick" | "bahrain-fort" | "pause-point";
export type Tone = "blue" | "red" | "cream";

export type Project = {
  slug: Slug;
  title: string;
  tagline: string;
  tone: Tone;
  field: string;
  /** Card on the home page */
  meta: string;
  summary: string;
  /** Top of the case study */
  description: string;
  facts: { label: string; value: string }[];
  cover: { src: string; width: number; height: number; alt: string };
  prototype?: string;
};

// The order here is the order on the home page and of the "Next project" links.
export const projects: Project[] = [
  {
    slug: "easypick",
    title: "EasyPick",
    tagline: "the full price, up front",
    tone: "blue",
    field: "Grocery e-commerce",
    meta: "UX research and design, team of three, 2026",
    summary: "Based on 10 user interviews and 10 competitor reviews, then refined after testing with 5 users.",
    description:
      "A responsive desktop and mobile prototype for an online grocery store in Bahrain. Based on 10 user interviews and 10 competitor reviews, it shows the full price with delivery up front, and was refined after usability testing with 5 users.",
    facts: [
      { label: "Role", value: "UX research and design" },
      { label: "Team", value: "Team of three" },
      { label: "When", value: "Nov 2026, about 2 weeks" },
      { label: "Tools", value: "Figma, Canva" },
    ],
    cover: {
      src: asset("/projects/easypick.webp"),
      width: 1280,
      height: 1080,
      alt: "EasyPick home page with offers that end this week and products in stock nearby",
    },
  },
  {
    slug: "bahrain-fort",
    title: "Bahrain Fort",
    tagline: "one place to plan a visit",
    tone: "red",
    field: "Cultural tourism",
    meta: "Website for desktop and mobile, team project",
    summary: "The fort’s story, a map of fourteen numbered places, and museum tickets.",
    description:
      "A visitor website for Bahrain Fort that tells the fort’s story, with a map of its numbered stops and a simple way to book tickets. Based on interviews with visitors at the fort.",
    facts: [
      { label: "Team", value: "Team project" },
      { label: "Tools", value: "Figma" },
      { label: "Screens", value: "Desktop and mobile" },
    ],
    cover: {
      src: asset("/projects/bahrain-fort.webp"),
      width: 1280,
      height: 1010,
      alt: "Bahrain Fort home page with the fort at dusk",
    },
  },
  {
    slug: "pause-point",
    title: "Pause Point",
    tagline: "calm reminders, not blocking",
    tone: "cream",
    field: "Digital wellbeing",
    meta: "UX research and design, solo project, 2026",
    summary: "For Instagram Reels, based on interviews with 7 people who use it.",
    description:
      "An app that helps people notice how long they spend on Instagram Reels. Based on interviews with 7 Reels users, it sends calm reminders instead of blocking the app, so people remember why they opened it.",
    facts: [
      { label: "Role", value: "UX research and design" },
      { label: "Team", value: "Solo project" },
      { label: "When", value: "Nov 2026" },
      { label: "Tools", value: "Figma, FigJam" },
    ],
    cover: {
      src: asset("/projects/pause-point.webp"),
      width: 1690,
      height: 906,
      alt: "Four hand-drawn Pause Point screens: start, set your limit, notification and results for the week",
    },
    prototype: "https://www.figma.com/proto/yLX7VGGXTEgQWi6OFZcJWM/Untitled?node-id=10-380",
  },
];

export const experience = [
  {
    dates: "Nov 2026 to Jan 2027",
    role: "UX Design Bootcamp Fellow",
    place: "General Assembly",
    text: "User research, personas, user flows, prototypes and usability testing. Projects include EasyPick, a responsive grocery prototype based on 10 user interviews and refined after testing with 5 users, and a visitor app for Bahrain Fort.",
  },
  {
    dates: "Jul 2026 to Aug 2026",
    role: "Software Engineering Intern",
    place: "ACME",
    text: "Worked on real client projects, including the Aamal Almoayyed Sanctuary for Animals website. Analysed requirements, designed UI prototypes and built responsive front-end interfaces with React, Next.js, TypeScript and Tailwind CSS, using GitHub with the team.",
  },
  {
    dates: "Sep 2021 to Sep 2026",
    role: "B.Sc. Software Engineering",
    place: "University of Bahrain",
    text: "Studied how software is planned, designed, built and tested, with hands-on work in Java, Python, Flutter and databases. Graduated in 2026.",
  },
];

// How a project runs: the four points on the about page.
export const designProcess = [
  {
    title: "Discover",
    question: "What is really going on?",
    text: "I research both sides before I design anything, so I start from facts and not from guesses.",
    user: ["User interviews", "Surveys to check what I hear at scale", "How people solve the problem today"],
    business: ["Business goals and limits", "Competitor review", "Market and desk research"],
  },
  {
    title: "Define",
    question: "Which problem comes first?",
    text: "I bring the research together, look for patterns, and agree on one clear problem to solve.",
    user: ["Affinity map of the findings", "Personas", "User journey and pain points"],
    business: ["Problem statement", "What success looks like", "Priorities and scope"],
  },
  {
    title: "Develop",
    question: "How could it work?",
    text: "I explore many ideas early, while they are quick to change, then build on the strongest one.",
    user: ["User flows", "Sketches and wireframes", "Interactive prototypes"],
    business: ["Ideas checked against the goals", "What is realistic to build", "Consistent components and styles"],
  },
  {
    title: "Deliver",
    question: "Does it work for them?",
    text: "I put the design in front of people, fix what gets in their way, and test again.",
    user: ["Usability tests", "Fixes, ranked by impact", "A second round with users"],
    business: ["Final responsive screens", "Clear handoff to development", "Results compared with the goals"],
  },
];

export type Skill = {
  title: string;
  text: string;
  items: string[];
  tone: Tone | "java";
  art: "research" | "design" | "frontEnd" | "backEnd";
};

// Taken from the CV. Keep the two in step.
export const skills: Skill[] = [
  {
    title: "UX research",
    text: "I find out what people need, and test whether the design gives it to them.",
    items: ["Interviews", "Surveys", "Competitor reviews", "Personas", "User flows", "Usability testing"],
    tone: "blue",
    art: "research",
  },
  {
    title: "UI design",
    text: "I turn ideas into clear screens, from the first sketch to a working prototype.",
    items: ["Wireframes", "Prototypes", "Reusable components", "Responsive layouts", "Figma", "Framer"],
    tone: "cream",
    art: "design",
  },
  {
    title: "Front-end",
    text: "I build responsive interfaces for the web and mobile.",
    items: ["HTML and CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Flutter and Dart"],
    tone: "java",
    art: "frontEnd",
  },
  {
    title: "Back-end",
    text: "I connect the interface to accounts, data and storage.",
    items: ["Java", "Python", "PHP", "Go", "MySQL", "Firebase", "API development"],
    tone: "red",
    art: "backEnd",
  },
];

export const profile = [
  {
    label: "Tools",
    value: "Figma, FigJam, Framer, Git, GitHub, Docker, Linux, VS Code, IntelliJ IDEA, Power BI",
  },
  { label: "Based in", value: "Bahrain" },
  { label: "Languages", value: "Arabic, English" },
];
