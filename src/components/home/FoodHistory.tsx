"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import hunterGatherers from "@/assets/images/era-hunter-gatherers.webp";
import farmers from "@/assets/images/era-farmers.webp";
import upf from "@/assets/images/era-upf.webp";
import { Button } from "@/components/ui/button";
import { EXPERIMENT_ENTRY_PATHS } from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

type History = Dictionary["home"]["experiment"]["history"];

const YEARS = [2_000_000, 10_000, 170] as const;
const ART: readonly StaticImageData[] = [hunterGatherers, farmers, upf];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - (1 - t) ** 3;

interface FoodHistoryProps {
  lang: Locale;
  history: History;
  historyHref?: string;
}

/**
 * Creative, proportional "How has our food changed?" timeline on the unified
 * dark night palette (night / night-raised / leaf / alert / gold tokens, tokens.css).
 */
export function FoodHistory({ lang, history, historyHref }: FoodHistoryProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const number = new Intl.NumberFormat(lang);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setSeen(true);
        if (still) return;

        root.querySelectorAll<HTMLElement>("[data-count]").forEach((el, i) => {
          const to = Number(el.dataset.count);
          const began = performance.now() + 120 + i * 240;
          el.textContent = number.format(0);
          const tick = (now: number) => {
            const t = ease(clamp((now - began) / 1000));
            el.textContent = number.format(Math.round(to * t));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.2 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [lang]);

  return (
    <section
      ref={rootRef}
      aria-labelledby="history-title"
      className="bg-night py-20 text-night-ink-2 lg:py-28"
    >
      <div className="container">
        <div className="mx-auto max-w-[52rem] text-center">
          <p className="text-[length:var(--text-xs)] font-semibold tracking-[0.18em] text-gold uppercase">
            {history.intro}
          </p>
          <h2 id="history-title" className="mx-auto mt-3 text-night-ink">
            {history.title}
          </h2>
          <p className="lead mx-auto mt-5 max-w-[56ch] text-night-muted">
            {history.lead}
          </p>
        </div>

        {/* Visual single-ribbon scale of human history */}
        <div className="mx-auto mt-12 max-w-[64rem]">
          <div
            aria-hidden="true"
            className="relative flex h-4 w-full overflow-hidden rounded-full bg-night-inset p-0.5 ring-1 ring-night-line"
          >
            <div
              className="h-full rounded-l-full bg-leaf transition-all duration-[1200ms] ease-out"
              style={{ width: seen ? "96%" : "0%" }}
            />
            <div
              className="h-full bg-gold transition-all delay-500 duration-700 ease-out"
              style={{ width: seen ? "2.6%" : "0%" }}
            />
            <div
              className="h-full rounded-r-full bg-alert shadow-[0_0_14px_color-mix(in_oklab,var(--color-alert)_90%,transparent)] transition-all delay-700 duration-500 ease-out"
              style={{ width: seen ? "1.4%" : "0%" }}
            />
          </div>
          <div className="mt-2.5 flex justify-between text-[11px] font-semibold tracking-wider text-night-faint uppercase">
            <span>2,000,000 {history.unit}</span>
            <span className="text-gold">10,000 {history.unit}</span>
            <span className="text-alert-soft">170 {history.unit}</span>
          </div>
        </div>

        {/* 3 Creative Era Cards with Illustrations */}
        <ol className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {history.rows.map((row, i) => {
            const last = i === history.rows.length - 1;
            const middle = i === 1;
            return (
              <li
                key={row.value}
                className={cn(
                  "group flex flex-col overflow-hidden rounded-3xl border transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1",
                  last
                    ? "border-alert/65 bg-gradient-to-b from-alert-night to-night-raised shadow-[0_14px_34px_-16px_color-mix(in_oklab,var(--color-alert)_45%,transparent)]"
                    : "border-night-line bg-night-raised shadow-raise hover:border-leaf/60",
                )}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-night-ink-2/95 p-3">
                  <Image
                    src={ART[i] ?? hunterGatherers}
                    alt=""
                    placeholder="blur"
                    sizes="(min-width: 768px) 340px, 90vw"
                    className="size-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <span
                    className={cn(
                      "absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase",
                      last
                        ? "bg-alert text-on-alert"
                        : middle
                          ? "bg-gold text-night"
                          : "bg-leaf-night text-night-ink-2",
                    )}
                  >
                    0{i + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p
                    className={cn(
                      "flex items-baseline gap-2 font-display leading-none font-semibold",
                      last
                        ? "text-alert-soft"
                        : middle
                          ? "text-gold"
                          : "text-leaf-soft",
                    )}
                  >
                    <span
                      data-count={YEARS[i]}
                      className="figure text-[length:clamp(2rem,3vw,2.75rem)]"
                    >
                      {row.value}
                    </span>
                    <span className="text-[length:var(--text-md)]">
                      {history.unit}
                    </span>
                  </p>
                  <p className="mt-3 text-night-muted">{row.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Dramatic "Only 170 years" callout strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-alert/40 bg-night-raised px-6 py-6 sm:px-10 sm:py-8">
          <div>
            <p className="font-display text-[length:clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold text-alert-soft">
              {history.only} {history.rows.at(-1)?.value} {history.unit}
            </p>
            <p className="mt-1 text-[length:var(--text-sm)] text-night-muted">
              {history.tooThin}
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="bg-alert px-7 text-on-alert hover:bg-alert-strong"
          >
            <Link
              href={historyHref ?? localizedHref(lang, EXPERIMENT_ENTRY_PATHS[0])}
            >
              {history.link}
              <ArrowRightIcon
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
