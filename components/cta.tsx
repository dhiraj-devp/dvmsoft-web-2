import type { CtaContent } from "@/lib/cms-types";

export function Cta({ cta }: { cta: CtaContent }) {
  return (
    <section className="border-y border-line">
      <div className="shell flex flex-col gap-8 py-20 md:flex-row md:items-end md:justify-between md:py-28">
        <div className="max-w-2xl">
          {cta.eyebrow ? <p className="eyebrow">{cta.eyebrow}</p> : null}
          <h2 className="h2">{cta.title}</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted">{cta.lede}</p>
        </div>
        <a href={cta.action.href} className="btn btn-primary">
          {cta.action.label}
        </a>
      </div>
    </section>
  );
}
