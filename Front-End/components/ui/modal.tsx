"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Accessible modal built on the native <dialog> element:
 * focus trapping, Escape-to-close, aria-modal and inert background come for free.
 */
export function Modal({ open, onClose, title, children, className }: ModalProps) {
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
      className="modal m-auto w-full"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {open ? (
        <div className={cn("relative mx-auto max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-4xl overflow-y-auto rounded-xl bg-white shadow-pop", className)}>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-10 flex size-10 items-center justify-center rounded-full bg-white/90 text-ink-700 shadow-card transition hover:bg-ink-100"
            aria-label="Close dialog"
          >
            <X className="size-5" aria-hidden />
          </button>
          {children}
        </div>
      ) : null}
    </dialog>
  );
}
