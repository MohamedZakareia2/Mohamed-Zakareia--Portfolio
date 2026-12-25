// Turns the client build into one ready-to-read HTML page per language.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { CONTACT, COPY, DIR, LANG_PATH, render, SITE_URL } from "../dist-ssr/entry-server.js";

const template = await readFile("dist/index.html", "utf8");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const url = (lang) => SITE_URL + LANG_PATH[lang];

function head(lang) {
  const title = escape(COPY[lang].meta.title);
  const description = escape(COPY[lang].meta.description);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mohamed Zakareia",
    alternateName: "محمد زكريا",
    jobTitle: "Frontend Developer",
    url: SITE_URL,
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    sameAs: [CONTACT.github, CONTACT.linkedin],
  };
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url(lang)}" />`,
    ...Object.keys(COPY).map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${url("en")}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url(lang)}" />`,
    `<meta property="og:locale" content="${lang === "ar" ? "ar_EG" : "en_US"}" />`,
    `<meta property="og:image" content="${SITE_URL}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Mohamed Zakareia, Frontend Developer" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(person)}</script>`,
  ].join("\n    ");
}

for (const lang of Object.keys(COPY)) {
  const html = template
    .replace('lang="en" dir="ltr"', `lang="${lang}" dir="${DIR[lang]}"`)
    .replace("<!--head-->", () => head(lang))
    .replace("<!--app-->", () => render(lang));
  const folder = `dist${LANG_PATH[lang]}`;
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}index.html`, html);
}

const pages = Object.keys(COPY).map((lang) => `  <url><loc>${url(lang)}</loc></url>`);
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.join("\n")}\n</urlset>\n`,
);
await rm("dist-ssr", { recursive: true });

if (!CONTACT.email) console.warn("\nNo contact email set: fill in CONTACT.email in src/content/site.ts.");
