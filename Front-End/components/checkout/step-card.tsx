import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepCardProps {
  number: number;
  title: string;
  state: "active" | "done" | "locked";
  summary?: string;
  onEdit?: () => void;
  children: ReactNode;
}

export function StepCard({ number, title, state, summary, onEdit, children }: StepCardProps) {
  return (
    <section aria-labelledby={`step-${number}-title`} className={cn("rounded-xl border bg-white transition", state === "active" ? "border-brand-300 shadow-card" : "border-ink-100", state === "locked" && "opacity-60")}>
      <header className="flex items-center gap-4 p-5 sm:px-6">
        <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold", state === "done" ? "bg-mint text-white" : state === "active" ? "bg-brand-600 text-white" : "bg-ink-100 text-ink-500")} aria-hidden>
          {state === "done" ? <Check className="size-4" /> : number}
        </span>
        <div className="min-w-0 flex-1">
          <h2 id={`step-${number}-title`} className="type-h3">{title}</h2>
          {state === "done" && summary ? <p className="truncate text-sm text-ink-500">{summary}</p> : null}
        </div>
        {state === "done" && onEdit ? (
          <button type="button" onClick={onEdit} className="text-sm font-semibold text-brand-700 hover:underline" aria-label={`Edit ${title}`}>Edit</button>
        ) : null}
      </header>
      {state === "active" ? <div className="border-t border-ink-100 p-5 sm:p-6">{children}</div> : null}
    </section>
  );
}
