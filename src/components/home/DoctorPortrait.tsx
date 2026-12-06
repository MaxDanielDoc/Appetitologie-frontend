import Image from "next/image";
import Link from "next/link";
import { StethoscopeIcon } from "lucide-react";
import portrait from "@/assets/images/dr-med-max-dienel-portrait.jpg";
import { PlateRings } from "@/components/decor/PlateRings";
import { ABOUT_PATH } from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { textLink } from "@/components/ui/styles";

interface DoctorPortraitProps {
  lang: Locale;
  doctor: Dictionary["home"]["doctor"];
}

/**
 * About Dr. Max (client draft, block H4) as one wide panel: portrait, his
 * three sentences, the qualifications (credibility for the physician
 * audience, client-focus.md R3) and the link to About. It leads into the
 * conditions, so the doctor is known before his recommendations are.
 */
export function DoctorPortrait({ lang, doctor }: DoctorPortraitProps) {
  return (
    <section aria-labelledby="doctor-title" className="py-[var(--section-gap)]">
      <div data-reveal className="container">
        <div className="relative isolate grid items-center gap-y-10 overflow-hidden rounded-panel bg-tide-50 p-6 sm:p-10 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-x-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-x-[var(--space-2xl)] lg:p-14">
          <PlateRings className="-right-24 -bottom-32 -z-10 size-96 text-tide-200" />
          <Image
            src={portrait}
            alt={doctor.imageAlt}
            placeholder="blur"
            // 20rem column from 1024px, 16rem from 768px, the panel width
            // (screen minus gutters and padding) on phones, capped at 20rem.
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 256px, min(320px, calc(100vw - 80px))"
            className="aspect-[866/1196] w-full max-w-xs rounded-lg object-cover shadow-raise outline outline-1 -outline-offset-1 outline-ink/10"
          />
          <div>
            <h2 id="doctor-title" className="text-tide-800">
              {doctor.title}
            </h2>
            <p className="lead mt-5 max-w-[52ch] text-ink">{doctor.text}</p>
            <ul
              aria-label={doctor.qualificationsLabel}
              className="mt-8 grid border-t border-tide-200 sm:grid-cols-2 sm:gap-x-[var(--gap-columns)]"
            >
              {doctor.qualifications.map((q) => (
                <li
                  key={q}
                  className="flex items-start gap-3 border-b border-tide-200 py-3 text-ink-2"
                >
                  <StethoscopeIcon
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-tide-600"
                  />
                  {q}
                </li>
              ))}
            </ul>
            <Link
              href={localizedHref(lang, ABOUT_PATH)}
              className={`mt-6 ${textLink}`}
            >
              {doctor.link}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
