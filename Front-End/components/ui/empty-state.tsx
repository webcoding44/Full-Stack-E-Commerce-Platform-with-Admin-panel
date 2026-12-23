import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  children?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, children, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center rounded-xl border border-dashed border-ink-200 bg-ink-50/60 px-6 py-14 text-center", className)}>
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-brand-50 text-brand-600" aria-hidden>
        {icon}
      </div>
      <h2 className="type-h3 text-xl!">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-500">{description}</p>
      {children ? <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div> : null}
    </div>
  );
}
