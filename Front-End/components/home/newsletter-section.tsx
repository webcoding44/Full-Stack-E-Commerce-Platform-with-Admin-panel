import { Mail } from "lucide-react";
import { NewsletterForm } from "@/components/forms/newsletter-form";

export function NewsletterSection() {
  return (
    <section className="pb-10 lg:pb-16" aria-labelledby="newsletter-title">
      <div className="container-page">
        <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-2xl bg-ink-950 p-8 text-white sm:p-12 lg:grid-cols-[1fr_auto]">
          <div className="pointer-events-none absolute -left-20 bottom-[-40%] -z-10 size-96 rounded-full bg-brand-600/40 blur-3xl" aria-hidden />
          <div>
            <p className="type-eyebrow mb-3 flex items-center gap-2 text-lime"><Mail className="size-4" aria-hidden /> Join Lumora Club</p>
            <h2 id="newsletter-title" className="type-h1 max-w-lg">Get 10% off and first access to drops</h2>
            <p className="mt-3 max-w-md text-white/70">Exclusive offers, new arrivals and curated picks, straight to your inbox once a week.</p>
          </div>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
