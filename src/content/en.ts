import type { Priority, Stage } from "../queue/engine";
import type { ProjectId, SkillGroup } from "./site";

export interface Copy {
  meta: { title: string; description: string };
  skip: string;
  nav: { label: string; open: string; close: string; work: string; experience: string; skills: string; contact: string; cv: string };
  switchTo: string;
  hero: { title: string; body: string; work: string; contact: string; avatar: string };
  queue: {
    title: string;
    intro: string;
    stages: Record<Stage, string>;
    serving: string;
    waiting: string;
    empty: string;
    take: string;
    priorities: Record<Priority, string>;
    pause: string;
    play: string;
    none: string;
    waitingFor: (n: string, stage: string, ahead: number) => string;
    servingAt: (n: string, stage: string) => string;
    done: (n: string) => string;
  };
  system: {
    title: string;
    lead: string;
    journey: { title: string; body: string }[];
    facts: { term: string; body: string }[];
    stack: string;
  };
  projects: { title: string; live: string; code: string; all: string; items: Record<ProjectId, string> };
  experience: { title: string; items: { when: string; title: string; where: string; body: string }[] };
  skills: { title: string; usedIn: string; system: string; comma: string; groups: Record<SkillGroup, string> };
  contact: {
    title: string;
    body: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    compose: string;
    composeNote: string;
    sent: string;
    opened: string;
    failed: string;
    subject: (name: string) => string;
    direct: string;
    emailLabel: string;
    location: string;
    copy: string;
    copied: string;
    copyFailed: string;
  };
  newTab: string;
  top: string;
}

export const en: Copy = {
  meta: {
    title: "Mohamed Zakareia, Frontend Developer in Cairo",
    description:
      "Frontend developer in Cairo building web apps with React and TypeScript, in English and Arabic. See a queue management system for a medical center and other projects.",
  },
  skip: "Skip to content",
  nav: {
    label: "Main",
    open: "Open menu",
    close: "Close menu",
    work: "Work",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
    cv: "Download CV",
  },
  switchTo: "العربية",
  hero: {
    title: "Mohamed Zakareia builds web apps in React.",
    body: "I’m a frontend developer in Cairo. I work in React and TypeScript, and I build interfaces that read properly in both English and Arabic.",
    work: "See my work",
    contact: "Contact me",
    avatar: "Illustration of Mohamed wearing glasses",
  },
  queue: {
    title: "Try a small queue",
    intro: "A simplified take on the queue system below. Take a ticket and watch where you land.",
    stages: { reception: "Reception", exam: "Exam room", results: "Results" },
    serving: "Now serving",
    waiting: "Waiting",
    empty: "No one waiting",
    take: "Take a ticket",
    priorities: { normal: "Walk-in", booked: "Booked", emergency: "Emergency" },
    pause: "Pause",
    play: "Play",
    none: "You don’t have a ticket yet.",
    waitingFor: (n, stage, ahead) =>
      ahead === 0 ? `Ticket ${n}: you’re next at ${stage}.` : `Ticket ${n}: ${ahead} ahead of you at ${stage}.`,
    servingAt: (n, stage) => `Ticket ${n}: it’s your turn at ${stage}.`,
    done: (n) => `Ticket ${n}: all done.`,
  },
  system: {
    title: "A queue system for a medical center",
    lead: "It takes patients from the door to their results. It runs on a small computer inside the building, so it keeps working without internet, and every screen opens it in a browser. The client’s name stays private.",
    journey: [
      { title: "Kiosk", body: "The patient takes a ticket on a touch screen." },
      { title: "Reception", body: "Staff register the visit and send it to the right rooms." },
      { title: "Exam rooms", body: "Medical staff call patients in priority order." },
      { title: "Results", body: "The delivery desk calls the patient to collect their results." },
    ],
    facts: [
      { term: "Live updates", body: "When one desk calls a ticket, the other screens update." },
      { term: "Two languages", body: "The interface switches between Arabic, right to left, and English." },
      { term: "Role-based access", body: "Each job, from reception to admin, gets its own screens." },
      { term: "Reports", body: "Admins get charts and tables built from the center’s activity." },
    ],
    stack: "React, TypeScript, Tailwind CSS, TanStack Query and Recharts, with Fastify, Socket.io, SQLite and Drizzle on the server. Tested with Vitest.",
  },
  projects: {
    title: "Personal projects",
    live: "Live site",
    code: "Code",
    all: "All repositories on GitHub",
    items: {
      dashboard: "A demo admin panel: sign-in screen, searchable and paginated user table, and a page for each user.",
      dentivia: "A one-page site for a dental clinic with services, team, pricing, FAQ and a booking section.",
      foodera: "A restaurant landing page with menu cards and a food slider.",
      prayer: "Daily prayer times for Egyptian cities, in Arabic.",
      weather: "Search a city to see its temperature, humidity and wind.",
    },
  },
  experience: {
    title: "Experience",
    items: [
      {
        when: "Since 2025",
        title: "Frontend development",
        where: "Events platform, name kept private",
        body: "Working on the interface with a team: fixing bugs and shipping changes through pull requests.",
      },
      {
        when: "2023",
        title: "Freelance frontend developer",
        where: "Marvel Shoes",
        body: "Built the frontend of a MERN online shop: adding, editing and removing products, and a chat between customers and the admin.",
      },
      {
        when: "Sep 2021 to Mar 2023",
        title: "Junior frontend developer, remote",
        where: "United Egypt Agency",
        body: "Built an e-commerce project in React.",
      },
    ],
  },
  skills: {
    title: "Skills, and where I used them",
    usedIn: "Used in",
    system: "Queue system",
    comma: ",",
    groups: {
      interfaces: "Interfaces",
      styling: "Styling",
      data: "Data and state",
      server: "Server",
      quality: "Testing and workflow",
    },
  },
  contact: {
    title: "Get in touch",
    body: "I’m open to frontend roles and freelance projects. Write in English or Arabic.",
    name: "Name",
    email: "Your email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    compose: "Write the email",
    composeNote: "This opens your email app with the message filled in. You send it from there.",
    sent: "Message sent. I’ll reply by email.",
    opened: "Your email app should be open with the message ready to send. If nothing opened, use one of the other contacts on this page.",
    failed: "The message wasn’t sent. Try again, or use one of the other contacts on this page.",
    subject: (name) => `Portfolio message from ${name}`,
    direct: "Reach me directly",
    emailLabel: "Email",
    location: "Cairo, Egypt",
    copy: "Copy",
    copied: "Copied.",
    copyFailed: "Couldn’t copy. Select the text instead.",
  },
  newTab: "opens in a new tab",
  top: "Back to top",
};
