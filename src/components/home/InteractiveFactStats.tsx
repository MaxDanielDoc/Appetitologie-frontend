"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import factPlate from "@/assets/images/fact-calories-plate.jpg";
import factDiseases from "@/assets/images/fact-32-diseases.jpg";
import factCalories from "@/assets/images/fact-500-kcal.jpg";
import { Button } from "@/components/ui/button";
import { CalorieBeaker, OutcomeGauge, WeightBalance } from "./FactInstruments";
import {
  EXPERIMENT_PATH,
  FACTS_ANCHOR,
  UPF_CALORIE_SHARE,
} from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface InteractiveFactStatsProps {
  lang: Locale;
  hero: Dictionary["home"]["hero"];
  facts: Dictionary["home"]["facts"];
  question: Dictionary["home"]["question"];
}

/**
 * The real figure until the count-up is armed, so the server HTML, no-JS
 * readers and link previews get the true number (not 0). Once armed (the
 * section was off-screen, motion allowed) it shows 0, then counts up when
 * active (the section came into view).
 */
function useCountUp(target: number, armed: boolean, active: boolean, duration = 1200) {
  const [value, setValue] = useState(0);
  const running = armed && active;

  useEffect(() => {
    if (!running) return;
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(target * eased));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [running, target, duration]);

  if (!armed) return target;
  return active ? value : 0;
}

/**
 * Creative, deduplicated, Bento-editorial Evidence section on the unified
 * night palette (night / night-raised / leaf / alert / gold tokens, tokens.css).
 */
export function InteractiveFactStats({
  lang,
  hero,
  facts,
  question,
}: InteractiveFactStatsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  // Animate only if the section starts off-screen: resetting to 0 there is
  // invisible, while a section already in view keeps its real figures.
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let first = true;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          obs.disconnect();
        } else if (first && !reduced) {
          setArmed(true);
        }
        first = false;
      },
      { threshold: 0.14 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const calorieCount = useCountUp(UPF_CALORIE_SHARE, armed, seen, 1300);
  const diseaseCount = useCountUp(32, armed, seen, 1400);
  const kcalCount = useCountUp(500, armed, seen, 1300);

  return (
    <section
      ref={sectionRef}
      id={FACTS_ANCHOR}
      aria-labelledby="facts-heading"
      className="scroll-mt-[calc(var(--header-h)+var(--space-lg))] bg-night py-20 text-night-ink-2 lg:py-28"
    >
      <div className="container">
        {/* Intro */}
        <div className="mx-auto max-w-[54rem] text-center">
          <p className="text-[length:var(--text-xs)] font-semibold tracking-[0.18em] text-gold uppercase">
            {facts.kicker}
          </p>
          <h2 id="facts-heading" className="mx-auto mt-3 text-night-ink">
            {facts.title}
          </h2>
          <p className="lead mx-auto mt-6 max-w-[56ch] text-night-muted">
            {facts.summary}
          </p>
          <blockquote className="mx-auto mt-10 max-w-[44ch] rounded-2xl border border-night-line border-l-4 border-l-alert bg-night-raised px-6 py-5 text-left font-display text-[length:var(--text-xl)] leading-snug text-night-ink shadow-raise sm:px-8 sm:py-6">
            <strong className="font-semibold text-alert-soft">
              {facts.consent}
            </strong>{" "}
            {facts.consentRest}
          </blockquote>
        </div>

        {/* Three facts, each drawn as an instrument (FactInstruments.tsx) */}
        <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Card 1 (full width): share of daily calories as a lab beaker */}
          <article className="grid items-center gap-8 rounded-3xl border border-night-line bg-night-raised p-6 shadow-panel sm:p-10 lg:col-span-12 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col items-center gap-8 sm:flex-row lg:col-span-6">
              <div className="w-full max-w-[20rem] min-w-0 flex-1">
                <CalorieBeaker
                  value={calorieCount}
                  target={UPF_CALORIE_SHARE}
                  upfLabel={facts.plate.upf}
                  otherLabel={facts.plate.other}
                  ariaLabel={`${facts.plate.upf}: ${UPF_CALORIE_SHARE}%, ${facts.plate.other}: ${100 - UPF_CALORIE_SHARE}%`}
                />
              </div>

              <div className="overflow-hidden rounded-2xl border border-night-line-strong shadow-raise">
                <Image
                  src={factPlate}
                  alt={facts.figures[0]?.text ?? ""}
                  placeholder="blur"
                  sizes="160px"
                  className="aspect-square w-36 object-cover sm:w-40"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full border border-leaf/40 bg-night px-3 py-1 text-[length:var(--text-xs)] font-semibold text-leaf-soft">
                {facts.sourceShort[0]}
              </span>
              <h3 className="mt-4 text-[length:var(--text-2xl)] leading-snug text-night-ink">
                {facts.figures[0]?.text}
              </h3>
              <p className="mt-3 max-w-[48ch] text-night-muted">
                {facts.plate.caption}
              </p>

            </div>
          </article>

          {/* Card 2: 32 of 45 outcomes on a pressure-gauge dial */}
          <article className="flex flex-col rounded-3xl border border-night-line bg-night-raised p-6 shadow-panel sm:p-10 lg:col-span-6">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex rounded-full border border-leaf/40 bg-night px-3 py-1 text-[length:var(--text-xs)] font-semibold text-leaf-soft">
                {facts.sourceShort[1]}
              </span>
              <p className="figure font-display text-[length:var(--text-3xl)] leading-none font-semibold text-alert-text">
                {diseaseCount}
                <span className="ml-1 text-[length:var(--text-lg)] font-normal text-night-muted">
                  / 45
                </span>
              </p>
            </div>

            <div className="mt-8 grid items-center gap-6 sm:grid-cols-[1fr_auto]">
              <OutcomeGauge
                value={diseaseCount}
                max={45}
                ariaLabel={facts.visuals.outcomes.label}
              />

              <div className="mx-auto overflow-hidden rounded-2xl border border-night-line-strong">
                <Image
                  src={factDiseases}
                  alt=""
                  placeholder="blur"
                  sizes="140px"
                  className="aspect-square w-32 object-cover"
                />
              </div>
            </div>

            <h3 className="mt-8 text-[length:var(--text-xl)] leading-snug text-night-ink">
              {facts.figures[1]?.text}
            </h3>
            <p className="mt-2 text-night-muted">
              {facts.visuals.outcomes.detail}
            </p>
          </article>

          {/* Card 3: weight change on a balance scale */}
          <article className="flex flex-col rounded-3xl border border-night-line bg-night-raised p-6 shadow-panel sm:p-10 lg:col-span-6">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex rounded-full border border-leaf/40 bg-night px-3 py-1 text-[length:var(--text-xs)] font-semibold text-leaf-soft">
                {facts.sourceShort[2]}
              </span>
              <p className="figure font-display text-[length:var(--text-3xl)] leading-none font-semibold text-alert-text">
                ≈ +{kcalCount}
                <span className="ml-1 text-[length:var(--text-lg)] font-normal text-night-muted">
                  kcal
                </span>
              </p>
            </div>

            <div className="mt-8 grid items-center gap-6 sm:grid-cols-[1fr_auto]">
              <WeightBalance
                progress={kcalCount / 500}
                heavy={{ label: facts.visuals.weight.upf, value: facts.visuals.weight.gain }}
                light={{ label: facts.visuals.weight.unprocessed, value: facts.visuals.weight.loss }}
                ariaLabel={`${facts.visuals.weight.upf}: ${facts.visuals.weight.gain}, ${facts.visuals.weight.unprocessed}: ${facts.visuals.weight.loss}`}
              />

              <div className="mx-auto overflow-hidden rounded-2xl border border-night-line-strong">
                <Image
                  src={factCalories}
                  alt=""
                  placeholder="blur"
                  sizes="140px"
                  className="aspect-square w-32 object-cover"
                />
              </div>
            </div>

            <h3 className="mt-8 text-[length:var(--text-xl)] leading-snug text-night-ink">
              {facts.figures[2]?.text}
            </h3>
          </article>
        </div>

        {/* Sources + Research question */}
        <p className="mt-8 text-center text-[length:var(--text-xs)] text-night-faint">
          {facts.sourcesLine}
        </p>

        <div className="mx-auto mt-16 max-w-[50rem] border-t border-night-line pt-14 text-center">
          <p className="text-[length:var(--text-xs)] font-semibold tracking-[0.18em] text-gold uppercase">
            {question.intro}
          </p>
          <p className="mt-4 font-display text-[length:clamp(1.6rem,2.6vw,2.35rem)] leading-snug font-semibold text-night-ink">
            {question.title}
          </p>
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              className="bg-leaf px-7 text-on-leaf hover:bg-leaf-strong"
            >
              <Link href={localizedHref(lang, EXPERIMENT_PATH)}>
                {hero.primary}
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
