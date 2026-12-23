import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteLogo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label={`${siteConfig.name} — home`}>
      <span className="relative flex size-9 items-center justify-center rounded-md bg-brand-600 shadow-glow transition group-hover:rotate-6" aria-hidden>
        <svg viewBox="0 0 24 24" className="size-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 4v13a3 3 0 003 3h8" />
          <path d="M13 4l4 4-4 4" className="text-lime" stroke="#cbf43e" />
        </svg>
      </span>
      <span className={cn("font-display text-xl font-bold tracking-tight", inverse ? "text-white" : "text-ink-950")}>{siteConfig.name}</span>
    </Link>
  );
}
