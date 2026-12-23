"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, ShoppingBag, User } from "lucide-react";
import { CategoryIcon } from "@/components/shared/category-icon";
import { Drawer } from "@/components/ui/drawer";
import { mainNavLinks } from "@/config/site";
import type { CategoryWithCount, Collection } from "@/types";

export function MobileNav({ categories, collections }: { categories: CategoryWithCount[]; collections: Collection[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const row = "flex items-center gap-3 rounded-lg px-3 py-3 text-[15px] font-medium text-ink-900 transition hover:bg-ink-50";

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="flex size-11 items-center justify-center rounded-full text-ink-900 transition hover:bg-ink-100 lg:hidden" aria-label="Open menu" aria-haspopup="dialog">
        <Menu className="size-6" aria-hidden />
      </button>
      <Drawer open={open} onClose={close} title="Menu">
        <nav aria-label="Mobile" className="space-y-6 p-3 pb-10">
          <ul>
            {mainNavLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close} className={row}>{l.label}</Link>
              </li>
            ))}
            <li><Link href="/shop" onClick={close} className={row}>All products</Link></li>
          </ul>

          <div>
            <p className="type-eyebrow px-3 pb-2 text-ink-400">Categories</p>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/categories/${c.slug}`} onClick={close} className={row}>
                    <span className="flex size-8 items-center justify-center rounded-md bg-brand-50 text-brand-600"><CategoryIcon name={c.icon} className="size-4" /></span>
                    <span className="flex-1">{c.name}</span>
                    <span className="text-xs text-ink-400">{c.productCount}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="type-eyebrow px-3 pb-2 text-ink-400">Collections</p>
            <ul>
              {collections.map((c) => (
                <li key={c.slug}><Link href={`/collections/${c.slug}`} onClick={close} className={row}>{c.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-ink-100 pt-4">
            {[
              { href: "/account", label: "Account", icon: User },
              { href: "/wishlist", label: "Wishlist", icon: Heart },
              { href: "/cart", label: "Cart", icon: ShoppingBag },
            ].map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} onClick={close} className="flex flex-col items-center gap-1.5 rounded-lg bg-ink-50 py-3 text-xs font-semibold text-ink-800 hover:bg-brand-50">
                <Icon className="size-5" aria-hidden /> {label}
              </Link>
            ))}
          </div>
        </nav>
      </Drawer>
    </>
  );
}
