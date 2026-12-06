import type { ReactNode } from "react";
import { FACTS_ANCHOR, UPF_CALORIE_SHARE } from "@/config/home";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { CaloriePlate, OutcomeDots, WeightBars } from "./FactVisuals";
import { FactStory } from "./FactStory";

interface FactsSectionProps {
  lang: Locale;
  facts: Dictionary["home"]["facts"];
}

/**
 * "See the facts" (client draft, blocks H2 and H3): the question, then the
 * three figures, each over its own chart drawn from the study's numbers,
 * then the two paragraphs of the draft shown as a history band and a study
 * panel (FactStory).
 */
export function FactsSection({ lang, facts }: FactsSectionProps) {
  const percent = new Intl.NumberFormat(lang, { style: "percent" });
  const upfShare = `${facts.plate.upf} ${percent.format(UPF_CALORIE_SHARE / 100)}`;
  const otherShare = `${facts.plate.other} ${percent.format((100 - UPF_CALORIE_SHARE) / 100)}`;

  const charts: ReactNode[] = [
    <CaloriePlate
      key="plate"
      share={UPF_CALORIE_SHARE}
      label={`${upfShare}, ${otherShare}. ${facts.plate.caption}`}
    />,
    <OutcomeDots key="dots" visuals={facts.visuals} />,
    <WeightBars key="bars" visuals={facts.visuals} />,
  ];
  const details = [
    `${upfShare}. ${facts.plate.caption}`,
    facts.visuals.outcomes.detail,
    facts.visuals.weight.detail,
  ];

  return (
    <section
      id={FACTS_ANCHOR}
      aria-labelledby="facts-title"
      className="scroll-mt-[calc(var(--header-h)+var(--space-lg))] pt-[var(--section-gap)] pb-[var(--section-gap-l)]"
    >
      <div className="container">
        <h2 id="facts-title" className="max-w-[24ch] text-tide-800">
          {facts.title}
        </h2>
        <p className="lead mt-5 max-w-[48ch] text-ink-2">{facts.lead}</p>

        <ul
          data-facts
          className="mt-[var(--space-2xl)] grid border-t border-rule lg:grid-cols-3"
        >
          {facts.figures.map((f, i) => (
            <li
              key={f.value}
              className="flex flex-col border-b border-rule py-10 lg:border-b-0 lg:px-[var(--gap-columns)] lg:first:pl-0 lg:last:pr-0 lg:[&+&]:border-l"
            >
              <div className="flex h-44 items-center">{charts[i]}</div>
              <p className="figure mt-8 font-display text-[length:var(--text-display-s)] leading-none font-semibold whitespace-nowrap text-tide-800">
                {f.value}
              </p>
              <p className="mt-3 text-[length:var(--text-lg)] leading-snug text-ink">
                {f.text}
              </p>
              <p className="mt-auto pt-5 text-[length:var(--text-sm)] text-ink-3">
                {details[i]}
                <span className="block">{facts.sourceShort[i]}</span>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-[var(--section-gap-s)]">
          <FactStory facts={facts} />
        </div>
      </div>
    </section>
  );
}
