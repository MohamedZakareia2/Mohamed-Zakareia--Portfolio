import { useState, type FormEvent } from "react";
import type { Copy } from "../content/en";
import { CONTACT } from "../content/site";
import { ExternalLink } from "./ExternalLink";

const ENDPOINT: string | undefined = import.meta.env.VITE_CONTACT_ENDPOINT || undefined;

// Without an endpoint or an address there is nowhere to send a message, so no form is shown.
const HAS_FORM = Boolean(ENDPOINT || CONTACT.email);

type Status = "idle" | "sending" | "sent" | "opened" | "failed";

const link = "underline decoration-soft underline-offset-4 hover:text-led";

function Channel({ copy, label, href, value }: { copy: Copy["contact"]; label: string; href: string; value: string }) {
  const [note, setNote] = useState("");
  const copyValue = () =>
    navigator.clipboard.writeText(value).then(
      () => setNote(copy.copied),
      () => setNote(copy.copyFailed),
    );
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-4 border-b border-line py-3">
      <div className="min-w-0">
        <span className="block text-base text-soft">{label}</span>
        <a href={href} dir="ltr" className={`${link} inline-block py-1 text-lg break-all`}>
          {value}
        </a>
      </div>
      <button
        type="button"
        onClick={copyValue}
        aria-label={`${copy.copy} ${label}`}
        className="min-h-11 rounded-md px-4 text-base font-semibold ring-1 ring-line ring-inset hover:bg-surface"
      >
        {copy.copy}
      </button>
      <span role="status" className="basis-full text-base text-mint">
        {note}
      </span>
    </li>
  );
}

export function Contact({ copy }: { copy: Copy }) {
  const { contact, newTab } = copy;
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name"));
    const email = String(data.get("email"));
    const message = String(data.get("message"));

    if (!ENDPOINT) {
      const body = `${message}\n\n${name}\n${email}`;
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(contact.subject(name))}&body=${encodeURIComponent(body)}`;
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) throw new Error(`Contact form: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const field = "mt-1.5 block w-full rounded-md border border-soft bg-ground px-3.5 py-2.5 font-normal text-ink";
  const notice = { idle: "", sending: "", sent: contact.sent, opened: contact.opened, failed: contact.failed }[status];

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-board text-ink">
      <div className="shell grid gap-x-14 gap-y-12 pt-16 pb-14 lg:grid-cols-[6fr_5fr] lg:pt-24">
        <div>
          <h2 id="contact-title" className="section-title">
            {contact.title}
          </h2>
          <p className="mt-3 max-w-[50ch] text-lg text-soft">{contact.body}</p>
          {HAS_FORM && (<form onSubmit={submit} className="mt-8 max-w-xl space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block font-semibold">
                {contact.name}
                <input name="name" autoComplete="name" required className={field} />
              </label>
              <label className="block font-semibold">
                {contact.email}
                <input name="email" type="email" autoComplete="email" dir="ltr" required className={`${field} rtl:text-right`} />
              </label>
            </div>
            <label className="block font-semibold">
              {contact.message}
              <textarea name="message" rows={5} required className={field} />
            </label>
            <button type="submit" disabled={status === "sending"} className="btn bg-led text-dark hover:bg-ink disabled:opacity-60">
              {status === "sending" ? contact.sending : ENDPOINT ? contact.send : contact.compose}
            </button>
            {!ENDPOINT && <p className="text-base text-soft">{contact.composeNote}</p>}
            <p role="status" className={`font-semibold ${status === "failed" ? "text-red" : "text-mint"}`}>
              {notice}
            </p>
          </form>)}
        </div>

        <div className="lg:pt-2">
          <h3 className="text-xl font-semibold">{contact.direct}</h3>
          <ul className="mt-4 border-t border-line">
            {CONTACT.email && (
              <Channel copy={contact} label={contact.emailLabel} href={`mailto:${CONTACT.email}`} value={CONTACT.email} />
            )}
            <li className="border-b border-line py-3">
              <span className="block text-base text-soft">LinkedIn</span>
              <ExternalLink href={CONTACT.linkedin} newTab={newTab} className={`${link} inline-block py-1 text-lg`}>
                Mohamed Zakareia
              </ExternalLink>
            </li>
          </ul>
          <ul className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <a href={CONTACT.cv} download className="btn ring-1 ring-ink ring-inset hover:bg-ink hover:text-dark">
                {copy.nav.cv}
              </a>
            </li>
            <li>
              <ExternalLink href={CONTACT.github} newTab={newTab} className={`${link} inline-block py-2`}>
                GitHub
              </ExternalLink>
            </li>
            <li className="text-soft">{contact.location}</li>
          </ul>
        </div>
      </div>
      <footer className="shell flex flex-wrap justify-between gap-3 border-line py-6 text-base text-soft">
        <p>Mohamed Zakareia</p>
        <a href="#main" className={link}>
          {copy.top}
        </a>
      </footer>
    </section>
  );
}
