"use client";

import { useEffect } from "react";
import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { Button, buttonStyles } from "@/components/ui/button";

export default function StoreError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center" role="alert">
      <span className="mb-6 flex size-20 items-center justify-center rounded-full bg-coral/10 text-coral"><TriangleAlert className="size-9" aria-hidden /></span>
      <h1 className="type-h1 max-w-lg">Something went wrong</h1>
      <p className="mt-3 max-w-md text-ink-500">We hit an unexpected problem loading this page. Your cart and wishlist are safe. Please try again.</p>
      {error.digest ? <p className="mt-2 text-xs text-ink-400">Reference: {error.digest}</p> : null}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={reset}>Try again</Button>
        <Link href="/" className={buttonStyles("outline", "lg")}>Back to home</Link>
      </div>
    </div>
  );
}
