import type { CSSProperties } from "react";
import {
  ArrowUpIcon,
  BeefIcon,
  BrainIcon,
  CandyIcon,
  CloudRainIcon,
  DropletsIcon,
  FactoryIcon,
  HeartPulseIcon,
  HourglassIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";

type Facts = Dictionary["home"]["facts"];

/** Icons in the order of history.products and study.outcomes. */
const PRODUCT_ICONS: readonly LucideIcon[] = [
  CandyIcon,
  BeefIcon,
  DropletsIcon,
];
const OUTCOME_ICONS: readonly LucideIcon[] = [
  HeartPulseIcon,
  CloudRainIcon,
  BrainIcon,
  HourglassIcon,
];

/**
 * Industrial food since 1850 as a band that stays a thread for a century and
 * a half, then widens sharply in recent decades. It is a schematic of the
 * client's statement, not data, and says so. The band uncovers itself from
 * left to right as it scrolls in.
 */
function HistoryBand({ history }: { history: Facts["history"] }) {
  return (
    <div className="flex h-full flex-col">
      <h3 className="text-[length:var(--text-2xl)] leading-tight text-tide-800">
        {history.title}
      </h3>

      <svg
        viewBox="0 0 600 140"
        aria-hidden="true"
        preserveAspectRatio="none"
        className="chart mt-8 h-28 w-full sm:h-36"
      >
        <defs>
          <linearGradient id="history-band" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" style={{ stopColor: "var(--color-tide-300)" }} />
            <stop offset="0.7" style={{ stopColor: "var(--color-beet-300)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-beet-600)" }} />
          </linearGradient>
        </defs>
        <line
          x1="0"
          y1="70"
          x2="600"
          y2="70"
          className="stroke-rule"
          strokeDasharray="2 6"
        />
        <path
          data-wedge
          d="M0 67 C330 67 450 62 600 6 L600 134 C450 78 330 73 0 73 Z"
          fill="url(#history-band)"
        />
      </svg>

      <div className="mt-4 grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 font-display text-[length:var(--text-title)] font-semibold text-tide-800">
            <FactoryIcon aria-hidden="true" className="size-5 text-tide-600" />
            {history.start}
          </p>
          <p className="mt-2 text-ink-2">{history.startText}</p>
        </div>
        <div className="sm:text-right">
          <p className="font-display text-[length:var(--text-title)] font-semibold text-beet-600">
            {history.end}
          </p>
          <p className="mt-2 text-ink-2">{history.endText}</p>
        </div>
      </div>

      <ul className="mt-6 flex flex-wrap gap-2">
        {history.products.map((p, i) => {
          const Icon = PRODUCT_ICONS[i] ?? FactoryIcon;
          return (
            <li
              key={p}
              data-chip
              style={{ "--i": i } as CSSProperties}
              className="flex items-center gap-2 rounded-full border border-tide-200 bg-paper-raised py-1.5 pr-4 pl-2 text-[length:var(--text-sm)] font-semibold text-tide-900"
            >
              <span className="grid size-7 place-items-center rounded-full bg-tide-50 text-tide-700">
                <Icon aria-hidden="true" className="size-4" />
              </span>
              {p}
            </li>
          );
        })}
      </ul>
      <p className="mt-auto pt-6 text-[length:var(--text-xs)] text-ink-3">
        {history.note}
      </p>
    </div>
  );
}

/**
 * The umbrella review in one panel: the size of the evidence set large,
 * then the four outcomes whose risk rises, each rising into place in turn.
 */
function StudyPanel({ study }: { study: Facts["study"] }) {
  return (
    <div className="h-full rounded-panel bg-tide-50 p-6 sm:p-8">
      <h3 className="text-[length:var(--text-2xl)] leading-tight text-tide-800">
        {study.title}
      </h3>
      <p className="mt-6 flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-tide-600 text-paper">
          <UsersIcon aria-hidden="true" className="size-7" />
        </span>
        <span>
          <span
            data-count
            className="figure block font-display text-[length:var(--text-3xl)] leading-none font-semibold text-tide-900"
          >
            {study.participants}
          </span>
          <span className="mt-1 block text-ink-2">
            {study.participantsText}
          </span>
        </span>
      </p>
      <p className="mt-6 text-ink">{study.lead}</p>
      <ul className="mt-4 grid grid-cols-2 gap-3">
        {study.outcomes.map((o, i) => {
          const Icon = OUTCOME_ICONS[i] ?? HeartPulseIcon;
          return (
            <li
              key={o}
              data-outcome
              style={{ "--i": i } as CSSProperties}
              className="flex items-center gap-2.5 rounded-lg bg-paper-raised px-3 py-3 text-[length:var(--text-sm)] font-semibold text-ink ring-1 ring-tide-100"
            >
              <Icon
                aria-hidden="true"
                className="size-5 shrink-0 text-beet-600"
              />
              <span className="flex-1">{o}</span>
              <ArrowUpIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-beet-500"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The two facts paragraphs of the client's draft, shown rather than told. */
export function FactStory({ facts }: { facts: Facts }) {
  return (
    <div
      data-story
      className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]"
    >
      <div className="lg:col-span-7">
        <HistoryBand history={facts.history} />
      </div>
      <div className="lg:col-span-5">
        <StudyPanel study={facts.study} />
      </div>
    </div>
  );
}
