import { Fragment } from "react";
import type { Copy } from "../content/en";
import { SKILLS } from "../content/site";

export function Skills({ copy }: { copy: Copy }) {
  const { skills } = copy;
  return (
    <section id="skills" aria-labelledby="skills-title" className="shell py-16 lg:py-24">
      <h2 id="skills-title" className="section-title">
        {skills.title}
      </h2>
      <dl className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2 lg:grid-cols-6">
        {SKILLS.map(({ group, tools, used }, index) => (
          <div key={group} className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
            <dt className="font-display text-lg font-semibold">{skills.groups[group]}</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-x-2">
                {tools.map((tool, i) => (
                  <li key={tool} className={index < 2 ? "text-2xl leading-relaxed" : "text-lg"}>
                    <bdi>{tool}</bdi>
                    {i < tools.length - 1 && skills.comma}
                  </li>
                ))}
              </ul>
            </dd>
            {used.length > 0 && (
              <dd className="mt-2 text-base text-soft">
                {skills.usedIn} {used.map((name, i) => (
                  <Fragment key={name}>
                    <bdi>{name === "system" ? skills.system : name}</bdi>
                    {i < used.length - 1 && `${skills.comma} `}
                  </Fragment>
                ))}
              </dd>
            )}
          </div>
        ))}
      </dl>
    </section>
  );
}
