import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { GNE_ORDER, GNE_PAGES, type GnePageKey } from "@/config/gne";
import { localizedHref, type Locale } from "@/i18n/config";
import type { GneContent } from "@/content/gne";

interface GnePageHeaderProps {
  lang: Locale;
  section: GneContent["section"];
  current: GnePageKey;
  title: string;
  lead?: ReactNode;
  /** Right-hand column (the landing's photo); the header is one column without it. */
  aside?: ReactNode;
}

/**
 * Header of every page in the Global Nutrition Experiment section:
 * breadcrumbs, the section's six pages (scrolls sideways on phones), then
 * the page's own H1 and lead. Server-rendered; no script.
 */
export function GnePageHeader({ lang, section, current, title, lead, aside }: GnePageHeaderProps) {
  const crumbs = [
    { label: section.home, href: localizedHref(lang, "/") },
    ...(current === "landing"
      ? []
      : [{ label: section.name, href: localizedHref(lang, GNE_PAGES.landing) }]),
  ];

  return (
    <header className="container pt-10 lg:pt-14">
      <nav aria-label={section.breadcrumbLabel}>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[length:var(--text-sm)] text-ink-3">
          {crumbs.map((c) => (
            <li key={c.href} className="flex items-center gap-1.5">
              <Link href={c.href} className="rounded-sm underline-offset-4 hover:text-tide-800 hover:underline">
                {c.label}
              </Link>
              <ChevronRightIcon aria-hidden="true" className="size-3.5 text-tide-300" />
            </li>
          ))}
          <li aria-current="page" className="text-ink-2">
            {current === "landing" ? section.name : section.nav[current]}
          </li>
        </ol>
      </nav>

      <nav aria-label={section.subnavLabel} className="-mx-[var(--gutter)] mt-5 overflow-x-auto px-[var(--gutter)] [scrollbar-width:thin]">
        <ul className="flex w-max gap-1 border-b border-rule">
          {GNE_ORDER.map((key) => {
            const active = key === current;
            return (
              <li key={key}>
                <Link
                  href={localizedHref(lang, GNE_PAGES[key])}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex h-11 items-center rounded-t-md px-3 text-[length:var(--text-sm)] whitespace-nowrap transition-colors hover:bg-tide-50 hover:text-tide-800",
                    active
                      ? "font-semibold text-tide-800 after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-full after:bg-beet"
                      : "text-ink-2",
                  )}
                >
                  {section.nav[key]}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        className={cn(
          "pt-[var(--space-2xl)] pb-[var(--space-xl)]",
          aside && "grid items-center gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-[var(--space-2xl)]",
        )}
      >
        <div className="min-w-0">
          <h1 className="max-w-[20ch] text-[length:var(--text-display-s)] text-tide-800">{title}</h1>
          {lead ? <div className="lead mt-6 text-ink-2">{lead}</div> : null}
        </div>
        {aside}
      </div>
    </header>
  );
}
