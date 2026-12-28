import Link from "next/link";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FACTS_ANCHOR, NEWSLETTER_PATH } from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { HeroUpfBackdrop } from "./HeroUpfBackdrop";
import { HeroByline } from "./HeroByline";
import { HeroTitle } from "./HeroTitle";

interface HeroProps {
  lang: Locale;
  hero: Dictionary["home"]["hero"];
  doctor: Dictionary["home"]["doctor"];
}

/**
 * Full-bleed dark landing hero:
 * - Vivid, high-resolution UPF photography cycling cleanly behind the title.
 * - Kinetic capsule title above an ECG heartbeat line (HeroTitle): capsules
 *   fly in and fuse into solid letters; the review preview can switch to
 *   letter capsules or the monitor sweep. A real <h1> is always in the DOM.
 */
export function Hero({ lang, hero, doctor }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-hero text-hero-ink-2"
    >
      <HeroUpfBackdrop labels={hero.slides} />

      <div className="relative z-20 container py-20 lg:py-28 [@media(min-width:1024px)_and_(max-height:820px)]:pt-[4.25rem] [@media(min-width:1024px)_and_(max-height:820px)]:pb-8">
        <div className="mx-auto max-w-[68rem] text-center">
          <p className="rise inline-flex items-center gap-2.5 rounded-full border border-hero-gold/55 bg-hero/80 px-4 py-1.5 text-[length:var(--text-xs)] font-semibold tracking-[0.16em] text-hero-gold uppercase backdrop-blur-sm [--i:0]">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-hero-accent"
            />
            {hero.eyebrow}
          </p>

          <HeroTitle
            title={hero.title}
            subtitle={
              <p className="lead rise relative mx-auto mt-1 max-w-[44ch] text-[length:clamp(1.15rem,0.55vw+1rem,1.5rem)] font-medium text-hero-ink-2 drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] [--i:1]">
                {hero.lead}
              </p>
            }
          />
          <HeroByline lang={lang} doctor={doctor} />

          <div className="rise mt-10 flex flex-wrap items-center justify-center gap-4 [--i:2] [@media(min-width:1024px)_and_(max-height:820px)]:mt-6">
            <Button
              asChild
              size="lg"
              className="bg-alert px-7 text-on-alert shadow-panel hover:bg-alert-strong"
            >
              <a href={`#${FACTS_ANCHOR}`}>
                {hero.primary}
                <ArrowDownIcon
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover/button:translate-y-0.5"
                />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-hero-ink-2/60 bg-hero/75 px-7 text-hero-ink-2 backdrop-blur-sm hover:border-hero-gold hover:bg-hero-raised hover:text-hero-ink"
            >
              <Link href={localizedHref(lang, NEWSLETTER_PATH)}>
                {hero.secondary}
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
