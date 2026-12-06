import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDownIcon } from "lucide-react";
import anatomy from "@/assets/images/back-muscles-anatomy.jpg";
import { HOME_CONDITIONS } from "@/config/home";
import { TOPIC_ICONS } from "@/config/icons";
import { NUTRITION_SECTION_PATH } from "@/config/navigation";
import { buttonVariants } from "@/components/ui/button";
import { textLink } from "@/components/ui/styles";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";
import { EvidenceMark, type EvidenceLevel } from "./EvidenceMark";

interface HealthSectionProps {
  lang: Locale;
  healthy: Dictionary["home"]["healthy"];
}

/** Where back and joint pain sits on the client's anatomy photo, in % of the plate. */
const SPOTS = [
  { x: 50, y: 27 },
  { x: 28, y: 45 },
  { x: 72, y: 45 },
  { x: 50, y: 78 },
] as const;

/** Top edge of each evidence step, strongest (solid, dark) to experience based (dashed). */
const STEP_EDGES = [
  "border-tide-700",
  "border-tide-500",
  "border-tide-300",
  "border-dashed border-tide-300",
] as const;

/**
 * "Relieving symptoms, getting healthy" (client draft, block H5). The
 * client's anatomy photo on the brand's plate, its pain spots marked with a
 * slow pulse; beside it the evidence key as a four-step scale, strongest
 * first, so readers know how to weigh a recommendation before they open the
 * conditions. Those sit in a native <details>: hidden until "Show
 * conditions" as the draft asks, yet in the server HTML and without script.
 */
export function HealthSection({ lang, healthy }: HealthSectionProps) {
  return (
    <section
      aria-labelledby="healthy-title"
      className="pb-[var(--section-gap-l)]"
    >
      <div data-reveal className="container">
        <div className="grid items-center gap-y-14 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
          <figure className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[26rem] lg:col-span-5 lg:max-w-none">
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              fill="none"
              className="diagram absolute inset-0 size-full"
            >
              <circle
                cx="50"
                cy="50"
                r="49"
                className="stroke-tide-200"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx="50"
                cy="50"
                r="45.5"
                strokeDasharray="1 2.5"
                className="stroke-beet-200"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="absolute inset-[8%] overflow-hidden rounded-full shadow-panel outline outline-1 -outline-offset-1 outline-ink/10">
              <Image
                src={anatomy}
                alt={healthy.imageAlt}
                placeholder="blur"
                // 5 of 12 columns from 1024px (about 450px at the cap), up to
                // 26rem below that, minus the plate's 8% rim on each side.
                sizes="(min-width: 1440px) 450px, (min-width: 1024px) 32vw, 360px"
                className="size-full object-cover"
              />
              {SPOTS.map((s) => (
                <span
                  key={`${s.x}-${s.y}`}
                  aria-hidden="true"
                  style={{ left: `${s.x}%`, top: `${s.y}%` } as CSSProperties}
                  className="absolute size-4 -translate-x-1/2 -translate-y-1/2"
                >
                  <span className="spot-pulse absolute inset-0 rounded-full bg-beet-300" />
                  <span className="absolute inset-0 rounded-full border-2 border-paper bg-beet-500" />
                </span>
              ))}
            </div>
          </figure>

          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="healthy-title" className="max-w-[18ch] text-tide-800">
              {healthy.title}
            </h2>
            <p className="mt-5 max-w-[40ch] font-display text-[length:var(--text-title)] leading-snug text-ink-2">
              {healthy.lead}
            </p>

            <p className="mt-[var(--space-xl)] text-ink-2">
              {healthy.legendTitle}
            </p>
            <ol className="mt-5 grid gap-x-[var(--gap-columns)] gap-y-6 sm:grid-cols-2">
              {healthy.levels.map((l, i) => (
                <li
                  key={l.name}
                  className={cn("border-t-4 pt-4", STEP_EDGES[i])}
                >
                  <span className="flex items-center gap-2.5">
                    <EvidenceMark
                      level={i as EvidenceLevel}
                      className="size-5"
                    />
                    <strong className="font-semibold text-tide-900">
                      {l.name}
                    </strong>
                  </span>
                  <span className="mt-1.5 block text-[length:var(--text-sm)] leading-snug text-ink-2">
                    {l.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <details className="group mt-[var(--space-2xl)] rounded-panel bg-tide-50 p-6 sm:p-8">
          <summary
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-fit cursor-pointer list-none [&::-webkit-details-marker]:hidden",
            )}
          >
            <span className="group-open:hidden">{healthy.show}</span>
            <span className="hidden group-open:inline">{healthy.hide}</span>
            <ChevronDownIcon
              aria-hidden="true"
              className="size-5 transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_CONDITIONS.map((c) => {
              const Icon = TOPIC_ICONS[c.key];
              return (
                <li key={c.key} className="flex">
                  <Link
                    href={localizedHref(lang, c.path)}
                    className="group/link flex w-full items-center gap-3 rounded-lg bg-paper-raised px-4 py-3.5 text-ink ring-1 ring-tide-100 transition-colors hover:bg-tide-600 hover:text-paper hover:ring-tide-600 active:translate-y-px"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-tide-50 text-tide-700 transition-colors group-hover/link:bg-tide-500 group-hover/link:text-paper">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    {healthy.conditions[c.key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </details>

        <Link
          href={localizedHref(lang, NUTRITION_SECTION_PATH)}
          className={`mt-6 ${textLink}`}
        >
          {healthy.all}
        </Link>
      </div>
    </section>
  );
}
