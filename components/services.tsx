import type { ProcessItem, ServiceItem } from "@/lib/cms-types";
import Link from "next/link";
import { ServiceIcon } from "./service-icon";
import { Spotlight } from "./spotlight";
import { Workflow } from "./workflow";

export function Services({ services, process }: { services: ServiceItem[]; process: ProcessItem[] }) {
  return (
    <>
      <section id="services" className="section">
        <div className="shell">
          <h2 className="h2 max-w-2xl">What we can help with.</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            Open a page to see how long it takes, what you get, and what we need from you.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <Spotlight key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="flex h-full flex-col p-6 transition-colors hover:bg-surface-2/60"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-line text-ink">
                    <ServiceIcon name={service.title} />
                  </span>
                  <h3 className="mt-8 text-lg tracking-tight">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink">{service.summary}</p>
                  <p className="mt-3 text-sm leading-6 text-muted">{service.detail}</p>
                  <span className="mt-auto pt-5 text-sm text-accent">View service</span>
                </Link>
              </Spotlight>
            ))}
          </div>
        </div>
      </section>
      <Workflow steps={process} />
    </>
  );
}
