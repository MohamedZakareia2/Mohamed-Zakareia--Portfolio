import { ar } from "./ar";
import { en } from "./en";

export type Lang = "en" | "ar";

export const SITE_URL = "https://mohamed-zakareia-portfolio.vercel.app";
export const LANG_PATH: Record<Lang, string> = { en: "/", ar: "/ar/" };
export const DIR: Record<Lang, "ltr" | "rtl"> = { en: "ltr", ar: "rtl" };
export const COPY = { en, ar };

const GITHUB = "https://github.com/MohamedZakareia2";

export const CONTACT = {
  /** Public contact address. While this is empty the site shows no email link. */
  email: "mohamedzakareia2@gmail.com",
  github: GITHUB,
  linkedin: "https://www.linkedin.com/in/mohamed-zakareia-a9442b356/",
  cv: "/Mohamed-Zakareia-CV.pdf",
};

export const PROJECTS = [
  {
    id: "dashboard",
    name: "User Dashboard",
    stack: "Next.js, TypeScript, Sass",
    live: "https://user-dashboard-six-beta.vercel.app",
    code: `${GITHUB}/User-Dashboard`,
  },
  {
    id: "dentivia",
    name: "Dentivia",
    stack: "React, CSS",
    live: "https://dentivia-dentist-project.vercel.app",
    code: `${GITHUB}/Dentivia---dentist-project`,
  },
  {
    id: "foodera",
    name: "Foodera",
    stack: "React, Bootstrap, Slick",
    live: "https://foodera-resturant.vercel.app",
    code: `${GITHUB}/Foodera-resturant`,
  },
  {
    id: "prayer",
    name: "Prayer Times",
    stack: "React, REST API",
    live: "https://prayer-times-three.vercel.app",
    code: `${GITHUB}/Prayer-times`,
  },
  {
    id: "weather",
    name: "WeatherNow",
    stack: "React, REST API",
    live: "https://weather-now-jade.vercel.app",
    code: `${GITHUB}/WeatherNow`,
  },
] as const;

/** "system" is the queue system; the rest are project names. Every group names the work it was used in, instead of a self-given score. */
export const SKILLS = [
  { group: "interfaces", tools: ["React", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS"], used: ["system", "User Dashboard", "Dentivia"] },
  { group: "styling", tools: ["Tailwind CSS", "Sass", "Bootstrap"], used: ["system", "User Dashboard", "Foodera"] },
  { group: "data", tools: ["TanStack Query", "Redux Toolkit", "Context API", "REST APIs", "Axios"], used: [] },
  { group: "server", tools: ["Node.js", "Fastify", "Socket.io", "SQLite", "Drizzle"], used: ["system"] },
  { group: "quality", tools: ["Vitest", "Git", "GitHub", "pnpm workspaces"], used: ["system"] },
] as const;

export type ProjectId = (typeof PROJECTS)[number]["id"];
export type SkillGroup = (typeof SKILLS)[number]["group"];
