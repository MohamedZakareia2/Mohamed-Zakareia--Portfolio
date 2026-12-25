import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import type { Lang } from "./content/site";

export { CONTACT, COPY, DIR, LANG_PATH, SITE_URL } from "./content/site";

export const render = (lang: Lang) =>
  renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  );
