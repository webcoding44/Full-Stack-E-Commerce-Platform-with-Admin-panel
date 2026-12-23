import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: (props: { id: string; "aria-invalid": "true" | "false"; "aria-describedby": string }) => ReactNode;
}

/** Accessible label + control + error wiring. Controls are rendered via a render-prop. */
export function FormField({ id, label, error, hint, className, children }: FormFieldProps) {
  const describedBy = `${id}-msg`;
  return (
    <div className={cn(className)}>
      <label htmlFor={id} className="field-label">{label}</label>
      {children({ id, "aria-invalid": error ? "true" : "false", "aria-describedby": describedBy })}
      <p id={describedBy} role={error ? "alert" : undefined} className={error ? "field-error" : hint ? "mt-1.5 text-xs text-ink-400" : "sr-only"}>
        {error ?? hint ?? ""}
      </p>
    </div>
  );
}
