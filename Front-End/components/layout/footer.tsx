import Link from "next/link";
import { PaymentBadge, socialIcons } from "@/components/shared/brand-icons";
import { siteConfig, socialLinks } from "@/config/site";
import { footerColumns } from "@/data/content";
import { categoryRepository } from "@/services/products";
import { SiteLogo } from "./site-logo";

const linkClass = "text-sm text-white/65 transition hover:text-white";
const currentYear = new Date().getFullYear();

export async function Footer() {
  const categories = await categoryRepository.list();

  return (
    <footer className="mt-10 bg-ink-950 text-white">
      <div className="container-page grid gap-10 pb-10 pt-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SiteLogo inverse />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">{siteConfig.description}</p>
          <ul className="mt-5 flex gap-2" aria-label="Social media">
            {socialLinks.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex size-10 items-center justify-center rounded-full bg-white/8 text-white/80 transition hover:bg-brand-600 hover:text-white">
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Shop categories" className="lg:col-span-3">
          <h2 className="type-eyebrow mb-4 text-lime">Shop</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 lg:grid-cols-1">
            {categories.slice(0, 7).map((c) => (
              <li key={c.slug}><Link href={`/categories/${c.slug}`} className={linkClass}>{c.name}</Link></li>
            ))}
            <li><Link href="/categories" className="text-sm font-semibold text-white transition hover:text-lime">All categories →</Link></li>
          </ul>
        </nav>

        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
            <h2 className="type-eyebrow mb-4 text-lime">{col.title}</h2>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-5 py-6 md:flex-row">
          <p className="text-sm text-white/55">© {currentYear} {siteConfig.name}. All rights reserved. Demo storefront — products are for illustration.</p>
          <div className="flex flex-wrap items-center justify-center gap-2" aria-label="Accepted payment methods">
            <span className="mr-1 text-xs text-white/55">We accept</span>
            {["Visa", "Mastercard", "PayPal", "Apple Pay"].map((p) => <PaymentBadge key={p} label={p} />)}
          </div>
        </div>
      </div>
    </footer>
  );
}
