import type { HeroContent, ProjectItem } from "@/lib/cms-types";

export function Hero({ hero, projects }: { hero: HeroContent; projects: ProjectItem[] }) {
  const words = hero.title.split(" ");

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="mesh mesh-a" />
        <div className="mesh mesh-b" />
        <div className="hero-grid" />
      </div>

      <div className="shell relative grid items-center gap-14 py-16 lg:grid-cols-12 lg:py-20">
        <div className={projects.length ? "lg:col-span-7" : "lg:col-span-12"}>
          {hero.eyebrow ? <p className="eyebrow">{hero.eyebrow}</p> : null}
          <h1 className="max-w-3xl text-[clamp(2.7rem,6.2vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.045em]">
            {words.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="inline-block overflow-hidden align-bottom pb-1 -mb-1"
              >
                <span className="word inline-block" style={{ animationDelay: `${80 + index * 60}ms` }}>
                  {word}
                  {index < words.length - 1 ? "\u00A0" : ""}
                </span>
              </span>
            ))}
          </h1>
          <p
            className="fade-up mt-6 max-w-xl text-base leading-7 text-muted md:text-lg"
            style={{ animationDelay: "420ms" }}
          >
            {hero.lede}
          </p>
          <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: "520ms" }}>
            <a href={hero.primary.href} className="btn btn-primary">
              {hero.primary.label}
            </a>
            <a href={hero.secondary.href} className="btn btn-ghost">
              {hero.secondary.label}
            </a>
          </div>
        </div>

        {projects.length ? (
          <div className="fade-up lg:col-span-5" style={{ animationDelay: "360ms" }}>
            <div className="rounded-2xl border border-line bg-surface">
              <ul>
                {projects.map((project) => (
                  <li
                    key={project.id || project.name}
                    className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3.5 text-sm tracking-tight last:border-b-0"
                  >
                    <span>{project.name}</span>
                    {project.field ? (
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        {project.field}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
