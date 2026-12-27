import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_PATH } from "@/config/navigation";
import { NEWSLETTER_PATH, UPF_EDUCATORS_PATH } from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface CommunityBandProps {
  lang: Locale;
  community: Dictionary["home"]["community"];
}

export function CommunityBand({ lang, community }: CommunityBandProps) {
  return (
    <section
      aria-labelledby="community-title"
      className="bg-night pt-8 pb-20 lg:pt-12 lg:pb-24"
    >
      <div className="container">
        <div className="rounded-3xl border border-leaf-deep/50 bg-gradient-to-br from-leaf-night via-leaf-night-2 to-night px-6 py-12 text-night-ink-2 shadow-panel sm:px-12 sm:py-16 lg:px-16">
          <p className="text-[length:var(--text-xs)] font-semibold tracking-[0.18em] text-gold uppercase">
            {community.kicker}
          </p>
          <h2 id="community-title" className="mt-3 max-w-[28ch] text-night-ink">
            {community.title}
          </h2>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-alert px-7 text-on-alert hover:bg-alert-strong"
            >
              <Link href={localizedHref(lang, NEWSLETTER_PATH)}>
                {community.join}
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-night-ink-2 px-7 text-night hover:bg-leaf-wash"
            >
              <Link href={localizedHref(lang, UPF_EDUCATORS_PATH)}>
                {community.who}
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-leaf-pale/55 bg-transparent px-7 text-night-ink-2 hover:border-night-ink-2 hover:bg-night-raised hover:text-night-ink"
            >
              <Link href={localizedHref(lang, CONTACT_PATH)}>
                {community.contact}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
