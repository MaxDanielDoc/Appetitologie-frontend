"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { GneContent } from "@/content/gne";
import type { TimelineTheme } from "@/content/gne/types";
import { HistoricalTag } from "./HistoricalTag";
import { SourceCite } from "./SourceCite";

interface TimelineListProps {
  content: GneContent["timeline"];
  section: GneContent["section"];
}

type Filter = "all" | TimelineTheme;
const FILTERS: readonly Filter[] = ["all", "diet", "research", "health"];

const DOT: Record<TimelineTheme, string> = {
  diet: "bg-tide-400",
  research: "bg-tide-700",
  health: "bg-beet",
};

/**
 * The interactive timeline (requirement 3.2): every entry with its source.
 * The full list is server-rendered (B3); the theme filter only hides
 * entries in the browser, so nothing depends on script to be read.
 */
export function TimelineList({ content: c, section }: TimelineListProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = c.entries.filter((e) => filter === "all" || e.theme === filter);

  return (
    <div>
      <div role="group" aria-label={c.filterLabel} className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "inline-flex h-11 items-center gap-2 rounded-pill border px-4 text-[length:var(--text-sm)] transition-colors active:translate-y-px",
              filter === f
                ? "border-tide-600 bg-tide-600 font-semibold text-paper"
                : "border-rule bg-paper-raised text-ink-2 hover:border-tide-600 hover:text-tide-800",
            )}
          >
            {f !== "all" ? <span aria-hidden="true" className={cn("size-2.5 rounded-full", DOT[f])} /> : null}
            {c.themes[f]}
          </button>
        ))}
      </div>

      <ol className="relative mt-[var(--space-xl)] before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-tide-200 lg:before:left-[calc(25%+7px)]">
        {visible.map((e) => (
          <li key={e.id} id={e.id} className="relative grid gap-x-[var(--gap-columns)] pb-10 pl-9 last:pb-0 lg:grid-cols-4 lg:pl-0">
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-1.5 left-0 size-[15px] rounded-full ring-4 ring-paper lg:left-[25%]",
                DOT[e.theme],
              )}
            />
            <p className="figure font-display text-[length:var(--text-lg)] leading-snug font-semibold text-tide-700 lg:pr-6 lg:text-right">
              {e.date}
            </p>
            <div className="mt-1 lg:col-span-3 lg:mt-0 lg:pl-10">
              {e.historical ? <HistoricalTag label={section.historicalLabel} className="mb-2" /> : null}
              <h2 className="text-[length:var(--text-title)] text-tide-900">{e.title}</h2>
              <p className="mt-2 max-w-[65ch] text-ink-2">{e.text}</p>
              <SourceCite refs={e.sources} section={section} className="mt-3 max-w-[65ch]" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
