"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  locales,
  localizedHref,
  toLogicalPath,
  type Locale,
} from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface LanguageSwitchProps {
  lang: Locale;
  dict: Pick<Dictionary, "a11y" | "language">;
  className?: string;
  onNavigate?: () => void;
}

/** DE / EN links to the same page in the other language. */
export function LanguageSwitch({
  lang,
  dict,
  className = "",
  onNavigate,
}: LanguageSwitchProps) {
  const path = toLogicalPath(usePathname());

  return (
    <ul
      aria-label={dict.a11y.languageSwitch}
      className={`flex items-center gap-1 ${className}`}
    >
      {locales.map((l) => {
        const current = l === lang;
        return (
          <li key={l}>
            <Link
              href={localizedHref(l, path)}
              hrefLang={l}
              lang={l}
              aria-current={current ? "true" : undefined}
              onClick={onNavigate}
              className={`inline-flex h-11 min-w-11 items-center justify-center rounded-md px-2 text-sm transition-colors active:translate-y-px ${
                current
                  ? "bg-tide-200/70 font-semibold text-tide-900"
                  : "text-ink-muted hover:text-teal"
              }`}
            >
              {l.toUpperCase()}
              {/* Name = visible code + language name (WCAG 2.5.3, label in name). */}
              <span className="sr-only">, {dict.language[l]}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
