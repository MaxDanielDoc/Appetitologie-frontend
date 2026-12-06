import { EXPERIMENT_ENTRY_PATHS, EXPERIMENT_PATH } from "@/config/home";
import { WaveEdge } from "@/components/decor/WaveEdge";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { QuestionScenes } from "./QuestionScenes";

interface BigQuestionProps {
  lang: Locale;
  question: Dictionary["home"]["question"];
  experiment: Dictionary["home"]["experiment"];
}

/**
 * The site's big question (client-focus.md Q-E) on the deep teal field,
 * between the site's waves. The scenes themselves, and their GSAP motion,
 * live in QuestionScenes; the hrefs are built here on the server.
 */
export function BigQuestion({ lang, question, experiment }: BigQuestionProps) {
  const entryHrefs = experiment.entries.map((_, i) =>
    localizedHref(lang, EXPERIMENT_ENTRY_PATHS[i] ?? EXPERIMENT_PATH),
  );

  return (
    <>
      <WaveEdge className="text-field-deep" />
      <QuestionScenes
        lang={lang}
        question={question}
        experiment={experiment}
        entryHrefs={entryHrefs}
        experimentHref={localizedHref(lang, EXPERIMENT_PATH)}
      />
      <WaveEdge className="bg-field-deep text-paper" />
    </>
  );
}
