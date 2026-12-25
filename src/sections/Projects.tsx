import type { Copy } from "../content/en";
import { CONTACT, PROJECTS } from "../content/site";
import { ExternalLink } from "./ExternalLink";

export function Projects({ copy }: { copy: Copy }) {
  const { projects, newTab } = copy;
  return (
    <section aria-labelledby="projects-title" className="shell py-16 lg:py-24">
      <h2 id="projects-title" className="section-title">
        {projects.title}
      </h2>
      <ul className="mt-8 border-t border-line">
        {PROJECTS.map((project) => (
          <li key={project.id} className="grid gap-x-10 gap-y-2 border-b border-line py-6 md:grid-cols-[13rem_1fr_auto] md:items-baseline">
            <h3 className="text-xl font-semibold">{project.name}</h3>
            <div>
              <p className="max-w-[62ch]">{projects.items[project.id]}</p>
              <p className="text-base text-soft">{project.stack}</p>
            </div>
            <div className="flex gap-6">
              <ExternalLink href={project.live} newTab={newTab} context={project.name} className="link py-2">
                {projects.live}
              </ExternalLink>
              <ExternalLink href={project.code} newTab={newTab} context={project.name} className="link py-2">
                {projects.code}
              </ExternalLink>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <ExternalLink href={`${CONTACT.github}?tab=repositories`} newTab={newTab}>
          {projects.all}
        </ExternalLink>
      </p>
    </section>
  );
}
