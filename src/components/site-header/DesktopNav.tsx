"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "cn";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  PANEL_LINKS,
  PRIMARY_NAV,
  isItemActive,
  isPathActive,
} from "@/config/navigation";
import { localizedHref, toLogicalPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { NutritionLinks } from "./NutritionLinks";

interface DesktopNavProps {
  lang: Locale;
  dict: Dictionary;
}

// One size at every desktop width: the container stops growing at 1440px,
// so a larger size above it would only crowd the row.
const itemBase =
  "relative h-11 rounded-md bg-transparent data-active:bg-transparent px-1.5 text-[0.9375rem] font-semibold whitespace-nowrap text-ink transition-colors hover:bg-tide-200/70 hover:text-tide-900 active:translate-y-px data-open:bg-tide-200/70 data-open:text-tide-800";
// Consultation: a filled button in the site's accent, set apart from the links.
const buttonItem =
  "ml-1.5 inline-flex h-10 items-center rounded-full bg-alert px-4 text-[0.9375rem] font-semibold whitespace-nowrap text-on-alert shadow-raise transition-colors hover:bg-alert-strong active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alert aria-[current]:ring-2 aria-[current]:ring-alert/40 aria-[current]:ring-offset-2 aria-[current]:ring-offset-field";
const activeMarker =
  "text-tide-800 after:absolute after:inset-x-1.5 after:bottom-1 after:h-0.5 after:rounded-full after:bg-beet";

/**
 * The menu in the header's one row from 1440px, on shadcn's NavigationMenu
 * (Radix). Home is left out here: the logo links home, and seven items do
 * not fit beside it. Phones, tablets and the footer keep Home.
 */
export function DesktopNav({ lang, dict }: DesktopNavProps) {
  const currentPath = toLogicalPath(usePathname());
  const [openItem, setOpenItem] = useState("");
  const close = () => setOpenItem("");

  return (
    <NavigationMenu
      viewport={false}
      value={openItem}
      onValueChange={setOpenItem}
      aria-label={dict.a11y.mainNav}
      // The root and Radix's wrapper div (relative via an inline style, hence
      // the !important) are made static, so the wide panel
      // positions against the header's container and spans it.
      className="static hidden min-w-0 max-w-none flex-1 justify-center min-[90rem]:flex [&>div]:static!"
    >
      <NavigationMenuList className="gap-0.5">
        {PRIMARY_NAV.filter((item) => item.key !== "home").map((item) => {
          const label = dict.nav[item.key];
          const active = isItemActive(item, currentPath);
          const tone = active ? activeMarker : "";

          if (!item.panel) {
            const exact = currentPath === item.path;
            return (
              <NavigationMenuItem key={item.key}>
                <NavigationMenuLink asChild active={exact}>
                  <Link
                    href={localizedHref(lang, item.path)}
                    aria-current={exact ? "page" : active ? "true" : undefined}
                    className={item.button ? buttonItem : cn(itemBase, "inline-flex items-center", tone)}
                  >
                    {label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            );
          }

          const panel = item.panel;
          const isNutrition = panel === "nutrition";
          return (
            <NavigationMenuItem
              key={item.key}
              value={panel}
              // The wide panel spans the nav row, so its item must not be the
              // positioning parent; the list dropdowns stay under their triggers.
              className={isNutrition ? "static" : undefined}
            >
              <NavigationMenuTrigger className={cn(itemBase, tone)}>
                {label}
              </NavigationMenuTrigger>
              <NavigationMenuContent
                className={cn(
                  "bg-paper-raised",
                  isNutrition
                    ? "right-[var(--gutter)] left-[var(--gutter)] w-auto p-8 md:w-auto"
                    : "w-64 p-2 md:w-64",
                )}
              >
                {isNutrition ? (
                  <NutritionLinks
                    lang={lang}
                    dict={dict}
                    currentPath={currentPath}
                    variant="panel"
                    onNavigate={close}
                  />
                ) : (
                  <ul className="flex flex-col">
                    {PANEL_LINKS[panel].map((l) => {
                      const linkActive = isPathActive(currentPath, l.path);
                      return (
                        <li key={l.key}>
                          <NavigationMenuLink asChild active={linkActive}>
                            <Link
                              href={localizedHref(lang, l.path)}
                              aria-current={linkActive ? "page" : undefined}
                              onClick={close}
                              className={cn(
                                "block rounded-md px-3 py-2.5 text-[0.95rem] hover:bg-tide-50 hover:text-tide-800",
                                linkActive ? "text-beet" : "text-ink",
                              )}
                            >
                              {dict.nav[l.key]}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </NavigationMenuContent>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
