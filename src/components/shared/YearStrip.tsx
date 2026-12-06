import { FactoryIcon, LeafIcon, WheatIcon } from "lucide-react";
import { YEAR_STRIP_SHARES } from "@/config/home";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * The three eras in strip order (stone age, agriculture, industry): each
 * legend entry takes its segment's colour for its edge and its icon.
 */
const ERAS = [
  { Icon: LeafIcon, edge: "border-tide-200", tone: "text-tide-200" },
  { Icon: WheatIcon, edge: "border-tide-400", tone: "text-tide-400" },
  { Icon: FactoryIcon, edge: "border-beet-300", tone: "text-beet-300" },
] as const;

interface YearStripProps {
  experiment: Dictionary["home"]["experiment"];
  className?: string;
}

/**
 * Human history compressed into one year, drawn to scale for a deep teal
 * surface: the strip grows from the left as it scrolls in, and industrial
 * food arrives as the last 39 minutes. Shared by the home teaser and the
 * Global Nutrition Experiment landing.
 */
export function YearStrip({ experiment, className }: YearStripProps) {
  return (
    <figure className={className}>
      <div
        data-strip-grow
        role="img"
        aria-label={experiment.stripLabel}
        className="chart flex h-12 w-full gap-px overflow-hidden rounded-md sm:h-16"
      >
        <div className="flex-1 bg-tide-200" />
        <div
          className="min-w-1.5 bg-tide-400"
          style={{ width: `${YEAR_STRIP_SHARES.agricultural}%` }}
        />
        <div
          className="min-w-1 bg-beet-300"
          style={{ width: `${YEAR_STRIP_SHARES.industrial}%` }}
        />
      </div>
      <figcaption>
        <ul className="mt-6 grid gap-x-[var(--gap-columns)] gap-y-4 sm:grid-cols-3">
          {experiment.legend.map((item, i) => {
            const era = ERAS[i];
            return (
              <li
                key={item.label}
                className={`border-t-4 pt-3 ${era?.edge ?? "border-tide-700"} ${
                  i > 0 ? "sm:text-right" : ""
                }`}
              >
                <span className="figure block font-display text-[length:var(--text-title)] font-semibold text-paper">
                  {item.value}
                </span>
                <span
                  className={`flex items-start gap-2 text-tide-100 ${i > 0 ? "sm:justify-end" : ""}`}
                >
                  {era && (
                    <era.Icon aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${era.tone}`} />
                  )}
                  {item.label}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-[length:var(--text-sm)] text-tide-200">
          {experiment.stripNote}
        </p>
      </figcaption>
    </figure>
  );
}
