# Mohamed Zakareia, portfolio

My portfolio site, in English (`/`) and Arabic (`/ar/`): https://mohamed-zakareia-portfolio.vercel.app

React 19, TypeScript, Tailwind CSS 4 and Vite. Both pages are prerendered to HTML at build time, then hydrated.

## Run it

Needs Node 22.12 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks, builds, and prerenders both languages into `dist/` |
| `npm run preview` | Serves the built site |
| `npm test` | Tests the queue engine |
| `npm run lint` | ESLint, including accessibility rules |

## Change the content

- `src/content/site.ts`: contact details, project links, skills
- `src/content/en.ts` and `src/content/ar.ts`: all text. A missing translation fails the build.
- `public/Mohamed-Zakareia-CV.pdf`: the CV. Keep the file name.

## Contact form

Set `VITE_CONTACT_ENDPOINT` (see `.env.example`) to a form service that accepts JSON, and messages are sent straight from the page. Without it, the form opens the visitor's email app addressed to `CONTACT.email`. With neither set, the form is hidden.

## The queue demo

The board at the top of the page is a small simulation written for this site. Its rules are pure functions in `src/queue/engine.ts`, tested in `src/queue/engine.test.ts`.
