import type { ProjectItem } from "@/lib/cms-types";
import { ProjectCover } from "./project-cover";
import { Spotlight } from "./spotlight";

export function Work({ projects }: { projects: ProjectItem[] }) {
  if (!projects.length) return null;

  return (
    <section id="work" className="section border-t border-line">
      <div className="shell">
        <h2 className="h2 max-w-2xl">Work we have shipped.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.id || project.name}>
              <Spotlight>
                <ProjectCover project={project} />
              </Spotlight>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="text-xl tracking-tight">
                  {project.href ? (
                    <a href={project.href} className="hover:text-accent" target="_blank" rel="noreferrer">
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {[project.field, project.year].filter(Boolean).join(" · ")}
                </span>
              </div>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted">{project.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
