import { Quote, Smile, Star, Store } from "lucide-react";
import { Rating } from "@/components/ui/rating";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/content";

const stats = [
  { icon: Smile, value: "10K+", label: "Happy customers" },
  { icon: Store, value: "500+", label: "Top brands" },
  { icon: Star, value: "99%", label: "Satisfaction rate" },
];

export function Testimonials() {
  return (
    <section className="section-y pt-0 lg:pt-4" aria-labelledby="testimonials-title">
      <div className="container-page">
        <div className="reveal">
          <SectionHeading eyebrow="Loved by shoppers" title="What our customers say" />
        </div>
        <h2 id="testimonials-title" className="sr-only">Customer testimonials</h2>
        <div className="grid gap-5 lg:grid-cols-12">
          <ul className="scrollbar-none -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:col-span-9 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
            {testimonials.slice(0, 3).map((t, i) => (
              <li key={t.name} className={`w-[300px] shrink-0 snap-start lg:w-auto ${i === 1 ? "lg:mt-6" : ""}`}>
                <figure className="flex h-full flex-col rounded-xl border border-ink-100 bg-white p-6 shadow-card">
                  <Quote className="size-8 fill-brand-100 text-brand-200" aria-hidden />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-700">{t.quote}</blockquote>
                  <Rating value={t.rating} size={16} className="mt-5" />
                  <figcaption className="mt-4 flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-full bg-brand-600 font-display font-bold text-white" aria-hidden>
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-ink-900">{t.name}</span>
                      <span className="block text-xs text-ink-500">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-3 gap-3 lg:col-span-3 lg:grid-cols-1">
            {stats.map(({ icon: Icon, value, label }) => (
              <li key={label} className="flex flex-col items-center justify-center gap-1 rounded-xl bg-brand-50 p-4 text-center lg:flex-row lg:justify-start lg:gap-4 lg:p-5 lg:text-left">
                <span className="flex size-11 items-center justify-center rounded-full bg-white text-brand-600 shadow-xs"><Icon className="size-5" aria-hidden /></span>
                <span>
                  <span className="block font-display text-2xl font-bold text-ink-950">{value}</span>
                  <span className="block text-xs text-ink-600">{label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
