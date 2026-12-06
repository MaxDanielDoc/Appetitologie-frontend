import Link from "next/link";
import {
  AREA_ORDER,
  NUTRITION_OVERVIEW_PATH,
  NUTRITION_SECTION_PATH,
  isPathActive,
  publishedTopics,
} from "@/config/navigation";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface NutritionLinksProps {
  lang: Locale;
  dict: Pick<Dictionary, "nav" | "nutrition">;
  currentPath: string;
  variant: "panel" | "drawer";
  onNavigate: () => void;
}

/**
 * The 5 areas with their topic pages (requirement.md Stage 4). Areas are not
 * links yet (slugs TBD, Q1). Areas with no published topic are left out.
 */
export function NutritionLinks({
  lang,
  dict,
  currentPath,
  variant,
  onNavigate,
}: NutritionLinksProps) {
  const topics = publishedTopics();
  const areas = AREA_ORDER.map((area) => ({
    area,
    topics: topics.filter((t) => t.area === area),
  })).filter((a) => a.topics.length > 0);

  const link = (path: string, label: string, extra = "") => {
    const active = isPathActive(currentPath, path);
    return (
      <Link
        href={localizedHref(lang, path)}
        aria-current={active ? "page" : undefined}
        onClick={onNavigate}
        className={`rounded-sm transition-colors hover:text-teal ${
          active ? "text-beet underline decoration-2 underline-offset-4" : ""
        } ${extra}`}
      >
        {label}
      </Link>
    );
  };

  if (variant === "panel") {
    return (
      <div className="grid grid-cols-[minmax(0,17rem)_minmax(0,1fr)] gap-10">
        <div className="flex flex-col gap-4 border-r border-line pr-8">
          {link(
            NUTRITION_SECTION_PATH,
            dict.nav.nutritionHealth,
            "font-display text-2xl leading-tight font-semibold text-teal-deep",
          )}
          {link(NUTRITION_OVERVIEW_PATH, dict.nutrition.overview, "text-ink")}
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-x-8 gap-y-6">
          {areas.map(({ area, topics: areaTopics }) => (
            <div key={area}>
              <p className="mb-3 text-sm font-semibold text-ink-muted">
                {dict.nutrition.areas[area]}
              </p>
              <ul className="flex flex-col gap-2.5">
                {areaTopics.map((t) => (
                  <li key={t.key}>
                    {link(t.path, dict.nutrition.topics[t.key], "text-ink")}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Drawer: the section link is the row label itself (MobileMenu), so only
  // the overview and topics are listed here.
  return (
    <div className="flex flex-col gap-5 pb-5">
      {link(NUTRITION_OVERVIEW_PATH, dict.nutrition.overview, "block py-2 text-ink")}
      <div className="grid gap-5 sm:grid-cols-2">
        {areas.map(({ area, topics: areaTopics }) => (
          <div key={area}>
            <p className="mb-2 text-sm font-semibold text-ink-muted">
              {dict.nutrition.areas[area]}
            </p>
            <ul className="flex flex-col">
              {areaTopics.map((t) => (
                <li key={t.key}>
                  {link(
                    t.path,
                    dict.nutrition.topics[t.key],
                    "block py-2 text-ink",
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
