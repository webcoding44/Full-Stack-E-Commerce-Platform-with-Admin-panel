import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const InstagramIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);
export const XIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 4l16 16M20 4L4 20" />
  </svg>
);
export const YoutubeIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" />
  </svg>
);
export const FacebookIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
  </svg>
);

export const socialIcons = { instagram: InstagramIcon, twitter: XIcon, youtube: YoutubeIcon, facebook: FacebookIcon } as const;

/** Simple wordmark badges for accepted payment methods (presentation only). */
export function PaymentBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex h-8 min-w-12 items-center justify-center rounded-md bg-white px-2.5 text-[11px] font-extrabold tracking-wide text-ink-800 shadow-xs ring-1 ring-ink-200" aria-label={label} role="img">
      {label === "Mastercard" ? (
        <span className="flex items-center" aria-hidden>
          <span className="size-4 rounded-full bg-[#eb001b]" />
          <span className="-ml-1.5 size-4 rounded-full bg-[#f79e1b]/90" />
        </span>
      ) : label === "Visa" ? (
        <span className="italic text-[#1a1f71]" aria-hidden>VISA</span>
      ) : label === "PayPal" ? (
        <span className="text-[#003087]" aria-hidden>Pay<span className="text-[#009cde]">Pal</span></span>
      ) : label === "Apple Pay" ? (
        <span aria-hidden> Pay</span>
      ) : (
        <span aria-hidden>{label}</span>
      )}
    </span>
  );
}
