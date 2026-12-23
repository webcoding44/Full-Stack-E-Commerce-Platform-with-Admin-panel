import Link from "next/link";
import { BadgeCheck, Headset, RotateCcw, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import { trustBenefits } from "@/data/content";
import { SectionHeading } from "@/components/ui/section-heading";

const icons: Record<string, LucideIcon> = {
  "shield-check": ShieldCheck,
  truck: Truck,
  "rotate-ccw": RotateCcw,
  headset: Headset,
  "badge-check": BadgeCheck,
};

export function TrustBenefits() {
  return (
    <section aria-labelledby="shopping-benefits-title" className="pt-4 lg:pt-8">
      <div className="container-page">
        <div className="reveal">
          <SectionHeading eyebrow="Shop with confidence" title="Shopping benefits" />
        </div>
        <h2 id="shopping-benefits-title" className="sr-only">Shopping benefits</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {trustBenefits.map((b, i) => {
            const Icon = icons[b.icon];
            return (
              <li key={b.title} className={i === 4 ? "col-span-2 md:col-span-1" : undefined}>
                <Link href={b.href} className="group flex h-full flex-col gap-3 rounded-xl border border-ink-100 bg-ink-50/60 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-white hover:shadow-card">
                  <span className="flex size-12 items-center justify-center rounded-full bg-brand-100 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="size-6" strokeWidth={1.7} aria-hidden />
                  </span>
                  <span>
                    <span className="block font-display text-[15px] font-semibold text-ink-900">{b.title}</span>
                    <span className="mt-1 block text-[13px] leading-snug text-ink-500">{b.text}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
