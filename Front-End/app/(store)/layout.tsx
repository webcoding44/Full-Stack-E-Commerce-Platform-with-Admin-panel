import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { QuickViewModal } from "@/components/products/quick-view-modal";
import { Toaster } from "@/components/ui/toaster";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="min-h-[60vh]">
        {children}
      </main>
      <Footer />
      <QuickViewModal />
      <Toaster />
    </>
  );
}
