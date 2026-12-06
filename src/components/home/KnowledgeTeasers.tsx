import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import familyPhoto from "@/assets/images/family-photo-generations.jpg";
import pyramidPhoto from "@/assets/images/food-pyramid-real-food.jpg";
import { GENERATIONS_PATH, RECOMMENDATIONS_PATH } from "@/config/home";
import { PlateRings } from "@/components/decor/PlateRings";
import { textLink } from "@/components/ui/styles";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface KnowledgeTeasersProps {
  lang: Locale;
  knowledge: Dictionary["home"]["knowledge"];
}

interface TeaserProps {
  id: string;
  picture: ReactNode;
  title: string;
  subtitle: string;
  text: string;
  link: string;
  href: string;
}

function Teaser({
  id,
  picture,
  title,
  subtitle,
  text,
  link,
  href,
}: TeaserProps) {
  return (
    <article aria-labelledby={id} className="flex flex-col">
      <div className="aspect-[4/3] overflow-hidden rounded-panel">
        {picture}
      </div>
      <h2
        id={id}
        className="mt-8 text-[length:var(--text-2xl)] leading-tight text-tide-800"
      >
        {title}
      </h2>
      <p className="mt-3 font-display text-[length:var(--text-title)] leading-snug text-ink">
        {subtitle}
      </p>
      <p className="mt-4 max-w-[60ch] text-ink-2">{text}</p>
      <Link href={href} className={`mt-6 ${textLink}`}>
        {link}
      </Link>
    </article>
  );
}

/**
 * The two Knowledge pages from the client's draft (block H6), side by side:
 * the dietary recommendations with the client's food pyramid, and the
 * long-term effects across generations with his old family photo.
 */
export function KnowledgeTeasers({ lang, knowledge }: KnowledgeTeasersProps) {
  const { recommendations: rec, generations: gen } = knowledge;
  return (
    <section className="pb-[var(--section-gap-l)]">
      <div
        data-reveal
        className="container grid gap-y-[var(--space-3xl)] md:grid-cols-2 md:gap-x-[var(--gap-columns)] lg:gap-x-[var(--space-2xl)]"
      >
        <Teaser
          id="recommendations-title"
          picture={
            <div className="relative isolate flex size-full items-center justify-center overflow-hidden bg-field p-5 sm:p-8">
              <PlateRings className="-right-16 -bottom-24 -z-10 size-72 text-tide-300" />
              <Image
                src={pyramidPhoto}
                alt={rec.imageAlt}
                placeholder="blur"
                // Fitted whole (every tier must show) as a print on the teal
                // panel: about 85% of the panel's height.
                sizes="(min-width: 1440px) 520px, (min-width: 768px) 42vw, 85vw"
                className="max-h-full w-auto max-w-full rounded-xl object-contain shadow-panel outline outline-1 -outline-offset-1 outline-ink/10"
              />
            </div>
          }
          title={rec.title}
          subtitle={rec.subtitle}
          text={rec.text}
          link={rec.link}
          href={localizedHref(lang, RECOMMENDATIONS_PATH)}
        />
        <Teaser
          id="generations-title"
          picture={
            <Image
              src={familyPhoto}
              alt={gen.photoAlt}
              placeholder="blur"
              // Half the container from 768px (about 600px at the cap), the
              // screen minus gutters below. The scan is 594px wide.
              sizes="(min-width: 1440px) 600px, (min-width: 768px) 50vw, 100vw"
              className="size-full object-cover"
            />
          }
          title={gen.title}
          subtitle={gen.subtitle}
          text={gen.text}
          link={gen.link}
          href={localizedHref(lang, GENERATIONS_PATH)}
        />
      </div>
    </section>
  );
}
