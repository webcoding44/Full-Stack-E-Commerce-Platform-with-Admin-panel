import type { RawSearchParams } from "./query";

/** Builds a URL while preserving existing search params. `undefined` removes a key. */
export function buildHref(basePath: string, params: RawSearchParams, overrides: Record<string, string | undefined> = {}): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries({ ...params, ...overrides })) {
    if (value === undefined) continue;
    for (const v of Array.isArray(value) ? value : [value]) search.append(key, v);
  }
  const qs = search.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}
