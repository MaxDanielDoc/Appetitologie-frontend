import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import familyPhoto from "@/assets/images/family-photo-generations.jpg";
import guidelinesPoster from "@/assets/images/dietary-guidelines-for-americans-2026.jpg";
import { Button } from "@/components/ui/button";
import { GENERATIONS_PATH, RECOMMENDATIONS_PATH } from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface KnowledgeTeasersProps {
  lang: Locale;
  knowledge: Dictionary["home"]["knowledge"];
}

export function KnowledgeTeasers({ lang, knowledge }: KnowledgeTeasersProps) {
  const { recommendations: rec, generations: gen } = knowledge;

  return (
    <section className="space-y-8 bg-night py-12 text-night-ink-2 lg:space-y-12 lg:py-16">
      <div className="container">
        <article
          aria-labelledby="recommendations-title"
          className="group grid items-center gap-10 rounded-3xl border border-night-line bg-night-raised p-6 shadow-panel sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14"
        >
          <div className="overflow-hidden rounded-2xl border border-night-line-strong bg-night-ink-2 p-3 lg:col-span-5">
            <Image
              src={guidelinesPoster}
              alt={rec.imageAlt}
              placeholder="blur"
              sizes="(min-width: 1024px) 440px, 90vw"
              className="aspect-[4/3] w-full rounded-xl object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-[length:var(--text-xs)] font-semibold tracking-[0.18em] text-gold uppercase">
              {rec.kicker}
            </p>
            <h2 id="recommendations-title" className="mt-2 text-night-ink">
              {rec.title}
            </h2>
            <p className="mt-4 font-display text-[length:var(--text-xl)] font-semibold text-leaf-soft">
              {rec.subtitle}
            </p>
            <p className="mt-3 max-w-[52ch] text-night-muted">{rec.text}</p>
            <div className="mt-8">
              <Button
                asChild
                size="lg"
                className="bg-leaf px-7 text-on-leaf hover:bg-leaf-strong"
              >
                <Link href={localizedHref(lang, RECOMMENDATIONS_PATH)}>
                  {rec.link}
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                  />
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </div>

      <div className="container">
        <article
          aria-labelledby="generations-title"
          className="group grid items-center gap-10 rounded-3xl border border-night-line bg-night-raised p-6 shadow-panel sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14"
        >
          <div className="overflow-hidden rounded-2xl border border-night-line-strong bg-night lg:col-span-5">
            <Image
              src={familyPhoto}
              alt={gen.photoAlt}
              placeholder="blur"
              sizes="(min-width: 1024px) 480px, 90vw"
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-[length:var(--text-xs)] font-semibold tracking-[0.18em] text-gold uppercase">
              {gen.kicker}
            </p>
            <h2 id="generations-title" className="mt-3 text-night-ink">
              {gen.title}
            </h2>
            <p className="mt-4 font-display text-[length:var(--text-xl)] font-semibold text-alert-soft">
              {gen.subtitle}
            </p>
            <p className="lead mt-4 max-w-[54ch] text-night-muted">{gen.text}</p>
            <div className="mt-8">
              <Button
                asChild
                size="lg"
                className="bg-alert px-7 text-on-alert hover:bg-alert-strong"
              >
                <Link href={localizedHref(lang, GENERATIONS_PATH)}>
                  {gen.link}
                  {/* Visible text stays the client's; the name says where it goes. */}
                  <span className="sr-only"> {gen.linkContext}</span>
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                  />
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
