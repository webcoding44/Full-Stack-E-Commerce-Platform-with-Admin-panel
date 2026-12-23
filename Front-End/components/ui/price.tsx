import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface PriceProps {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  tone?: "default" | "inverse";
}

const sizes = { sm: "text-base", md: "text-lg", lg: "text-3xl" };

export function Price({ price, compareAtPrice, size = "md", className, tone = "default" }: PriceProps) {
  const onSale = compareAtPrice !== undefined && compareAtPrice > price;
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-2", className)}>
      <span className={cn("font-display font-bold tracking-tight", sizes[size], onSale ? (tone === "inverse" ? "text-lime" : "text-brand-700") : tone === "inverse" ? "text-white" : "text-ink-900")}>
        {formatCurrency(price)}
      </span>
      {onSale ? (
        <span className={cn("text-sm line-through", tone === "inverse" ? "text-white/50" : "text-ink-400")}>
          <span className="sr-only">Original price </span>
          {formatCurrency(compareAtPrice)}
        </span>
      ) : null}
    </span>
  );
}
