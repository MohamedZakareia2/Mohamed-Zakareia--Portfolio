import type { Copy } from "../content/en";
import { QueueBoard } from "../queue/QueueBoard";
import { Avatar } from "./Avatar";

export function Hero({ copy }: { copy: Copy }) {
  const { hero } = copy;
  return (
    <section className="shell grid items-center gap-x-14 gap-y-12 py-12 lg:grid-cols-[5fr_6fr] lg:py-20">
      <div>
        <Avatar label={hero.avatar} className="mb-7 size-32 sm:size-40" />
        <h1 className="text-[clamp(2.25rem,1.5rem+2.7vw,3.6rem)] leading-[1.14] font-bold tracking-tight rtl:leading-[1.35] rtl:tracking-normal">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg text-soft">{hero.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="btn bg-led text-dark hover:bg-ink">
            {hero.work}
          </a>
          <a href="#contact" className="btn ring-1 ring-ink ring-inset hover:bg-ink hover:text-dark">
            {hero.contact}
          </a>
        </div>
      </div>
      <QueueBoard copy={copy.queue} />
    </section>
  );
}
