import Link from "next/link";
import { WaveEdge } from "@/components/decor/WaveEdge";
import { Button } from "@/components/ui/button";
import { CONTACT_PATH } from "@/config/navigation";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { DesktopNav } from "./DesktopNav";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

interface SiteHeaderProps {
  lang: Locale;
  dict: Dictionary;
}

/**
 * Site header (requirement.md 1.1, 1.2): one row on a teal band whose lower
 * edge is the site's layered wave, hanging over the page.
 * Phones/tablets: logo, Contact button and menu button.
 * Desktop (1280px+): logo left, the six menu items, then DE/EN; the Contact
 * button joins from 1440px (below that, contact sits in "About & Contact").
 */
export function SiteHeader({ lang, dict }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-field">
      <WaveEdge
        hanging
        className="absolute inset-x-0 top-[calc(100%-1px)] h-8 text-field md:h-12 xl:h-14"
        lineClassName="stroke-tide-300"
      />
      {/* Positioned so the wide Nutrition panel spans the container. */}
      <div className="relative container flex h-16 items-center gap-2 sm:gap-3 xl:h-[4.5rem] xl:gap-6 2xl:gap-8">
        <Logo lang={lang} brand={dict.brand} />
        <DesktopNav lang={lang} dict={dict} />
        <div className="ml-auto flex items-center gap-1 sm:gap-3 xl:ml-0">
          <LanguageSwitch lang={lang} dict={dict} className="hidden xl:flex" />
          <Button asChild className="px-3 sm:px-5 xl:hidden min-[90rem]:inline-flex">
            <Link href={localizedHref(lang, CONTACT_PATH)}>{dict.nav.contact}</Link>
          </Button>
          <MobileMenu lang={lang} dict={dict} />
        </div>
      </div>
    </header>
  );
}
