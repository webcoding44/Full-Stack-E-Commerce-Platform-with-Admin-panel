import type { ProductQuery, SortKey } from "@/types";
import { toArray } from "@/lib/utils";

export type RawSearchParams = Record<string, string | string[] | undefined>;

const SORTS: SortKey[] = ["relevance", "featured", "newest", "best-selling", "top-rated", "price-asc", "price-desc"];
const ATTR_PREFIX = "attr.";

const list = (value: string | string[] | undefined): string[] =>
  toArray(value)
    .flatMap((v) => v.split(","))
    .map((v) => v.trim())
    .filter(Boolean);

const num = (value: string | string[] | undefined): number | undefined => {
  const raw = toArray(value)[0];
  if (raw === undefined || raw === "") return undefined;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
};

/** Parses (and sanitises) untrusted URL parameters into a typed query. */
export function parseListingParams(params: RawSearchParams): ProductQuery {
  const attributes: Record<string, string[]> = {};
  for (const [key, value] of Object.entries(params)) {
    if (key.startsWith(ATTR_PREFIX)) {
      const values = list(value);
      if (values.length) attributes[key.slice(ATTR_PREFIX.length)] = values;
    }
  }
  const sortRaw = toArray(params.sort)[0] as SortKey | undefined;
  const page = num(params.page);

  return {
    q: toArray(params.q)[0]?.slice(0, 80),
    brands: list(params.brand),
    colors: list(params.color),
    sizes: list(params.size),
    minPrice: num(params.min),
    maxPrice: num(params.max),
    minRating: num(params.rating),
    inStockOnly: toArray(params.stock)[0] === "1",
    onSale: toArray(params.sale)[0] === "1",
    attributes,
    sort: sortRaw && SORTS.includes(sortRaw) ? sortRaw : undefined,
    page: page && page >= 1 ? Math.floor(page) : 1,
  };
}

export const ATTRIBUTE_PARAM_PREFIX = ATTR_PREFIX;
