import { Star } from "lucide-react";
import { formatNumber, formatRating } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface RatingProps {
  value: number;
  count?: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}

export function Rating({ value, count, size = 14, showValue = false, className }: RatingProps) {
  const percent = Math.max(0, Math.min(100, (value / 5) * 100));
  const label = `Rated ${formatRating(value)} out of 5${count !== undefined ? ` from ${formatNumber(count)} reviews` : ""}`;
  const stars = (fill: boolean) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star key={i} width={size} height={size} className="shrink-0" fill={fill ? "currentColor" : "none"} strokeWidth={fill ? 0 : 1.5} aria-hidden />
    ));

  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs text-ink-500", className)}>
      <span role="img" aria-label={label} className="relative inline-flex text-ink-300">
        <span className="inline-flex">{stars(false)}</span>
        <span className="absolute inset-0 inline-flex overflow-hidden text-amber" style={{ width: `${percent}%` }}>
          {stars(true)}
        </span>
      </span>
      {showValue ? <span className="font-semibold text-ink-900">{formatRating(value)}</span> : null}
      {count !== undefined ? <span aria-hidden>({formatNumber(count)})</span> : null}
    </span>
  );
}
