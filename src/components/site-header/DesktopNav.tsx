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

// Compact at 1280px so the brand, six items and DE/EN share one row; a
// little roomier from 1536px.
const itemBase =
  "relative h-11 rounded-md bg-transparent data-active:bg-transparent px-2 text-[0.875rem] font-medium whitespace-nowrap text-ink transition-colors hover:bg-tide-200/70 hover:text-tide-900 active:translate-y-px data-open:bg-tide-200/70 data-open:text-tide-800 2xl:px-3 2xl:text-[0.95rem]";
const activeMarker =
  "text-tide-800 after:absolute after:inset-x-2 after:bottom-1 after:h-0.5 after:rounded-full after:bg-beet 2xl:after:inset-x-3";

/** The menu in the header's one row from 1280px (xl), on shadcn's NavigationMenu (Radix). */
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
      className="static hidden min-w-0 max-w-none flex-1 justify-center xl:flex [&>div]:static!"
    >
      <NavigationMenuList className="gap-0.5 2xl:gap-1">
        {PRIMARY_NAV.map((item) => {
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
                    className={cn(itemBase, "inline-flex items-center", tone)}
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
