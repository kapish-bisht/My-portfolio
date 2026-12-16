export type ProjectCategory =
  | "Website"
  | "Full-stack"
  | "E-commerce"
  | "Details needed";

export type PortfolioProject = {
  number: string;
  name: string;
  category: ProjectCategory;
  summary: string;
  problem: string;
  solution: string;
  contribution: string;
  stack: readonly string[];
  result: string;
  image?: string;
  live?: string;
  source?: string;
  placeholder?: boolean;
};

export const profile = {
  name: "Kapish Bisht",
  role: "Junior Web Developer",
  roleTitles: [
    "Junior Web Developer",
    "Creative Frontend Developer",
    "Full-Stack Developer",
  ],
  focus: "Creative frontend and full-stack development",
  location: "City not provided",
  email: "retroo.incognito@gmail.com",
  github: "https://github.com/kapish-bisht",
  linkedin: "",
  resume: "",
  bio: "I’m a web developer interested in both how the web works and how it feels to use. I build complete applications with particular care for layout, interaction, usability, and the small visual decisions that make an experience feel considered.",
  learningNow: "Current learning focus not provided.",
  experience: {
    title: "Junior Web Developer",
    company: "NAM Software Solutions",
    website: "https://www.namsoftwares.in/",
    since: "April 2024",
    responsibilities: [
      "Frontend development",
      "Website development and maintenance",
      "Responsive interface development",
      "Full-stack application development",
    ],
  },
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Lovely Professional University",
    mode: "Distance education",
    dates: "2024–2027 (expected)",
  },
  certificates: [] as readonly string[],
} as const;

const missingProject = (number: string): PortfolioProject => ({
  number,
  name: `Project ${number} — details needed`,
  category: "Details needed",
  summary: "Project information has not been provided yet.",
  problem: "Add the project problem or brief.",
  solution: "Add the solution you built.",
  contribution: "Add your role and contribution.",
  stack: [],
  result: "Add verified outcomes only.",
  placeholder: true,
});

export const projects: readonly PortfolioProject[] = [
  {
    number: "01",
    name: "NAM Software Solutions",
    category: "Website",
    summary:
      "A business website for NAM Software Solutions, independently developed with SEO optimization.",
    problem: "The specific business brief was not provided.",
    solution:
      "Independently developed the company website and worked on its SEO.",
    contribution: "Independent website development · SEO optimization",
    stack: ["Angular", "TypeScript", "SCSS"],
    result: "No verified traffic, ranking, or performance results were supplied.",
    image: "/previews/nam-software.jpg",
    live: "https://www.namsoftwares.in/",
  },
  {
    number: "02",
    name: "Coffee & Bites",
    category: "Full-stack",
    summary:
      "A complete MERN-stack website for a Ludhiana cafe, with food photography and information to help visitors find its menu and location.",
    problem: "The original project brief and success measures were not supplied.",
    solution:
      "Developed the complete website for the cafe's online presence.",
    contribution: "Full website development",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    result: "No verified business or traffic results were supplied.",
    image: "/previews/coffee-bites.jpg",
    live: "https://coffeandbites.vercel.app/",
    source: "https://github.com/kapish-bisht/coffee-Bites",
  },
  {
    number: "03",
    name: "Four Clover",
    category: "E-commerce",
    summary:
      "An e-commerce marketplace concept shaped around independent labels.",
    problem: "Specific user needs and project brief were not supplied.",
    solution:
      "Developed both the frontend and backend for the marketplace concept.",
    contribution: "Frontend and backend development",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "TypeScript"],
    result: "No verified sales, usage, or performance results were supplied.",
    image: "/previews/four-clover.jpg",
    live: "https://fourclover-sigma.vercel.app/",
  },
  missingProject("04"),
  missingProject("05"),
  missingProject("06"),
];

export const skills = [
  {
    category: "Frontend",
    items: [
      "React",
      "Angular",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "SCSS",
    ],
    color: "pink",
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js"],
    color: "orange",
  },
  {
    category: "Database",
    items: ["MongoDB"],
    color: "blue",
  },
  {
    category: "Tools",
    items: ["Git", "Linux", "Vite"],
    color: "violet",
  },
] as const;

export const services = [
  {
    number: "01",
    name: "Responsive websites",
    description:
      "Company and business sites designed to read clearly across screen sizes.",
    color: "pink",
  },
  {
    number: "02",
    name: "Frontend interfaces",
    description:
      "Accessible, maintainable interfaces built with React or Angular.",
    color: "blue",
  },
  {
    number: "03",
    name: "Full-stack applications",
    description:
      "Web application development spanning frontend, server, and MongoDB.",
    color: "orange",
  },
] as const;

export const processSteps = [
  ["01", "Understand", "Clarify the brief, audience, and constraints."],
  ["02", "Shape", "Map the content and interaction before implementation."],
  ["03", "Build", "Develop the interface and the required application logic."],
  ["04", "Refine", "Test the experience, fix issues, and prepare the release."],
] as const;

export const faqs = [
  {
    question: "What kind of work do you take on?",
    answer:
      "Frontend development, responsive websites, and full-stack web application work are the areas represented in this portfolio.",
  },
  {
    question: "Which technologies do you work with?",
    answer:
      "The listed toolkit includes React, Angular, JavaScript, TypeScript, Node.js, Express.js, MongoDB, Git, and Linux.",
  },
  {
    question: "How can we get in touch?",
    answer:
      "Use the contact form or email directly at retroo.incognito@gmail.com.",
  },
] as const;
