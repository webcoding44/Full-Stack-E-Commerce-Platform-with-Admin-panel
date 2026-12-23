import { siteConfig } from "@/config/site";

const currency = new Intl.NumberFormat(siteConfig.locale, {
  style: "currency",
  currency: siteConfig.currency,
});

const compact = new Intl.NumberFormat(siteConfig.locale, {
  notation: "compact",
  maximumFractionDigits: 1,
});

const date = new Intl.DateTimeFormat(siteConfig.locale, { dateStyle: "medium", timeZone: "UTC" });

export const formatCurrency = (value: number): string => currency.format(value);
export const formatCompact = (value: number): string => compact.format(value);
export const formatDate = (iso: string): string => date.format(new Date(iso));
export const formatNumber = (value: number): string => new Intl.NumberFormat(siteConfig.locale).format(value);
export const formatRating = (value: number): string => value.toFixed(1);
export const pad2 = (value: number): string => String(value).padStart(2, "0");
export const toCents = (value: number): number => Math.round(value * 100);
