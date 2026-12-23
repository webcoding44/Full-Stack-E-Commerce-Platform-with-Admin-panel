import { NextResponse } from "next/server";
import { productRepository } from "@/services/products";

/** GET /api/products?ids=a,b,c — resolves product summaries (wishlist, recently viewed). */
export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("ids") ?? "";
  const ids = [...new Set(raw.split(",").map((s) => s.trim()).filter(Boolean))].slice(0, 50);
  const products = await productRepository.getSummariesByIds(ids);
  return NextResponse.json({ products });
}
