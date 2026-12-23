import { BadgeCheck, Check, ChevronDown, RotateCcw, ShieldCheck, ThumbsUp, Truck } from "lucide-react";
import { Rating } from "@/components/ui/rating";
import { formatDate, formatNumber, formatRating } from "@/lib/formatters";
import type { Faq, ProductDetail, Review } from "@/types";

export function ProductDescription({ product }: { product: ProductDetail }) {
  return (
    <section id="description" aria-labelledby="description-title" className="scroll-mt-32">
      <h2 id="description-title" className="type-h2">About this product</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-ink-600">{product.description}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {product.features.map((f) => (
          <li key={f} className="flex gap-3 rounded-xl bg-ink-50 p-4 text-sm leading-snug text-ink-800">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white"><Check className="size-3" aria-hidden /></span>
            {f}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProductSpecs({ product }: { product: ProductDetail }) {
  const rows = [{ label: "Brand", value: product.brand.name }, { label: "SKU", value: product.sku }, ...product.specs];
  return (
    <section id="specs" aria-labelledby="specs-title" className="scroll-mt-32">
      <h2 id="specs-title" className="type-h2">Technical specifications</h2>
      <dl className="mt-5 max-w-3xl divide-y divide-ink-100 overflow-hidden rounded-xl border border-ink-100">
        {rows.map((r, i) => (
          <div key={r.label} className={`grid grid-cols-[1fr_1.4fr] gap-4 px-5 py-3.5 text-sm ${i % 2 === 0 ? "bg-ink-50/70" : "bg-white"}`}>
            <dt className="font-medium text-ink-500">{r.label}</dt>
            <dd className="font-semibold text-ink-900">{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const policies = [
  { icon: Truck, title: "Shipping", text: "Free standard delivery over $100 (3–5 business days). Express delivery in 1–2 business days for $19.99. Orders ship within 24 hours." },
  { icon: RotateCcw, title: "Returns", text: "30-day returns on unused items in original packaging. Prepaid return labels on eligible orders. Refunds within 5–7 business days." },
  { icon: ShieldCheck, title: "Warranty", text: "Sold by an authorised retailer and covered by the official manufacturer's warranty. Contact support to start a claim." },
];

export function ProductPolicies() {
  return (
    <section id="shipping" aria-labelledby="policies-title" className="scroll-mt-32">
      <h2 id="policies-title" className="type-h2">Shipping, returns & warranty</h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {policies.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-xl border border-ink-100 p-5">
            <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-brand-50 text-brand-600"><Icon className="size-5" aria-hidden /></span>
            <h3 className="type-h3">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function distribution(rating: number): number[] {
  const weights = [5, 4, 3, 2, 1].map((k) => Math.exp(-((k - rating) ** 2) / (2 * 0.85 ** 2)));
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => Math.round((w / sum) * 100));
}

export function ProductReviews({ product, reviews }: { product: ProductDetail; reviews: Review[] }) {
  const dist = distribution(product.rating);
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-32">
      <h2 id="reviews-title" className="type-h2">Customer reviews</h2>
      <div className="mt-6 grid gap-8 lg:grid-cols-[300px_1fr]">
        <div className="rounded-xl bg-ink-50 p-6">
          <p className="font-display text-5xl font-bold">{formatRating(product.rating)}</p>
          <Rating value={product.rating} size={18} className="mt-2" />
          <p className="mt-1 text-sm text-ink-500">Based on {formatNumber(product.reviewCount)} ratings</p>
          <ul className="mt-5 space-y-2" aria-label="Rating distribution">
            {[5, 4, 3, 2, 1].map((star, i) => (
              <li key={star} className="flex items-center gap-3 text-xs text-ink-600">
                <span className="w-8 shrink-0">{star} star</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-ink-200"><span className="block h-full rounded-full bg-amber" style={{ width: `${dist[i]}%` }} /></span>
                <span className="w-8 shrink-0 text-right tabular-nums">{dist[i]}%</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="divide-y divide-ink-100">
          {reviews.map((r) => (
            <li key={r.id} className="py-5 first:pt-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Rating value={r.rating} />
                <span className="text-sm font-semibold text-ink-900">{r.title}</span>
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">{r.body}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-500">
                <span className="font-medium text-ink-800">{r.author}</span>
                {r.verified ? <span className="flex items-center gap-1 text-emerald-700"><BadgeCheck className="size-3.5" aria-hidden /> Verified purchase</span> : null}
                <time dateTime={r.date}>{formatDate(r.date)}</time>
                <span className="flex items-center gap-1"><ThumbsUp className="size-3.5" aria-hidden /> {r.helpful} found this helpful</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProductFaqs({ faqs }: { faqs: Faq[] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-32">
      <h2 id="faq-title" className="type-h2">Frequently asked questions</h2>
      <div className="mt-5 max-w-3xl divide-y divide-ink-100 rounded-xl border border-ink-100">
        {faqs.map((f) => (
          <details key={f.question} className="group px-5 py-4">
            <summary className="flex list-none items-center justify-between gap-4 font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
              {f.question}
              <ChevronDown className="size-5 shrink-0 text-ink-400 transition group-open:rotate-180" aria-hidden />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
