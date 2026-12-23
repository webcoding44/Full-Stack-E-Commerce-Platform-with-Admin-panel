import Link from "next/link";
import { SearchX } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

export function NotFoundView({ title = "We couldn't find that page", description = "The page or product you're looking for may have moved, sold out or never existed." }: { title?: string; description?: string }) {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="mb-6 flex size-20 items-center justify-center rounded-full bg-brand-50 text-brand-600"><SearchX className="size-9" aria-hidden /></span>
      <p className="type-eyebrow mb-3 text-brand-600">Error 404</p>
      <h1 className="type-h1 max-w-lg">{title}</h1>
      <p className="mt-3 max-w-md text-ink-500">{description}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonStyles("primary", "lg")}>Back to home</Link>
        <Link href="/shop" className={buttonStyles("outline", "lg")}>Browse products</Link>
      </div>
    </div>
  );
}
