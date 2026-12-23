import { commerceConfig } from "@/config/site";
import { stockStatus } from "@/features/products/pricing";
import { cn } from "@/lib/utils";

export function StockStatus({ stock, className }: { stock: number; className?: string }) {
  const status = stockStatus(stock, commerceConfig.lowStockThreshold);
  const copy = {
    in: { text: "In stock", dot: "bg-mint", color: "text-emerald-700" },
    low: { text: `Only ${stock} left`, dot: "bg-amber", color: "text-amber-800" },
    out: { text: "Out of stock", dot: "bg-coral", color: "text-coral" },
  }[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-semibold", copy.color, className)}>
      <span className={cn("size-2 rounded-full", copy.dot)} aria-hidden />
      {copy.text}
    </span>
  );
}
