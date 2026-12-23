"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

/** Side drawer on native <dialog> (focus trap + Escape handled by the browser). */
export function Drawer({ open, onClose, title, children, className }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className="modal drawer m-0 mr-auto h-dvh max-h-dvh w-full max-w-[22rem]"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {open ? (
        <div className={cn("flex h-dvh w-[min(22rem,100vw)] flex-col bg-white shadow-pop", className)}>
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
            <p className="type-h3">{title}</p>
            <button type="button" onClick={onClose} className="flex size-10 items-center justify-center rounded-full text-ink-700 hover:bg-ink-100" aria-label={`Close ${title}`}>
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        </div>
      ) : null}
    </dialog>
  );
}
