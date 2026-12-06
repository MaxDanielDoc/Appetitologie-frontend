import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FACTS_ANCHOR, NEWSLETTER_PATH } from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { HeroMosaic } from "./HeroMosaic";

interface HeroProps {
  lang: Locale;
  hero: Dictionary["home"]["hero"];
}

/**
 * Stage hero, reversed: the experiment's name on seven parts, the client's four photos of
 * processed food on five, on a light teal field that bleeds off the right edge and sits clear
 * of the header, so the header's wave shows against paper. The text and the
 * rings settle once on load (the page's one entrance); the headline and the
 * photo show at once, as they are the likely LCP elements. Actions follow
 * the client's focus (client-focus.md R1): the facts first, then the
 * community (the newsletter for now); no consultation button here.
 */
export function Hero({ lang, hero }: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate">
      <div
        aria-hidden="true"
        className="absolute inset-y-[var(--space-2xl)] right-0 -z-10 hidden w-[40%] rounded-l-[3rem] bg-field lg:block"
      />
      <div className="container grid items-center gap-y-12 pt-14 pb-16 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-[var(--space-2xl)] lg:py-24">
        <div className="min-w-0">
          <h1
            id="hero-title"
            // No entrance on the headline: it is the LCP element, and fading
            // it in from transparent delays LCP until the fade starts.
            className="max-w-[16ch] text-[length:clamp(2.25rem,4.2vw+1rem,4.75rem)] text-tide-800"
          >
            {hero.title}
          </h1>
          <p className="lead rise mt-6 text-ink-2 [--i:1]">{hero.lead}</p>
          <div className="rise mt-10 flex flex-wrap gap-3 [--i:2]">
            <Button asChild size="lg">
              <a href={`#${FACTS_ANCHOR}`}>{hero.primary}</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={localizedHref(lang, NEWSLETTER_PATH)}>
                {hero.secondary}
              </Link>
            </Button>
          </div>
        </div>
        <div className="px-6 lg:px-0">
          <HeroMosaic alts={hero.images} />
        </div>
      </div>
    </section>
  );
}
