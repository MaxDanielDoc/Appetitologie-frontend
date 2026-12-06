"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  CalendarRangeIcon,
  ChevronsDownIcon,
  GlobeIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import { YEAR_ZOOM } from "@/config/home";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { textLinkInverse } from "@/components/ui/styles";

type Question = Dictionary["home"]["question"];
type Experiment = Dictionary["home"]["experiment"];

interface QuestionScenesProps {
  lang: Locale;
  question: Question;
  experiment: Experiment;
  /** Localised hrefs of the three experiment entries, in entry order. */
  entryHrefs: readonly string[];
  experimentHref: string;
}

const ENTRY_ICONS: readonly LucideIcon[] = [
  CalendarRangeIcon,
  GlobeIcon,
  UsersIcon,
];

/** The dot field behind the question: one person, then everyone (subtle, so the text stays legible). */
const DOT_COLS = 24;
const DOT_ROWS = 9;
/** "The individual": a dot right of the question text, where the crowd starts. */
const SELF_DOT = Math.floor(DOT_ROWS / 2) * DOT_COLS + DOT_COLS - 4;

function formatCount(lang: Locale, value: number, decimals: number) {
  return new Intl.NumberFormat(lang, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/** Point on a circle of radius r around (100, 100), for a share of a turn from 12 o'clock. */
function onRing(share: number, r: number) {
  const a = (share / 100) * 2 * Math.PI;
  return { x: 100 + r * Math.sin(a), y: 100 - r * Math.cos(a) };
}

function YearRing() {
  const end = onRing(YEAR_ZOOM.year.stoneAge, 80);
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="chart size-full">
      <circle
        cx="100"
        cy="100"
        r="80"
        className="fill-none stroke-tide-800"
        strokeWidth="22"
      />
      <circle
        data-arc
        data-to={YEAR_ZOOM.year.stoneAge}
        cx="100"
        cy="100"
        r="80"
        pathLength={100}
        strokeDasharray={`${YEAR_ZOOM.year.stoneAge} 100`}
        transform="rotate(-90 100 100)"
        className="fill-none stroke-tide-200"
        strokeWidth="22"
      />
      <circle
        data-pop
        cx={end.x}
        cy={end.y}
        r="7"
        className="fill-beet-300 stroke-field-deep"
        strokeWidth="3"
      />
    </svg>
  );
}

function LastDays() {
  const d = YEAR_ZOOM.days;
  const segs = [
    { x: 0, w: d.stoneAge, cls: "fill-tide-200" },
    { x: d.stoneAge, w: d.agricultural, cls: "fill-tide-400" },
    { x: d.stoneAge + d.agricultural, w: d.industrial, cls: "fill-beet-300" },
  ];
  return (
    <svg
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="chart h-24 w-full sm:h-28"
    >
      {segs.map((s) => (
        <rect
          key={s.cls}
          data-seg
          x={s.x}
          y="8"
          width={s.w}
          height="24"
          className={s.cls}
        />
      ))}
      {[0, 50, 100].map((x) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1="2"
          y2="38"
          className="stroke-tide-600"
          strokeWidth="0.4"
        />
      ))}
    </svg>
  );
}

function LastHour() {
  const h = YEAR_ZOOM.hour;
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="chart size-full">
      <circle
        cx="100"
        cy="100"
        r="84"
        className="fill-tide-900 stroke-tide-700"
        strokeWidth="2"
      />
      <circle
        data-arc
        data-to={h.agricultural}
        cx="100"
        cy="100"
        r="44"
        pathLength={100}
        strokeDasharray={`${h.agricultural} 100`}
        transform="rotate(-90 100 100)"
        className="fill-none stroke-tide-400"
        strokeWidth="88"
      />
      <circle
        data-arc
        data-to={h.industrial}
        cx="100"
        cy="100"
        r="44"
        pathLength={100}
        strokeDasharray={`${h.industrial} 100`}
        strokeDashoffset={-h.agricultural}
        transform="rotate(-90 100 100)"
        className="fill-none stroke-beet-300"
        strokeWidth="88"
      />
      {Array.from({ length: 12 }, (_, i) => {
        const a = onRing((i / 12) * 100, 84);
        const b = onRing((i / 12) * 100, 74);
        return (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            className="stroke-field-deep"
            strokeWidth="2"
          />
        );
      })}
      <circle cx="100" cy="100" r="5" className="fill-paper" />
    </svg>
  );
}

const GRAPHICS = [YearRing, LastDays, LastHour] as const;
const DECIMALS = [0, 1, 0] as const;

/**
 * The site's big question on the deep teal field, told in scenes. The
 * markup is the complete, static version (all text in the server HTML).
 * With motion allowed, GSAP (loaded after hydration) adds: the consent
 * sentence lighting up word by word as it is read, the question's lines
 * rising into place while one dot multiplies into a crowd, the year
 * pinned and zoomed in three to-scale steps with counters, and the three
 * ways into the experiment arriving in turn. Reduced motion keeps the
 * static version.
 */
export function QuestionScenes({
  lang,
  question,
  experiment,
  entryHrefs,
  experimentHref,
}: QuestionScenesProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);

      const mm = gsap.matchMedia(el);
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        el.classList.add("is-animated");
        const q = <T extends Element>(sel: string) =>
          Array.from(el.querySelectorAll<T>(sel));
        const headerOffset = () =>
          (document.querySelector("header")?.getBoundingClientRect().height ??
            72) + 16;

        // 1. The consent sentence lights up word by word as it scrolls through.
        const consent = el.querySelector("[data-consent]");
        if (consent) {
          const split = SplitText.create(consent, {
            type: "words",
            aria: "auto",
          });
          gsap.from(split.words, {
            opacity: 0.15,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: consent,
              start: "top 85%",
              end: "bottom 50%",
              scrub: true,
            },
          });
        }

        // 2. The question's lines rise into place; one dot becomes a crowd.
        const title = el.querySelector("[data-question]");
        if (title) {
          SplitText.create(title, {
            type: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 60,
                autoAlpha: 0,
                duration: 1.1,
                ease: "power4.out",
                stagger: 0.12,
                scrollTrigger: {
                  trigger: title,
                  start: "top 80%",
                  toggleActions: "play none none reverse",
                },
              }),
          });
        }
        const dots = q<SVGCircleElement>(
          "[data-dot-field] circle:not([data-self])",
        );
        gsap.from(dots, {
          scale: 0,
          opacity: 0,
          transformOrigin: "50% 50%",
          ease: "power2.out",
          stagger: { grid: [DOT_ROWS, DOT_COLS], from: SELF_DOT, amount: 1.6 },
          scrollTrigger: {
            trigger: "[data-question-block]",
            start: "top 75%",
            end: "bottom 45%",
            scrub: 1,
          },
        });

        // 3. The year, pinned and zoomed in three to-scale steps.
        const year = el.querySelector<HTMLElement>("[data-year]");
        const frames = q<HTMLElement>("[data-frame]");
        const steps = q<HTMLElement>("[data-step]");
        if (year && frames.length === 3) {
          const counters = frames.map((f) =>
            f.querySelector<HTMLElement>("[data-counter]"),
          );
          const setStep = (i: number) =>
            steps.forEach((s, j) => s.toggleAttribute("data-active", j === i));
          gsap.set(frames.slice(1), { autoAlpha: 0, scale: 0.85 });
          setStep(0);

          const count = (i: number) => {
            const target = counters[i];
            const state = { v: 0 };
            if (target) target.textContent = formatCount(lang, 0, DECIMALS[i]);
            return gsap.to(state, {
              v: YEAR_ZOOM.counters[i],
              duration: 1,
              ease: "none",
              onUpdate: () => {
                if (target)
                  target.textContent = formatCount(lang, state.v, DECIMALS[i]);
              },
            });
          };
          const drawArcs = (frame: HTMLElement) =>
            q<SVGCircleElement>("[data-arc]")
              .filter((a) => frame.contains(a))
              .map((a) =>
                gsap.fromTo(
                  a,
                  { strokeDasharray: "0 100" },
                  {
                    strokeDasharray: `${a.dataset.to} 100`,
                    duration: 1,
                    ease: "none",
                  },
                ),
              );

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: year,
              start: () => `top top+=${headerOffset()}`,
              end: () => `+=${window.innerHeight * 2.6}`,
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (st) =>
                setStep(st.progress < 0.36 ? 0 : st.progress < 0.7 ? 1 : 2),
            },
          });
          tl.add(drawArcs(frames[0]), 0)
            .add(count(0), 0)
            .from(
              frames[0].querySelector("[data-pop]"),
              { scale: 0, transformOrigin: "50% 50%", duration: 0.3 },
              0.8,
            )
            .to(frames[0], { scale: 1.6, autoAlpha: 0, duration: 0.6 }, 1.3)
            .to(frames[1], { scale: 1, autoAlpha: 1, duration: 0.6 }, 1.5)
            .from(
              frames[1].querySelectorAll("[data-seg]"),
              {
                scaleX: 0,
                transformOrigin: "0% 50%",
                stagger: 0.25,
                duration: 0.6,
              },
              1.9,
            )
            .add(count(1), 1.9)
            .to(frames[1], { scale: 1.6, autoAlpha: 0, duration: 0.6 }, 3.2)
            .to(frames[2], { scale: 1, autoAlpha: 1, duration: 0.6 }, 3.4)
            .add(drawArcs(frames[2]), 3.8)
            .add(count(2), 3.8)
            .to({}, { duration: 0.6 });
        }

        // 4. The three ways into the experiment arrive in turn.
        gsap.from(q("[data-entry]"), {
          y: 56,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: { trigger: "[data-entries]", start: "top 85%" },
        });

        return () => el.classList.remove("is-animated");
      });
      revert = () => mm.revert();
      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [lang]);

  return (
    <section
      ref={root}
      aria-labelledby="question-title"
      className="question-scenes relative isolate bg-field-deep text-paper"
    >
      <div className="container pt-[var(--section-gap-s)]">
        <p
          data-consent
          className="max-w-[26ch] font-display text-[length:var(--text-section)] leading-[1.15] text-tide-100"
        >
          <strong className="font-semibold text-paper">
            {question.consent}
          </strong>{" "}
          {question.consentRest}
        </p>
      </div>

      <div
        data-question-block
        className="relative mt-[var(--section-gap-s)] overflow-hidden py-[var(--space-3xl)]"
      >
        <svg
          data-dot-field
          aria-hidden="true"
          viewBox={`0 0 ${DOT_COLS * 10} ${DOT_ROWS * 10}`}
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 -z-10 size-full"
        >
          {Array.from({ length: DOT_COLS * DOT_ROWS }, (_, i) => (
            <circle
              key={i}
              data-self={i === SELF_DOT ? "" : undefined}
              cx={(i % DOT_COLS) * 10 + 5}
              cy={Math.floor(i / DOT_COLS) * 10 + 5}
              r={i === SELF_DOT ? 2.4 : 1}
              className={i === SELF_DOT ? "fill-beet-300" : "fill-tide-800"}
            />
          ))}
        </svg>
        <div className="container">
          <p className="text-[length:var(--text-lg)] text-beet-200">
            {question.intro}
          </p>
          <h2
            id="question-title"
            data-question
            className="mt-4 max-w-[22ch] text-[length:var(--text-display)] leading-[1.05] text-paper"
          >
            {question.title}
          </h2>
        </div>
      </div>

      <div
        data-year
        className="container year-stage pt-[var(--section-gap-s)] pb-[var(--space-2xl)]"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-[length:var(--text-2xl)] text-paper">
            {experiment.title}
          </h3>
          <ol
            aria-hidden="true"
            className="year-steps hidden items-center gap-2"
          >
            {question.frames.map((f) => (
              <li
                key={f.zoom}
                data-step
                className="h-1.5 w-10 rounded-full bg-tide-700 transition-colors"
              />
            ))}
          </ol>
        </div>
        <p
          data-hint
          className="year-hint mt-2 hidden items-center gap-2 text-[length:var(--text-sm)] text-tide-200"
        >
          <ChevronsDownIcon aria-hidden="true" className="size-4" />
          {question.scrollHint}
        </p>

        <ol
          data-frames
          className="year-frames mt-[var(--space-xl)] grid gap-14 lg:grid-cols-3 lg:gap-[var(--gap-columns)]"
        >
          {question.frames.map((f, i) => {
            const Graphic = GRAPHICS[i];
            const legend = experiment.legend[i];
            return (
              <li key={f.zoom} data-frame className="year-frame flex flex-col">
                <p className="text-[length:var(--text-sm)] text-tide-200">
                  {f.zoom}
                </p>
                <div
                  className={`year-graphic mt-4 grid w-full place-items-center ${
                    i === 1
                      ? "year-graphic-wide aspect-[5/2] max-w-[24rem]"
                      : "aspect-square max-w-[16rem]"
                  }`}
                >
                  <Graphic />
                </div>
                <p className="mt-6 flex items-baseline gap-2 font-display leading-none font-semibold">
                  <span
                    data-counter
                    className={`figure text-[length:var(--text-display-s)] ${i === 2 ? "text-beet-300" : "text-paper"}`}
                  >
                    {formatCount(lang, YEAR_ZOOM.counters[i], DECIMALS[i])}
                  </span>
                  <span className="text-[length:var(--text-xl)] text-tide-100">
                    {f.unit}
                  </span>
                </p>
                {legend && (
                  <p className="mt-2 font-semibold text-paper">
                    {legend.label}
                  </p>
                )}
                <p className="mt-2 max-w-[36ch] text-tide-100">{f.note}</p>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="container pb-[var(--section-gap-s)]">
        <ul
          data-entries
          className="grid gap-4 md:grid-cols-3 md:gap-[var(--gap-columns)]"
        >
          {experiment.entries.map((entry, i) => {
            const Icon = ENTRY_ICONS[i] ?? GlobeIcon;
            return (
              <li key={entry.title} data-entry className="flex">
                <Link
                  href={entryHrefs[i] ?? experimentHref}
                  className="group flex w-full flex-col rounded-panel bg-tide-900 p-6 ring-1 ring-tide-700 transition-[background-color,transform] duration-300 hover:-translate-y-1 hover:bg-tide-800 sm:p-8"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-tide-700 text-tide-100 transition-colors group-hover:bg-beet-500 group-hover:text-paper">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h3 className="mt-6 text-[length:var(--text-title)] text-paper">
                    {entry.title}
                  </h3>
                  <span className="mt-2 text-tide-100">{entry.text}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href={experimentHref} className={`mt-8 ${textLinkInverse}`}>
          {experiment.link}
        </Link>
      </div>
    </section>
  );
}
