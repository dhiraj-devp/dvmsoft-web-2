import type { TestimonialItem } from "@/lib/cms-types";
import { Spotlight } from "./spotlight";

const spans = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5"];

export function Testimonials({ testimonials }: { testimonials: TestimonialItem[] }) {
  return (
    <section id="testimonials" className="section border-t border-line">
      <div className="shell">
        <h2 className="h2 max-w-2xl">What clients say.</h2>
        <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-12">
          {testimonials.map((item, index) => (
            <Spotlight key={item.role} className={spans[index]}>
              <figure className="flex h-full flex-col justify-between p-7 md:p-8">
                <blockquote
                  className={`tracking-tight ${
                    index === 0
                      ? "text-2xl leading-snug md:text-[1.7rem]"
                      : "text-xl leading-snug"
                  }`}
                >
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-10 text-sm text-ink">{item.role}</figcaption>
              </figure>
            </Spotlight>
          ))}
        </div>
      </div>
    </section>
  );
}
