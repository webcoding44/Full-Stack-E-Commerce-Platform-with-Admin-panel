import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  href?: string;
  linkLabel?: string;
  as?: "h1" | "h2";
  tone?: "default" | "inverse";
  children?: ReactNode;
  className?: string;
}

export function SectionHeading({ title, eyebrow, href, linkLabel = "View all", as: Tag = "h2", tone = "default", children, className }: SectionHeadingProps) {
  const inverse = tone === "inverse";
  return (
    <div className={cn("mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 lg:mb-8", className)}>
      <div>
        {eyebrow ? <p className={cn("type-eyebrow mb-2.5", inverse ? "text-lime" : "text-brand-600")}>{eyebrow}</p> : null}
        <Tag className={cn("type-h2", inverse && "text-white")}>{title}</Tag>
      </div>
      <div className="flex items-center gap-4">
        {children}
        {href ? (
          <Link
            href={href}
            className={cn("group inline-flex items-center gap-1.5 text-sm font-semibold transition", inverse ? "text-white hover:text-lime" : "text-brand-700 hover:text-brand-900")}
          >
            {linkLabel}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
