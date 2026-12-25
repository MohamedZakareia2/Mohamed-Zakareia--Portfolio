import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import { COPY, DIR, type Lang } from "./content/site";
import "./index.css";

const lang: Lang = /^\/ar(\/|$)/.test(window.location.pathname) ? "ar" : "en";
const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
);

if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  // Dev server only: production pages are prerendered with these already set.
  document.documentElement.lang = lang;
  document.documentElement.dir = DIR[lang];
  document.title = COPY[lang].meta.title;
  createRoot(root).render(app);
}
