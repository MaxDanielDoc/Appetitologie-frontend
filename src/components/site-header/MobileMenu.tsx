"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { ChevronDownIcon, MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  PANEL_LINKS,
  PRIMARY_NAV,
  isItemActive,
  isPathActive,
  type PanelId,
} from "@/config/navigation";
import { localizedHref, toLogicalPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LanguageSwitch } from "./LanguageSwitch";
import { NutritionLinks } from "./NutritionLinks";

interface MobileMenuProps {
  lang: Locale;
  dict: Dictionary;
}

const rowClass =
  "flex flex-1 items-center py-4 text-left text-lg font-medium transition-colors hover:text-tide-600 active:translate-y-px";

/**
 * Phones and tablets (below 1440px): shadcn's Sheet (Radix Dialog) gives the
 * focus trap, scroll lock, Escape and the overlay.
 */
export function MobileMenu({ lang, dict }: MobileMenuProps) {
  const currentPath = toLogicalPath(usePathname());
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<PanelId | null>(null);

  // Close if the viewport grows into the desktop layout while open.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 90rem)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [open]);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setExpanded(null);
  };
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={dict.a11y.openMenu}
          className="hover:bg-tide-200/70 aria-expanded:bg-tide-200/70 min-[90rem]:hidden"
        >
          <MenuIcon className="size-6" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        closeLabel={dict.a11y.closeMenu}
        aria-describedby={undefined}
        className="gap-0 overflow-y-auto overscroll-contain bg-paper p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md"
      >
        <SheetTitle className="sr-only">{dict.a11y.mainNav}</SheetTitle>
        <nav aria-label={dict.a11y.mainNav} className="flex min-h-full flex-col px-6 pt-16">
          <ul className="divide-y divide-rule border-y border-rule">
            {PRIMARY_NAV.map((item) => {
              const label = dict.nav[item.key];
              const active = isItemActive(item, currentPath);
              const current = currentPath === item.path ? "page" : active ? "true" : undefined;
              const tone = active ? "text-beet" : "text-ink";
              const href = localizedHref(lang, item.path);

              if (item.button) {
                return (
                  <li key={item.key} className="flex py-4">
                    <Link
                      href={href}
                      aria-current={current}
                      onClick={close}
                      className="inline-flex h-12 w-full items-center justify-center rounded-full bg-alert px-6 text-lg font-semibold text-on-alert shadow-raise transition-colors hover:bg-alert-strong active:translate-y-px"
                    >
                      {label}
                    </Link>
                  </li>
                );
              }

              if (!item.panel) {
                return (
                  <li key={item.key} className="flex">
                    <Link href={href} aria-current={current} onClick={close} className={cn(rowClass, tone)}>
                      {label}
                    </Link>
                  </li>
                );
              }

              const panel = item.panel;
              const isOpen = expanded === panel;
              return (
                <li key={item.key}>
                  <div className="flex items-center gap-2">
                    <Link href={href} aria-current={current} onClick={close} className={cn(rowClass, tone)}>
                      {label}
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-expanded={isOpen}
                      aria-controls={`mobile-panel-${panel}`}
                      aria-label={label}
                      onClick={() => setExpanded(isOpen ? null : panel)}
                      className="-mr-2"
                    >
                      <ChevronDownIcon
                        aria-hidden="true"
                        className={cn("size-5 transition-transform duration-200", isOpen && "rotate-180")}
                      />
                    </Button>
                  </div>
                  {isOpen && (
                    <div id={`mobile-panel-${panel}`} className="pl-1">
                      {panel === "nutrition" ? (
                        <NutritionLinks
                          lang={lang}
                          dict={dict}
                          currentPath={currentPath}
                          variant="drawer"
                          onNavigate={close}
                        />
                      ) : (
                        <ul className="flex flex-col pb-3">
                          {PANEL_LINKS[panel].map((l) => {
                            const linkActive = isPathActive(currentPath, l.path);
                            return (
                              <li key={l.key}>
                                <Link
                                  href={localizedHref(lang, l.path)}
                                  aria-current={linkActive ? "page" : undefined}
                                  onClick={close}
                                  className={cn(
                                    "block py-2.5 transition-colors hover:text-tide-600",
                                    linkActive ? "text-beet" : "text-ink",
                                  )}
                                >
                                  {dict.nav[l.key]}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-auto py-6">
            <LanguageSwitch lang={lang} dict={dict} onNavigate={close} />
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
