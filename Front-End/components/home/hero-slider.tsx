"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, Check, Pause, Play, Sparkles } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import type { HeroSlide } from "@/data/content";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { pad2 } from "@/lib/formatters";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const AUTOPLAY_MS = 7000;

/** Collects the animatable parts of one slide (read-only DOM queries on React-owned nodes). */
function partsOf(slide: HTMLElement) {
  return {
    bg: slide.querySelector<HTMLElement>('[data-hero="bg"]'),
    image: slide.querySelector<HTMLElement>('[data-hero="image"]'),
    words: Array.from(slide.querySelectorAll<HTMLElement>('[data-hero="word"]')),
    fades: Array.from(slide.querySelectorAll<HTMLElement>('[data-hero="fade"]')),
    deco: Array.from(slide.querySelectorAll<HTMLElement>('[data-hero="deco"]')),
  };
}

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const rootRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const currentRef = useRef(0);

  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [engaged, setEngaged] = useState(false); // hover / keyboard focus pauses autoplay
  const reducedMotion = usePrefersReducedMotion();
  const { contextSafe } = useGSAP({ scope: rootRef });

  const count = slides.length;
  const autoplay = !reducedMotion && !userPaused && count > 1;

  useEffect(
    () => () => {
      timelineRef.current?.kill();
    },
    [],
  );

  // Refs are only read inside click/animation handlers, never during render.
  // eslint-disable-next-line react-hooks/refs
  const goTo = contextSafe((target: number, direction: 1 | -1) => {
    // Rapid clicks: settle any running transition instantly so timelines never overlap.
    if (timelineRef.current) {
      timelineRef.current.progress(1).kill();
      timelineRef.current = null;
    }
    const from = currentRef.current;
    const outEl = slideRefs.current[from];
    const inEl = slideRefs.current[target];
    if (target === from || !outEl || !inEl) return;

    currentRef.current = target;
    setActive(target);

    const o = partsOf(outEl);
    const i = partsOf(inEl);
    const d = direction;

    if (reducedMotion) {
      gsap.set([i.bg, i.image, ...i.words, ...i.fades, ...i.deco], { clearProps: "all" });
      gsap.set(outEl, { autoAlpha: 0, zIndex: 0 });
      gsap.set(inEl, { autoAlpha: 1, zIndex: 1 });
      return;
    }

    // Starting state for the incoming slide.
    gsap.set(inEl, { autoAlpha: 1, zIndex: 2 });
    gsap.set(outEl, { zIndex: 1 });
    gsap.set(i.bg, { autoAlpha: 0, scale: 1.14, xPercent: 6 * d });
    gsap.set(i.image, { autoAlpha: 0, xPercent: 14 * d, scale: 0.86, rotate: 5 * d });
    gsap.set(i.words, { yPercent: 118, rotate: 5 * d });
    gsap.set(i.fades, { autoAlpha: 0, y: 28 });
    gsap.set(i.deco, { autoAlpha: 0, scale: 0.4, rotate: -25 * d });

    const tl = gsap.timeline({
      defaults: { overwrite: "auto" },
      onComplete: () => {
        gsap.set(outEl, { autoAlpha: 0, zIndex: 0 });
        timelineRef.current = null;
      },
    });

    tl
      // — outgoing slide —
      .to(o.words, { yPercent: -118, rotate: -4 * d, duration: 0.55, ease: "power3.in", stagger: 0.05 }, 0)
      .to(o.fades, { autoAlpha: 0, y: -18, duration: 0.4, ease: "power2.in", stagger: 0.04 }, 0)
      .to(o.image, { xPercent: -16 * d, scale: 0.9, rotate: -5 * d, autoAlpha: 0, duration: 0.85, ease: "power3.inOut" }, 0.05)
      .to(o.deco, { autoAlpha: 0, scale: 1.5, rotate: 20 * d, duration: 0.6, ease: "power2.in" }, 0)
      .to(o.bg, { scale: 1.06, xPercent: -4 * d, duration: 0.9, ease: "power2.inOut" }, 0.1)
      // — incoming slide —
      .to(i.bg, { autoAlpha: 1, scale: 1, xPercent: 0, duration: 1, ease: "power2.out" }, 0.15)
      .to(i.image, { autoAlpha: 1, xPercent: 0, scale: 1, rotate: 0, duration: 1.15, ease: "expo.out" }, 0.4)
      .to(i.words, { yPercent: 0, rotate: 0, duration: 0.95, ease: "power4.out", stagger: 0.08 }, 0.5)
      .to(i.deco, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.9, ease: "back.out(1.8)", stagger: 0.1 }, 0.65)
      .to(i.fades, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.07 }, 0.8);

    timelineRef.current = tl;
  });

  const next = () => goTo((currentRef.current + 1) % count, 1);
  const prev = () => goTo((currentRef.current - 1 + count) % count, -1);
  const jump = (index: number) => goTo(index, index > currentRef.current ? 1 : -1);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const activeTone = slides[active]?.tone ?? "dark";
  const arrow = "absolute top-[23%] z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink-950 shadow-pop transition hover:scale-105 hover:bg-lime active:scale-95 md:top-1/2 md:size-12";

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="Featured promotions"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
      className="relative isolate h-[690px] overflow-hidden rounded-2xl bg-ink-950 sm:h-[640px] lg:h-[620px]"
    >
      <div aria-live={autoplay && !engaged ? "off" : "polite"}>
        {slides.map((slide, index) => {
          const dark = slide.tone === "dark";
          return (
            <div
              key={slide.id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${slide.headline.join(" ")}`}
              inert={index !== active}
              className="absolute inset-0"
              style={{ visibility: index === 0 ? "visible" : "hidden", zIndex: index === 0 ? 1 : 0 }}
            >
              <div data-hero="bg" className="absolute inset-0 will-change-transform" style={{ background: slide.background }} />

              {/* Decorative visuals */}
              <div data-hero="deco" aria-hidden className="pointer-events-none absolute -right-24 top-1/4 hidden size-[520px] rounded-full opacity-40 blur-3xl md:block" style={{ background: slide.accent }} />
              <div data-hero="deco" aria-hidden className={cn("pointer-events-none absolute right-[8%] top-[12%] hidden size-72 rounded-full border-2 md:block lg:size-96", dark ? "border-white/15" : "border-brand-600/20")} />

              <div data-hero="image" className="hero-mask absolute inset-x-0 top-0 h-[46%] will-change-transform md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[64%]">
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 768px) 64vw, 100vw"
                  className="object-cover object-[70%_center] md:object-right"
                />
              </div>

              <div data-hero="deco" className="absolute right-4 top-[calc(46%-3.75rem)] z-10 flex items-center gap-3 rounded-lg border border-white/30 bg-white/80 py-2.5 pl-3 pr-4 shadow-pop backdrop-blur-md md:bottom-24 md:right-10 md:top-auto">
                <span className="flex size-9 items-center justify-center rounded-md bg-brand-600 text-white">
                  <Sparkles className="size-[18px]" aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs font-medium text-ink-500">{slide.chip.label}</span>
                  <span className="block font-display text-sm font-bold text-ink-950">{slide.chip.value}</span>
                </span>
              </div>

              <div className={cn("relative z-10 flex h-full max-w-[680px] flex-col justify-end px-6 pb-20 sm:px-10 md:justify-center md:pb-10 lg:px-16", dark ? "text-white" : "text-ink-950")}>
                <span data-hero="fade" className={cn("mb-4 inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide md:mb-6", dark ? "bg-white/12 text-white ring-1 ring-white/20" : "bg-brand-600 text-white")}>
                  <span className="size-1.5 rounded-full bg-lime" aria-hidden />
                  {slide.badge}
                </span>

                <h2 className="font-display text-[2.5rem] font-bold leading-[1] tracking-[-0.035em] sm:text-5xl md:text-6xl lg:text-7xl">
                  {slide.headline.map((line) => (
                    <span key={line} className="block">
                      {line.split(" ").map((word, w) => (
                        <span key={`${word}-${w}`} className="inline-block overflow-hidden pb-[0.12em] align-top">
                          <span data-hero="word" className="inline-block will-change-transform">
                            {word}
                            {"\u00a0"}
                          </span>
                        </span>
                      ))}
                    </span>
                  ))}
                </h2>

                <p data-hero="fade" className={cn("mt-4 max-w-md text-sm leading-relaxed sm:text-base md:mt-6", dark ? "text-white/75" : "text-ink-700")}>
                  {slide.description}
                </p>

                <div data-hero="fade" className="mt-5 flex flex-wrap items-center gap-3 md:mt-8">
                  <Link href={slide.cta.href} className={buttonStyles(dark ? "lime" : "primary", "lg")}>
                    {slide.cta.label}
                    <ArrowRight className="size-5" aria-hidden />
                  </Link>
                  <Link href={slide.secondary.href} className={cn("rounded-md px-3 py-3 text-sm font-semibold underline-offset-4 transition hover:underline", dark ? "text-white" : "text-ink-900")}>
                    {slide.secondary.label}
                  </Link>
                </div>

                <ul data-hero="fade" className={cn("mt-8 hidden flex-wrap gap-x-6 gap-y-2 text-xs font-medium md:flex", dark ? "text-white/70" : "text-ink-600")}>
                  {slide.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-1.5">
                      <Check className="size-3.5 text-mint" aria-hidden /> {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <button type="button" onClick={prev} className={cn(arrow, "left-3 md:left-5")} aria-label="Previous slide">
        <ArrowLeft className="size-5" aria-hidden />
      </button>
      <button type="button" onClick={next} className={cn(arrow, "right-3 md:right-5")} aria-label="Next slide">
        <ArrowRight className="size-5" aria-hidden />
      </button>

      <div className={cn("absolute inset-x-0 bottom-5 z-20 flex items-center justify-center gap-4 px-6 md:inset-x-auto md:right-10 md:justify-end", activeTone === "dark" ? "text-white" : "text-ink-950")}>
        <span className="font-display text-sm font-semibold tabular-nums" aria-hidden>
          {pad2(active + 1)}
        </span>
        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button key={slide.id} type="button" onClick={() => jump(index)} aria-label={`Go to slide ${index + 1}`} aria-current={index === active} className="group flex h-6 items-center">
              <span className="relative block h-1 w-9 overflow-hidden rounded-full bg-current/25 transition-all group-hover:bg-current/40 sm:w-12">
                {index === active ? (
                  autoplay ? (
                    <span
                      key={`${active}-${userPaused}`}
                      className="absolute inset-0 origin-left rounded-full bg-lime"
                      style={{ animation: `hero-progress ${AUTOPLAY_MS}ms linear forwards`, animationPlayState: engaged ? "paused" : "running" }}
                      onAnimationEnd={(e) => e.target === e.currentTarget && next()}
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-full bg-lime" />
                  )
                ) : null}
              </span>
            </button>
          ))}
        </div>
        <span className="font-display text-sm font-semibold tabular-nums opacity-60" aria-hidden>
          {pad2(count)}
        </span>
        {!reducedMotion ? (
          <button type="button" onClick={() => setUserPaused((p) => !p)} className="flex size-9 items-center justify-center rounded-full bg-current/15 transition hover:bg-current/25" aria-label={userPaused ? "Resume autoplay" : "Pause autoplay"}>
            {userPaused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          </button>
        ) : null}
      </div>
    </section>
  );
}
