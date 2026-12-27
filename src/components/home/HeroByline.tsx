import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/images/dr-med-max-dienel-portrait.jpg";
import { ABOUT_PATH } from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface HeroBylineProps {
  lang: Locale;
  doctor: Dictionary["home"]["doctor"];
}

/**
 * Journal-style author credit under the hero title and heartbeat line: the
 * physician signs the message. His real portrait sits in a ring that pulses
 * with the ECG trace (globals.css, "Hero byline"); the whole badge links to
 * his profile. Server-rendered, so the credit is in the HTML.
 */
export function HeroByline({ lang, doctor }: HeroBylineProps) {
  const b = doctor.byline;
  return (
    <Link
      href={localizedHref(lang, ABOUT_PATH)}
      className="hero-byline group relative mx-auto mt-5 flex [@media(min-width:1024px)_and_(max-height:820px)]:mt-3 w-fit max-w-full items-center gap-4 rounded-[2.5rem] border border-hero-ink/20 bg-hero/55 py-2.5 pr-5 pl-2.5 text-left shadow-[0_12px_40px_rgb(0_0_0/0.45)] backdrop-blur-md transition-colors hover:border-hero-gold/70 hover:bg-hero/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hero-gold sm:gap-5 sm:pr-6"
    >
      <span className="hero-byline__portrait relative shrink-0">
        <Image
          src={portrait}
          alt=""
          sizes="72px"
          className="relative z-10 size-14 rounded-full border-2 border-hero-accent object-cover object-top sm:size-[4.5rem]"
        />
      </span>

      <span className="min-w-0">
        <span className="block text-[length:var(--text-sm)] text-hero-ink-2/90">{b.by}</span>
        <span className="block font-display text-[length:clamp(1.15rem,0.6vw+1rem,1.5rem)] leading-tight font-semibold text-hero-ink">
          {doctor.name}
        </span>
        <span className="mt-0.5 block text-[length:var(--text-sm)] leading-snug text-hero-ink-2/90">
          {b.qualifications}
        </span>
        {/* The years as text: a gold line on phones, read out (only) on wider screens. */}
        <span className="mt-0.5 block text-[length:var(--text-sm)] font-semibold text-hero-gold sm:sr-only">
          {b.yearsPrefix} {b.years} {b.yearsLabel}
        </span>
      </span>

      <span
        aria-hidden="true"
        className="hidden self-stretch border-l border-hero-ink/20 sm:block"
      />
      <span aria-hidden="true" className="hidden shrink-0 text-center sm:block">
        <span className="block text-[length:var(--text-xs)] text-hero-ink-2/90">{b.yearsPrefix}</span>
        <span className="block font-display text-[2.25rem] leading-none font-semibold text-hero-gold">
          {b.years}
        </span>
        <span className="mt-0.5 block text-[length:var(--text-xs)] text-hero-ink-2/90">{b.yearsLabel}</span>
      </span>
    </Link>
  );
}
