import Link from "next/link";
import { cacheLife } from "next/cache";
import { PlateMark } from "@/components/brand/PlateMark";
import { WaveEdge } from "@/components/decor/WaveEdge";
import { CONTACT_PATH, PRIMARY_NAV } from "@/config/navigation";
import { IMPRESSUM_PATH, PRIVACY_PATH, REFERENCES_PATH } from "@/config/home";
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
  "inline-flex min-h-11 items-center text-tide-100 underline-offset-4 transition-colors hover:text-paper hover:underline active:translate-y-px";

/**
 * Mast footer: the plate and wordmark large over the site's links, then the
 * legal line and the medical disclaimer from the client's draft. It opens
 * with the site's wave, out of the paper page above.
 */
export async function SiteFooter({ lang, dict }: SiteFooterProps) {
  const year = await currentYear();

  return (
    <footer className="mt-auto bg-field-ink text-paper">
      <WaveEdge className="bg-paper text-field-ink" />
      <div className="container py-[var(--section-gap-s)]">
        <p className="flex items-center gap-[0.3em] font-display text-[length:var(--text-display-s)] leading-none font-semibold tracking-[-0.02em]">
          <PlateMark
            className="size-[0.85em]"
            plateClassName="fill-tide-300"
            ringClassName="stroke-field-ink"
          />
          {dict.brand.name}
        </p>
        <p className="mt-3 text-tide-100">{dict.brand.byline}</p>

        <nav aria-label={dict.a11y.footerNav} className="mt-[var(--space-2xl)] border-t border-tide-800 pt-6">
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

        <div className="mt-10 flex flex-col gap-x-8 gap-y-2 border-t border-tide-800 pt-6 text-[length:var(--text-sm)] text-tide-100 lg:flex-row lg:items-center lg:justify-between">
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
            <li>
              <Link href={localizedHref(lang, REFERENCES_PATH)} className={footerLink}>
                {dict.footer.references}
              </Link>
            </li>
            <li>
              <Link href={localizedHref(lang, CONTACT_PATH)} className={footerLink}>
                {dict.nav.contact}
              </Link>
            </li>
          </ul>
        </div>
        <p className="mt-6 max-w-[80ch] text-[length:var(--text-sm)] text-tide-200">{dict.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
