import Link from "next/link";
import { cacheLife } from "next/cache";
import { PlateMark } from "@/components/brand/PlateMark";
import { WaveEdge } from "@/components/decor/WaveEdge";
import { PRIMARY_NAV } from "@/config/navigation";
import { IMPRESSUM_PATH, PRIVACY_PATH, SITE_UPDATED } from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface SiteFooterProps {
  lang: Locale;
  dict: Dictionary;
}

/**
 * The year for "© 2019-<current year>" (requirement 1.13). Cached for a day,
 * so the page stays prerendered and the year rolls over within a day of New Year.
 */
async function currentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const footerLink =
  "inline-flex min-h-11 items-center text-night-ink-2 underline-offset-4 transition-colors hover:text-night-ink hover:underline active:translate-y-px";

/**
 * Mast footer: the plate and wordmark large over the site's links, then the
 * legal line and the medical disclaimer from the client's draft. It opens
 * with the site's wave, out of the paper page above.
 */
export async function SiteFooter({ lang, dict }: SiteFooterProps) {
  const year = await currentYear();
  const asOf = new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(SITE_UPDATED));

  return (
    <footer className="mt-auto bg-night-deep text-night-ink-2">
      <WaveEdge className="bg-night text-night-deep" />
      <div className="container py-[var(--section-gap-s)]">
        <p className="flex items-center gap-[0.3em] font-display text-[length:var(--text-display-s)] leading-none font-semibold tracking-[-0.02em]">
          <PlateMark
            className="size-[0.85em]"
            plateClassName="fill-leaf"
            ringClassName="stroke-field-ink"
          />
          {dict.brand.name}
        </p>
        <p className="mt-3 text-night-muted">{dict.brand.byline}</p>

        <nav aria-label={dict.a11y.footerNav} className="mt-[var(--space-2xl)] border-t border-night-line-strong pt-6">
          <ul className="grid gap-x-[var(--gap-columns)] sm:grid-cols-2 lg:grid-cols-3">
            {PRIMARY_NAV.map((item) => (
              <li key={item.key}>
                <Link href={localizedHref(lang, item.path)} className={footerLink}>
                  {dict.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 flex flex-col gap-x-8 gap-y-2 border-t border-night-line-strong pt-6 text-[length:var(--text-sm)] text-night-muted lg:flex-row lg:items-center lg:justify-between">
          <p>
            © 2019-{year} {dict.footer.copyrightOwner}
          </p>
          <p>{dict.footer.address}</p>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <Link href={localizedHref(lang, IMPRESSUM_PATH)} className={footerLink}>
                {dict.footer.impressum}
              </Link>
            </li>
            <li>
              <Link href={localizedHref(lang, PRIVACY_PATH)} className={footerLink}>
                {dict.footer.privacy}
              </Link>
            </li>
          </ul>
        </div>
        <p className="mt-6 max-w-[80ch] text-[length:var(--text-sm)] text-night-faint">
          {dict.footer.disclaimer} {dict.footer.asOf}: <time dateTime={SITE_UPDATED}>{asOf}</time>
        </p>
      </div>
    </footer>
  );
}
