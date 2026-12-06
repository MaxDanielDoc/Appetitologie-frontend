import { cn } from "@/lib/utils";
import { SOURCES, type Source, type SourceRef } from "@/content/gne/sources";
import type { GneContent } from "@/content/gne";

interface SourceCiteProps {
  refs: readonly SourceRef[];
  section: GneContent["section"];
  className?: string;
  /** Lighter colours for use on the deep teal surface. */
  inverse?: boolean;
}

function citation(s: Source) {
  return `${s.authors}: ${s.title}. ${s.published}`;
}

/**
 * The source line under a claim (requirement 1.5): each reference as a link
 * to the paper or page, opening in the same tab. "author" names Dr. Max's
 * own summary, so nothing reads as sourced that is not.
 */
export function SourceCite({ refs, section, className, inverse = false }: SourceCiteProps) {
  const label = refs.length > 1 ? section.sourcesLabel : section.sourceLabel;
  const link = inverse
    ? "text-tide-100 underline decoration-tide-400 underline-offset-4 hover:text-paper"
    : "text-tide-800 underline decoration-tide-300 underline-offset-4 hover:decoration-tide-800";

  return (
    <p className={cn("text-[length:var(--text-sm)]", inverse ? "text-tide-200" : "text-ink-3", className)}>
      <span>{label}: </span>
      {refs.map((ref, i) => {
        const sep = i > 0 ? "; " : "";
        if (ref === "author") {
          return (
            <span key={ref}>
              {sep}
              {section.authorSource}
            </span>
          );
        }
        const s: Source = SOURCES[ref];
        return (
          <span key={ref}>
            {sep}
            {s.href ? (
              <a href={s.href} rel="noopener" className={cn("rounded-sm", link)}>
                {citation(s)}
              </a>
            ) : (
              citation(s)
            )}
          </span>
        );
      })}
    </p>
  );
}
