"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { CategoryIcon } from "@/components/shared/category-icon";
import { mainNavLinks } from "@/config/site";
import { cn } from "@/lib/utils";
import type { CategoryWithCount, Collection } from "@/types";

interface MainNavProps {
  categories: CategoryWithCount[];
  collections: Collection[];
  promo: { image: string; title: string; text: string; href: string };
}

export function MainNav({ categories, collections, promo }: MainNavProps) {
  const pathname = usePathname();
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu whenever the route changes (derived state, no effect needed).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  const hoverOpen = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const hoverClose = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 140);
  };

  const linkClass = "relative rounded-md px-3.5 py-2 text-sm font-semibold text-ink-800 transition hover:bg-ink-100 hover:text-ink-950";

  return (
    <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
      <div ref={wrapRef} onMouseEnter={hoverOpen} onMouseLeave={hoverClose} onBlur={(e) => !wrapRef.current?.contains(e.relatedTarget as Node) && setOpen(false)}>
        <button
          type="button"
          className={cn(linkClass, "flex items-center gap-1.5", open && "bg-ink-100")}
          aria-expanded={open}
          aria-controls={panelId}
          aria-haspopup="true"
          onClick={() => setOpen((v) => !v)}
        >
          Category
          <ChevronDown className={cn("size-4 transition-transform duration-200", open && "rotate-180")} aria-hidden />
        </button>

        <div
          id={panelId}
          className={cn(
            "absolute inset-x-0 top-full z-40 border-t border-ink-100 bg-white shadow-pop transition duration-200",
            open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
          )}
        >
          <div className="container-page grid grid-cols-12 gap-8 py-8">
            <div className="col-span-7 xl:col-span-6">
              <p className="type-eyebrow mb-4 text-ink-400">Shop by category</p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-1 xl:grid-cols-3">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/categories/${c.slug}`} className="group flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-brand-50" tabIndex={open ? 0 : -1}>
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-ink-50 text-ink-700 transition group-hover:bg-brand-600 group-hover:text-white">
                        <CategoryIcon name={c.icon} className="size-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-ink-900">{c.name}</span>
                        <span className="block text-xs text-ink-400">{c.productCount} products</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-5 xl:col-span-3">
              <p className="type-eyebrow mb-4 text-ink-400">Featured collections</p>
              <ul className="space-y-1">
                {collections.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/collections/${c.slug}`} className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition hover:bg-ink-50" tabIndex={open ? 0 : -1}>
                      <span>
                        <span className="block font-semibold text-ink-900">{c.title}</span>
                        <span className="block text-xs text-ink-500">{c.tagline}</span>
                      </span>
                      <ArrowRight className="size-4 text-ink-300 transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/shop" className="mt-3 inline-flex items-center gap-1.5 px-3 text-sm font-semibold text-brand-700 hover:text-brand-900" tabIndex={open ? 0 : -1}>
                Browse all products <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>

            <Link href={promo.href} className="group relative col-span-3 hidden overflow-hidden rounded-xl bg-ink-950 xl:block" tabIndex={open ? 0 : -1}>
              <Image src={promo.image} alt="" fill sizes="320px" className="object-cover opacity-70 transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
              <div className="relative flex h-full min-h-64 flex-col justify-end p-5 text-white">
                <span className="type-eyebrow mb-2 text-lime">Limited offer</span>
                <p className="type-h3 text-xl!">{promo.title}</p>
                <p className="mt-1 text-sm text-white/70">{promo.text}</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {mainNavLinks.map((link) => (
        <Link key={link.href} href={link.href} className={cn(linkClass, "highlight" in link && link.highlight && "text-coral hover:text-coral", pathname === link.href && "bg-ink-100")}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
