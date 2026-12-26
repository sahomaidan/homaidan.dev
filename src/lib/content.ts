// Words and links used across the site. Projects are in src/projects/.

export const site = {
  url: "https://sahomaidan.github.io",
  name: "Sarah Homaidan",
  description:
    "Portfolio of Sarah Homaidan, a Software Engineering graduate in Bahrain working across full-stack development and UX design.",
};

export const links = {
  email: "sa.homaidan@gmail.com",
  /** Messages from the contact form go here, and on to the email address. */
  form: "https://formspree.io/f/meakvlee",
  linkedin: "https://www.linkedin.com/in/sarahomaidan",
  github: "https://github.com/sahomaidan",
  cv: "https://docs.google.com/document/d/1VdhN_3GXrgvLrVTjpq9JJXT3CrFNcQgMjm6VeolstJ4/export?format=pdf",
};

export const experience = [
  {
    dates: "Nov 2026 to Jan 2027",
    role: "UX Design Bootcamp Fellow",
    place: "General Assembly",
    text: "User research, personas, user flows, prototypes and usability testing. Projects include EasyPick, a responsive grocery prototype based on 10 user interviews and refined after testing with 5 users, and a visitor website for Bahrain Fort based on 8 interviews at the site.",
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
  tone: "blue" | "red" | "cream" | "java";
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
