import Link from "next/link";
import { Headset, MapPin, Truck } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  return (
    <div className="bg-ink-950 text-[13px] text-white/80">
      <div className="container-page flex h-10 items-center justify-between gap-4">
        <p className="flex min-w-0 items-center gap-2">
          <Truck className="size-4 shrink-0 text-lime" aria-hidden />
          <span className="truncate">{siteConfig.announcement}</span>
        </p>
        <nav aria-label="Utility" className="hidden items-center gap-6 md:flex">
          <Link href="/info/track-order" className="flex items-center gap-1.5 transition hover:text-white">
            <MapPin className="size-3.5" aria-hidden /> Track order
          </Link>
          <Link href="/info/help-center" className="flex items-center gap-1.5 transition hover:text-white">
            <Headset className="size-3.5" aria-hidden /> Support
          </Link>
          <Link href="/deals" className="font-semibold text-lime transition hover:brightness-110">
            Today&apos;s deals
          </Link>
        </nav>
      </div>
    </div>
  );
}
