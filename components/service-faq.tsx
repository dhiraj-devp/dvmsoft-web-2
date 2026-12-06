import type { ServiceFaq as FaqItem } from "@/lib/cms-types";

export function ServiceFaq({ items }: { items: FaqItem[] }) {
  return (
    <section className="section border-t border-line">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h2 max-w-md">Common questions.</h2>
        </div>
        <div className="lg:col-span-7">
          {items.map((item) => (
            <details key={item.question} className="faq-item">
              <summary className="faq-summary">{item.question}</summary>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
