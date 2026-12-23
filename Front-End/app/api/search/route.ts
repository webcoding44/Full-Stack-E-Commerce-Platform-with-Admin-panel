import { NextResponse } from "next/server";
import { productRepository } from "@/services/products";

export async function GET(request: Request) {
  const q = (new URL(request.url).searchParams.get("q") ?? "").trim().slice(0, 80);
  if (q.length < 2) return NextResponse.json({ products: [], categories: [] });
  const result = await productRepository.suggest(q, 6);
  return NextResponse.json(result, { headers: { "Cache-Control": "public, max-age=30" } });
}
