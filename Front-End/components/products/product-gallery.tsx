"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  name: string;
  discountPercent: number;
  isNew: boolean;
}

export function ProductGallery({ images, name, discountPercent, isNew }: ProductGalleryProps) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const go = (delta: number) => setIndex((i) => (i + delta + images.length) % images.length);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  };

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4" role="group" aria-roledescription="gallery" aria-label={`${name} images`}>
      <ul className="flex gap-2.5 overflow-x-auto sm:flex-col sm:overflow-visible">
        {images.map((src, i) => (
          <li key={src} className="shrink-0">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-current={i === index}
              className={cn("relative block size-[72px] overflow-hidden rounded-lg border-2 bg-ink-50 transition sm:size-20", i === index ? "border-brand-600" : "border-transparent opacity-70 hover:opacity-100")}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>

      <div
        className="group relative aspect-square flex-1 cursor-zoom-in overflow-hidden rounded-xl bg-ink-50"
        onMouseMove={onMove}
        onMouseLeave={() => setZoom(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
      >
        <Image
          key={images[index]}
          src={images[index]}
          alt={`${name} — view ${index + 1}`}
          fill
          priority={index === 0}
          sizes="(min-width:1024px) 45vw, 100vw"
          className="object-cover transition-transform duration-300 ease-out"
          style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
        />
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {discountPercent > 0 ? <Badge tone="sale">-{discountPercent}%</Badge> : null}
          {isNew ? <Badge tone="new">NEW</Badge> : null}
        </div>
        {images.length > 1 ? (
          <>
            <button type="button" onClick={() => go(-1)} className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-card transition hover:bg-white sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100" aria-label="Previous image">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-card transition hover:bg-white sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100" aria-label="Next image">
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
