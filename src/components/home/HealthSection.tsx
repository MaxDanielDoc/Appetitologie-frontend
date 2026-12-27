import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ChevronRightIcon } from "lucide-react";
import anatomy from "@/assets/images/back-muscles-anatomy.jpg";
import { HOME_CONDITIONS } from "@/config/home";
import { TOPIC_ICONS } from "@/config/icons";
import { NUTRITION_SECTION_PATH } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface HealthSectionProps {
  lang: Locale;
  healthy: Dictionary["home"]["healthy"];
}

const SPOTS = [
  { x: 50, y: 27 },
  { x: 28, y: 45 },
  { x: 72, y: 45 },
  { x: 50, y: 78 },
] as const;

const DOT_COLORS = [
  "bg-leaf",
  "bg-leaf-soft",
  "bg-gold",
  "bg-alert",
] as const;

export function HealthSection({ lang, healthy }: HealthSectionProps) {
  return (
    <section
      aria-labelledby="healthy-title"
      className="bg-night py-16 text-night-ink-2 lg:py-24"
    >
      <div className="container">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <h2
              id="healthy-title"
              className="inline-block border-b-2 border-alert pb-2 text-night-ink"
            >
              {healthy.title}
            </h2>
            <p className="lead mt-6 max-w-[52ch] text-night-muted">
              {healthy.lead}
            </p>

            <p className="mt-8 text-[length:var(--text-sm)] font-medium text-night-faint">
              {healthy.legendTitle}
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {healthy.levels.map((l, i) => (
                <li
                  key={l.name}
                  className="flex items-start gap-2.5 text-[length:var(--text-sm)] text-night-muted"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 size-2.5 shrink-0 rounded-full ${DOT_COLORS[i] ?? "bg-leaf"}`}
                  />
                  <span>
                    <strong className="font-semibold text-night-ink">
                      {l.name}
                    </strong>{" "}
                    – {l.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <figure className="relative mx-auto w-full max-w-[18rem] overflow-hidden rounded-2xl border border-night-line bg-night-raised shadow-panel lg:col-span-4 lg:max-w-none">
            <Image
              src={anatomy}
              alt={healthy.imageAlt}
              placeholder="blur"
              sizes="(min-width: 1024px) 320px, 288px"
              className="aspect-[4/3] w-full object-cover"
            />
            {SPOTS.map((s) => (
              <span
                key={`${s.x}-${s.y}`}
                aria-hidden="true"
                style={{ left: `${s.x}%`, top: `${s.y}%` } as CSSProperties}
                className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2"
              >
                <span className="spot-pulse absolute inset-0 rounded-full bg-alert" />
                <span className="absolute inset-0 rounded-full border-2 border-night bg-alert" />
              </span>
            ))}
          </figure>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_CONDITIONS.map((c) => {
            const Icon = TOPIC_ICONS[c.key];
            return (
              <li key={c.key} className="flex">
                <Link
                  href={localizedHref(lang, c.path)}
                  className="group/link flex w-full items-center justify-between gap-3 rounded-2xl border border-night-line bg-night-raised px-5 py-4 text-[length:var(--text-sm)] font-semibold text-night-ink-2 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-leaf hover:bg-night-inset"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-night-inset text-leaf-soft">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span>{healthy.conditions[c.key]}</span>
                  </span>
                  <ChevronRightIcon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-leaf transition-transform duration-200 group-hover/link:translate-x-0.5"
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-10">
          <Button
            asChild
            size="lg"
            className="bg-leaf px-7 text-on-leaf hover:bg-leaf-strong"
          >
            <Link href={localizedHref(lang, NUTRITION_SECTION_PATH)}>
              {healthy.all}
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
