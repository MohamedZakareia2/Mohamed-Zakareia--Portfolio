import { useEffect, useRef, useState } from "react";
import type { Copy } from "../content/en";
import { CONTACT, LANG_PATH, type Lang } from "../content/site";
import { Avatar } from "./Avatar";

export function Header({ copy, lang }: { copy: Copy; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { nav } = copy;
  const other: Lang = lang === "en" ? "ar" : "en";

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    ["#work", nav.work],
    ["#experience", nav.experience],
    ["#skills", nav.skills],
    ["#contact", nav.contact],
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground">
      <nav aria-label={nav.label} className="shell flex flex-wrap items-center gap-x-3 md:flex-nowrap md:gap-x-7">
        <a href="#main" className="me-auto flex items-center gap-2.5 py-2.5 font-display text-base sm:text-lg font-semibold whitespace-nowrap">
          <Avatar className="size-9 shrink-0 max-[359px]:hidden" />
          {lang === "ar" ? "محمد زكريا" : "Mohamed Zakareia"}
        </a>
        <a
          href={LANG_PATH[other]}
          hrefLang={other}
          lang={other}
          className="px-1 py-3 font-semibold text-mint hover:underline md:order-last"
        >
          {copy.switchTo}
        </a>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? nav.close : nav.open}
          onClick={() => setOpen(!open)}
          className="-me-2.5 grid size-11 place-items-center md:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-6 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
          </svg>
        </button>
        <ul id="menu" className={`${open ? "block" : "hidden"} w-full border-t border-line py-2 md:flex md:w-auto md:gap-7 md:border-0 md:py-0`}>
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block py-3 hover:text-mint hover:underline md:py-4">
                {label}
              </a>
            </li>
          ))}
          <li className="md:hidden">
            <a href={CONTACT.cv} download className="block py-3 hover:text-mint">
              {nav.cv}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
