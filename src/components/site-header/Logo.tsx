import Link from "next/link";
import { PlateMark } from "@/components/brand/PlateMark";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface LogoProps {
  lang: Locale;
  brand: Dictionary["brand"];
}

/**
 * Logotype: a plate with a bite taken out of it (appetite) beside the
 * "Appetitologie" wordmark set in Literata, with Dr. Max's name beneath.
 */
export function Logo({ lang, brand }: LogoProps) {
  return (
    <Link
      href={localizedHref(lang, "/")}
      className="group flex shrink-0 items-center gap-2.5 rounded-sm"
    >
      <PlateMark
        className="size-[30px]"
        plateClassName="fill-teal transition-colors group-hover:fill-teal-deep"
      />
      <span className="flex flex-col">
        <span className="font-display text-lg leading-none font-semibold tracking-[-0.015em] text-teal-deep sm:text-xl">
          {brand.name}
        </span>
        <span className="mt-1 text-[0.72rem] leading-none text-ink-muted sm:text-xs">
          {brand.byline}
          {/* The link's name is the visible text plus this hint, so it starts
              with what sighted users see (WCAG 2.5.3, label in name). */}
          <span className="sr-only">, {brand.homeHint}</span>
        </span>
      </span>
    </Link>
  );
}
