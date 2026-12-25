import type { Copy } from "../content/en";

export function Experience({ copy }: { copy: Copy }) {
  const { experience } = copy;
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-surface py-16 lg:py-24">
      <div className="shell grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_2fr]">
        <h2 id="experience-title" className="section-title">
          {experience.title}
        </h2>
        <ol className="space-y-10">
          {experience.items.map((item) => (
            <li key={item.where} className="grid gap-x-8 gap-y-1 sm:grid-cols-[8.5rem_1fr]">
              <p className="text-soft">{item.when}</p>
              <div>
                <h3 className="text-xl font-semibold">{item.where}</h3>
                <p className="font-semibold text-mint">{item.title}</p>
                <p className="mt-2 max-w-[60ch]">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
