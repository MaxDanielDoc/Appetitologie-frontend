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

export function HeroUpfBackdrop() {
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
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-hero"
    >
      {SLIDES.map((slide, i) => {
        const isActive = i === active;
        return (
          <div
            key={slide.src.src}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1400ms] ease-in-out",
              isActive ? "opacity-100" : "opacity-0",
            )}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              priority={i === 0}
              quality={90}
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

      {/* Subtle slide indicators */}
      <div className="pointer-events-auto absolute right-6 bottom-6 z-20 flex items-center gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.src.src}
            type="button"
            aria-label={`Slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === active
                ? "w-8 bg-hero-gold"
                : "w-2 bg-hero-ink-2/50 hover:bg-hero-ink-2/90",
            )}
          />
        ))}
      </div>
    </div>
  );
}
