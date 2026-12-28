"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import sweets from "@/assets/images/hero-plate-of-industrial-sweets.jpg";
import burgers from "@/assets/images/hero-upf-burgers.jpg";
import cola from "@/assets/images/hero-upf-cola.jpg";
import noodles from "@/assets/images/hero-upf-noodles.jpg";
import { cn } from "@/lib/utils";

/**
 * All four slides are high-resolution (>= 1024px wide, 3 are crisp 16:9),
 * eliminating the blur caused by the old 476x476 thumbnails.
 */
const SLIDES: readonly { src: StaticImageData; alt: string }[] = [
  { src: sweets, alt: "Ultra-processed sweets, donuts, and ice cream" },
  { src: burgers, alt: "Stacked cheeseburger and golden french fries" },
  { src: cola, alt: "Dark fizzy cola glass with ice and condensation" },
  { src: noodles, alt: "Steaming bowl of glossy instant noodles" },
];

interface HeroUpfBackdropProps {
  /** Group name and per-button label ("{n}" and "{total}" are filled in). */
  labels: { label: string; show: string };
}

export function HeroUpfBackdrop({ labels }: HeroUpfBackdropProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      {/* Decorative photos and scrims: hidden from assistive tech. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-hero"
      >
        {SLIDES.map((slide, i) => {
          const isActive = i === active;
          const first = i === 0;
          return (
            <div
              key={slide.src.src}
              className={cn(
                "absolute inset-0 transition-opacity duration-[1400ms] ease-in-out",
                isActive ? "opacity-100" : "opacity-0",
              )}
            >
              {/* The first photo is the LCP element: fetch it first and eagerly;
                  the others wait (lazy, low priority) so they don't compete. */}
              <Image
                src={slide.src}
                alt=""
                fill
                loading={first ? "eager" : "lazy"}
                fetchPriority={first ? "high" : "low"}
                sizes="100vw"
                className={cn(
                  "object-cover object-center transition-transform duration-[6500ms] ease-out",
                  isActive ? "scale-105" : "scale-100",
                )}
              />
            </div>
          );
        })}

        {/* Clean, light scrim so every UPF photo stays sharp and vivid */}
        <div className="absolute inset-0 bg-hero/35" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--color-hero)_68%,transparent)_0%,color-mix(in_oklab,var(--color-hero)_28%,transparent)_62%,color-mix(in_oklab,var(--color-hero)_68%,transparent)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-night via-night/75 to-transparent" />
      </div>

      {/* Slide buttons sit outside the hidden layer, so keyboard and screen
          reader users reach real, labelled controls (24px targets). */}
      <div
        role="group"
        aria-label={labels.label}
        className="absolute right-6 bottom-6 z-30 flex items-center gap-1"
      >
        {SLIDES.map((s, i) => {
          const isActive = i === active;
          return (
            <button
              key={s.src.src}
              type="button"
              aria-label={labels.show
                .replace("{n}", String(i + 1))
                .replace("{total}", String(SLIDES.length))}
              aria-current={isActive ? "true" : undefined}
              onClick={() => setActive(i)}
              className="group flex h-6 min-w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-gold"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-300",
                  isActive
                    ? "w-8 bg-hero-gold"
                    : "w-2 bg-hero-ink-2/50 group-hover:bg-hero-ink-2/90",
                )}
              />
            </button>
          );
        })}
      </div>
    </>
  );
}
