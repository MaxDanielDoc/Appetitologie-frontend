import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoIcon } from "lucide-react";
import { GnePageHeader } from "@/components/gne/GnePageHeader";
import { Quiz } from "@/components/gne/Quiz";
import { JsonLd } from "@/components/shared/JsonLd";
import { textLink } from "@/components/ui/styles";
import { GNE_PAGES, SHARE_STORY_ANCHOR } from "@/config/gne";
import { getGneContent } from "@/content/gne";
import { isLocale, localizedHref } from "@/i18n/config";
import { gneBreadcrumbJsonLd, gneMetadata } from "@/lib/gne-page";

type Props = PageProps<"/[lang]/globales-ernaehrungs-experiment/untersuchungen-quiz">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return gneMetadata(lang, "quiz");
}

/** Investigations & quizzes (requirement 3.5): the sourced quiz, then a guided look at family photos. */
export default async function QuizPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { quiz: c, section, family } = getGneContent(lang);
  const familyHref = localizedHref(lang, GNE_PAGES.family);

  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <JsonLd data={gneBreadcrumbJsonLd(lang, "quiz")} />
      <GnePageHeader lang={lang} section={section} current="quiz" title={c.title} lead={<p>{c.lead}</p>} />

      <section aria-labelledby="quiz-title" className="container pb-[var(--section-gap)]">
        <h2 id="quiz-title" className="text-tide-800">
          {c.quizTitle}
        </h2>
        <div className="mt-[var(--space-xl)]">
          <Quiz content={c} section={section} />
        </div>
      </section>

      <section aria-labelledby="investigation-title" className="container pb-[var(--section-gap-l)]">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
          <div className="lg:col-span-5">
            <h2 id="investigation-title" className="text-tide-800">
              {c.investigation.title}
            </h2>
            <p className="mt-5 text-ink-2">{c.investigation.lead}</p>
            <p className="mt-6 flex items-start gap-3 rounded-md bg-tide-50 p-4 text-[length:var(--text-sm)] text-tide-900">
              <InfoIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-tide-600" />
              {c.investigation.note}
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ol className="grid gap-4">
              {c.investigation.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-4 border-b border-rule pb-4 text-ink">
                  <span className="figure grid size-8 shrink-0 place-items-center rounded-full bg-tide-600 text-[length:var(--text-sm)] font-semibold text-paper">
                    {i + 1}
                  </span>
                  <span className="pt-1">{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-x-6">
              <Link href={`${familyHref}#${SHARE_STORY_ANCHOR}`} className={textLink}>
                {family.share.title}
              </Link>
              <Link href={familyHref} className={textLink}>
                {family.consultation.title}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
