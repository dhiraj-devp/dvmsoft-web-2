import { Contact } from "@/components/contact";
import { ProjectFrame } from "@/components/project-frame";
import { ServiceFaq } from "@/components/service-faq";
import { ServiceIcon } from "@/components/service-icon";
import { Spotlight } from "@/components/spotlight";
import { Workflow } from "@/components/workflow";
import type { ServiceItem, SiteInfo } from "@/lib/cms-types";
import { site as fallbackSite } from "@/lib/content";
import Link from "next/link";

export function ServicePageView({
  service,
  others,
  site = fallbackSite,
}: {
  service: ServiceItem;
  others: ServiceItem[];
  site?: Pick<SiteInfo, "email" | "emailHref" | "phone" | "phoneHref" | "location">;
}) {

  return (
    <main>
      <section className="relative overflow-hidden pt-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="mesh mesh-a" />
          <div className="mesh mesh-b" />
          <div className="hero-grid" />
        </div>

        <div className="shell relative py-16 md:py-24">
          <nav className="text-sm text-muted" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#services" className="transition-colors hover:text-ink">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink">{service.title}</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink">
                  <ServiceIcon name={service.title} />
                </span>
                <span className="eyebrow">{service.index} / {service.title}</span>
              </div>
              <h1 className="mt-6 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em]">
                {service.headline}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-muted md:text-lg">
                {service.lede}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-ink">{service.audience}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-primary">
                  Start a project
                </a>
                <a href="#portfolio" className="btn btn-ghost">
                  See related work
                </a>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted lg:col-span-4 lg:justify-self-end">
              {service.detail}
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell grid gap-10 lg:grid-cols-3">
          <div>
            <h2 className="text-sm font-medium tracking-tight">How long it takes</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{service.engagement}</p>
          </div>
          <div>
            <h2 className="text-sm font-medium tracking-tight">What we need from you</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
              {service.youBring.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-medium tracking-tight">Tools we use</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{service.stackLine}</p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="h2 max-w-md">What we build.</h2>
            <p className="mt-5 max-w-sm text-base leading-7 text-muted">{service.summary}</p>
          </div>
          <ul className="lg:col-span-7">
            {service.offerings.map((item) => (
              <li
                key={item}
                className="border-t border-line py-5 text-base leading-7 tracking-tight first:border-t-0 first:pt-0 last:pb-0"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="portfolio" className="section border-t border-line">
        <div className="shell">
          <h2 className="h2 max-w-2xl">Work like this.</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            Real products we have shipped, shown for this service.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {service.portfolio.map((project) => (
              <article key={project.name}>
                <Spotlight>
                  <div className="relative aspect-[16/10] bg-canvas">
                    <ProjectFrame kind={project.frame} />
                  </div>
                </Spotlight>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="text-lg tracking-tight">{project.name}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {project.field}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Workflow steps={service.workflow} title="How we work." />

      <section className="section border-t border-line">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="h2 max-w-md">What you get.</h2>
          </div>
          <ol className="lg:col-span-7">
            {service.outcomes.map((item, index) => (
              <li
                key={item}
                className="grid grid-cols-[auto_1fr] gap-4 border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base leading-7 tracking-tight">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ServiceFaq items={service.faq} />

      <Contact
        site={site}
        title={service.formTitle}
        lede={service.formLede}
        intent={`I'm looking for ${service.title}.`}
      />

      <section className="section">
        <div className="shell">
          <h2 className="h2 max-w-xl">Other services.</h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/services/${item.slug}`}
                  className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/40"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-line text-ink">
                    <ServiceIcon name={item.title} />
                  </span>
                  <span className="mt-6 text-lg tracking-tight">{item.title}</span>
                  <span className="mt-2 text-sm leading-6 text-muted">{item.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
