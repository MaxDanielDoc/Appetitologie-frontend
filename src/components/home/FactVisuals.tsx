import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * One small chart per home figure, each from the study's own numbers:
 * CDC 2025 (55 % of calories), Lane 2024 (32 of 45 outcomes) and Hall 2019
 * (+0.9 kg vs -0.9 kg in 14 days). Each draws itself as the facts section
 * scrolls in (globals.css § fact visuals); without scroll timelines, or with
 * reduced motion, they show their final state.
 */

type Visuals = Dictionary["home"]["facts"]["visuals"];

/** The day's calories as the brand's plate, the UPF share as a beet ring. */
export function CaloriePlate({
  share,
  label,
}: {
  share: number;
  label: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={label}
      className="chart h-full w-auto"
    >
      <circle
        cx="100"
        cy="100"
        r="96"
        className="fill-paper-raised stroke-tide-200"
      />
      <circle cx="100" cy="100" r="80" className="fill-none stroke-paper-4" />
      <circle
        cx="100"
        cy="100"
        r="52"
        className="fill-none stroke-tide-100"
        strokeWidth="40"
      />
      <circle
        data-draw
        cx="100"
        cy="100"
        r="52"
        pathLength={100}
        strokeDasharray={`${share} 100`}
        transform="rotate(-90 100 100)"
        className="fill-none stroke-beet-500"
        strokeWidth="40"
        style={{ "--share": share } as CSSProperties}
      />
    </svg>
  );
}

const COLS = 9;
const TOTAL = 45;
const LINKED = 32;

/** 45 outcomes examined, 32 of them linked to a higher intake. */
export function OutcomeDots({ visuals }: { visuals: Visuals }) {
  return (
    <svg
      viewBox="0 0 180 100"
      role="img"
      aria-label={visuals.outcomes.label}
      className="chart h-full w-auto"
    >
      {Array.from({ length: TOTAL }, (_, i) => {
        const linked = i < LINKED;
        return (
          <circle
            key={i}
            data-dot={linked ? "" : undefined}
            cx={10 + (i % COLS) * 20}
            cy={10 + Math.floor(i / COLS) * 20}
            r="7"
            style={linked ? ({ "--i": i } as CSSProperties) : undefined}
            className={linked ? "fill-beet-500" : "fill-none stroke-tide-300"}
            strokeWidth={linked ? undefined : 1.5}
          />
        );
      })}
    </svg>
  );
}

/** Weight change after 14 days on each diet: gain to the right, loss to the left. */
export function WeightBars({ visuals }: { visuals: Visuals }) {
  const w = visuals.weight;
  return (
    <div className="flex h-full w-full max-w-[20rem] flex-col justify-center gap-4">
      {[
        { label: w.upf, value: w.gain, side: "gain" as const },
        { label: w.unprocessed, value: w.loss, side: "loss" as const },
      ].map((row) => (
        <div key={row.side}>
          <p className="text-[length:var(--text-sm)] text-ink-2">{row.label}</p>
          <div className="relative mt-1 grid h-8 grid-cols-2">
            <span
              aria-hidden="true"
              className="absolute inset-y-[-4px] left-1/2 w-px bg-ink-3"
            />
            {row.side === "loss" ? (
              <span
                data-bar="loss"
                className="col-start-1 h-full origin-right rounded-l-md bg-tide-400"
              />
            ) : (
              <span
                data-bar="gain"
                className="col-start-2 h-full origin-left rounded-r-md bg-beet-500"
              />
            )}
          </div>
          <p
            className={`figure mt-1 font-display font-semibold ${
              row.side === "gain"
                ? "pl-[50%] text-beet-600"
                : "pr-[50%] text-right text-tide-700"
            }`}
          >
            {row.value}
          </p>
        </div>
      ))}
    </div>
  );
}
