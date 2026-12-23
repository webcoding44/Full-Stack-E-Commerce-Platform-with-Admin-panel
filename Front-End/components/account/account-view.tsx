"use client";

import { useState } from "react";
import { Heart, MapPin, PackageOpen, Settings, ShieldAlert, User } from "lucide-react";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";
import { AddressesTab, OrdersTab, ProfileTab, SettingsTab, WishlistTab } from "./account-tabs";

const tabs = [
  { id: "profile", label: "Profile", icon: User, Panel: ProfileTab },
  { id: "orders", label: "Orders", icon: PackageOpen, Panel: OrdersTab },
  { id: "addresses", label: "Addresses", icon: MapPin, Panel: AddressesTab },
  { id: "wishlist", label: "Wishlist", icon: Heart, Panel: WishlistTab },
  { id: "settings", label: "Settings", icon: Settings, Panel: SettingsTab },
] as const;

export function AccountView() {
  const hydrated = useHydrated();
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("profile");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div>
      <div role="note" className="mb-8 flex gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-brand-950">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden />
        <p><strong>Sign-in isn&apos;t connected yet.</strong> This area is a foundation for a future authenticated account. Everything below is stored only in this browser — never enter sensitive information.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <div role="tablist" aria-label="Account sections" aria-orientation="vertical" className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              id={`tab-${id}`}
              aria-selected={active === id}
              aria-controls={`panel-${id}`}
              onClick={() => setActive(id)}
              className={cn("flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition", active === id ? "bg-brand-600 text-white shadow-glow" : "bg-ink-50 text-ink-700 hover:bg-ink-100")}
            >
              <Icon className="size-4" aria-hidden /> {label}
            </button>
          ))}
        </div>
        <section role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`} className="min-w-0">
          <h2 className="type-h2 mb-6">{current.label}</h2>
          {hydrated ? <current.Panel /> : <div className="skeleton h-64 rounded-xl" aria-busy="true" />}
        </section>
      </div>
    </div>
  );
}
