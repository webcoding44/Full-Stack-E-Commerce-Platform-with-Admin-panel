import type { ProductSummary } from "@/types";
import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: ProductSummary[];
  className?: string;
  variant?: "default" | "deal";
  priorityCount?: number;
}

export function ProductGrid({ products, className, variant, priorityCount = 0 }: ProductGridProps) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4", className)}>
      {products.map((p, i) => (
        <li key={p.id}>
          <ProductCard product={p} variant={variant} priority={i < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
