"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import { useUiStore, type Toast } from "@/store/ui-store";
import { cn } from "@/lib/utils";

const icons = { success: CircleCheck, info: Info, error: CircleAlert };
const tones = { success: "text-mint", info: "text-brand-600", error: "text-coral" };

function ToastItem({ toast }: { toast: Toast }) {
  const dismiss = useUiStore((s) => s.dismissToast);
  useEffect(() => {
    const id = window.setTimeout(() => dismiss(toast.id), toast.tone === "error" ? 6000 : 4200);
    return () => window.clearTimeout(id);
  }, [toast.id, toast.tone, dismiss]);

  const Icon = icons[toast.tone];
  return (
    <div className="animate-toast-in pointer-events-auto flex w-full items-center gap-3 rounded-lg border border-ink-100 bg-white p-3 shadow-pop" role={toast.tone === "error" ? "alert" : "status"}>
      {toast.image ? (
        <Image src={toast.image} alt="" width={48} height={48} className="size-12 shrink-0 rounded-md object-cover" />
      ) : (
        <Icon className={cn("ml-1 size-6 shrink-0", tones[toast.tone])} aria-hidden />
      )}
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-900">
          {toast.image ? <CircleCheck className="size-4 text-mint" aria-hidden /> : null}
          {toast.title}
        </p>
        {toast.description ? <p className="truncate text-xs text-ink-500">{toast.description}</p> : null}
      </div>
      {toast.action ? (
        <Link href={toast.action.href} onClick={() => dismiss(toast.id)} className="shrink-0 rounded-md bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-100">
          {toast.action.label}
        </Link>
      ) : null}
      <button type="button" onClick={() => dismiss(toast.id)} className="shrink-0 rounded p-1 text-ink-400 hover:text-ink-900" aria-label="Dismiss notification">
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}

export function Toaster() {
  const toasts = useUiStore((s) => s.toasts);
  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-[100] mx-auto flex max-w-md flex-col gap-2 sm:left-auto sm:right-5 sm:bottom-5 sm:mx-0" aria-live="polite">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </div>
  );
}
