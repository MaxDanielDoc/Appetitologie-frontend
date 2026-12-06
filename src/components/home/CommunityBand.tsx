import Link from "next/link";
import { PlateRings } from "@/components/decor/PlateRings";
import { Button } from "@/components/ui/button";
import { HOME_UPDATED, NEWSLETTER_PATH } from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface CommunityBandProps {
  lang: Locale;
  community: Dictionary["home"]["community"];
  updatedLabel: string;
}

/**
 * The page's closing action (client-focus.md R1, Q-B): join the community,
 * which is the newsletter for now. Then the page's "last updated" line from
 * the client's draft footer, from a real content-change date.
 */
export function CommunityBand({
  lang,
  community,
  updatedLabel,
}: CommunityBandProps) {
  const updated = new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(HOME_UPDATED));

  return (
    <section
      aria-labelledby="community-title"
      className="pb-[var(--section-gap)]"
    >
      <div className="container">
        <div className="relative isolate overflow-hidden rounded-panel bg-field px-6 py-12 sm:px-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-[var(--gap-columns)] lg:px-16 lg:py-16">
          <PlateRings className="-right-28 -bottom-40 -z-10 size-[28rem] text-tide-300" />
          <div className="lg:col-span-7">
            <h2 id="community-title" className="text-tide-900">
              {community.title}
            </h2>
            <p className="lead mt-4 max-w-[52ch] text-ink-2">
              {community.text}
            </p>
          </div>
          <div className="mt-8 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:justify-self-end">
            <Button asChild size="lg">
              <Link href={localizedHref(lang, NEWSLETTER_PATH)}>
                {community.link}
              </Link>
            </Button>
          </div>
        </div>
        <p className="mt-6 text-[length:var(--text-sm)] text-ink-3">
          {updatedLabel}: <time dateTime={HOME_UPDATED}>{updated}</time>
        </p>
      </div>
    </section>
  );
}
