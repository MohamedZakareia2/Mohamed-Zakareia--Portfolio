import type { Copy } from "../content/en";

export function QueueSystem({ copy }: { copy: Copy }) {
  const { system } = copy;
  return (
    <section id="work" aria-labelledby="system-title" className="bg-surface py-16 lg:py-24">
      <div className="shell">
        <div className="grid gap-x-14 gap-y-5 lg:grid-cols-[5fr_6fr] lg:items-end">
          <h2 id="system-title" className="text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] leading-[1.12] rtl:leading-[1.35] rtl:tracking-normal font-bold tracking-tight">
            {system.title}
          </h2>
          <p className="max-w-[58ch] text-lg">{system.lead}</p>
        </div>

        <ol className="mt-12 grid border-y-2 border-led sm:grid-cols-2 lg:grid-cols-4">
          {system.journey.map((step, index) => (
            <li
              key={step.title}
              className="border-line py-6 not-first:border-t sm:px-6 sm:odd:ps-0 sm:nth-2:border-t-0 sm:even:border-s lg:border-t-0 lg:not-first:border-s lg:nth-3:ps-6"
            >
              <span aria-hidden="true" className="font-led text-5xl leading-none font-black text-led">
                {index + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-soft">{step.body}</p>
            </li>
          ))}
        </ol>

        <dl className="mt-12 grid gap-x-14 gap-y-7 md:grid-cols-2">
          {system.facts.map((fact) => (
            <div key={fact.term}>
              <dt className="font-display text-lg font-semibold">{fact.term}</dt>
              <dd className="mt-1 max-w-[52ch] text-soft">{fact.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-[75ch] font-semibold">{system.stack}</p>
      </div>
    </section>
  );
}
