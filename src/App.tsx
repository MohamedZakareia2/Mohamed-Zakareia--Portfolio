import { COPY, type Lang } from "./content/site";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { QueueSystem } from "./sections/QueueSystem";
import { Skills } from "./sections/Skills";

export function App({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  return (
    <>
      <a href="#main" className="sr-only z-50 bg-led p-3 text-dark focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
        {copy.skip}
      </a>
      <Header copy={copy} lang={lang} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero copy={copy} />
        <QueueSystem copy={copy} />
        <Projects copy={copy} />
        <Experience copy={copy} />
        <Skills copy={copy} />
        <Contact copy={copy} />
      </main>
    </>
  );
}
