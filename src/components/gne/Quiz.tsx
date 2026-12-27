"use client";

import { useState } from "react";
import { CircleCheckIcon, CircleXIcon, RotateCcwIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { GneContent } from "@/content/gne";
import { SourceCite } from "./SourceCite";

interface QuizProps {
  content: GneContent["quiz"];
  section: GneContent["section"];
}

/**
 * The quiz (requirement 3.5): one fieldset per question, an answer is
 * checked on request and then locked, the explanation names its source,
 * and the score appears once every question is answered.
 */
export function Quiz({ content: c, section }: QuizProps) {
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const total = c.questions.length;
  const answered = c.questions.filter((q) => checked[q.id]).length;
  const correct = c.questions.filter((q) => checked[q.id] && picked[q.id] === q.correct).length;

  function restart() {
    setPicked({});
    setChecked({});
  }

  return (
    <div>
      <ol className="grid gap-6">
        {c.questions.map((q, qi) => {
          const done = checked[q.id] ?? false;
          const choice = picked[q.id];
          const right = done && choice === q.correct;
          return (
            <li key={q.id} className="rounded-lg bg-paper-raised p-6 ring-1 ring-rule sm:p-8">
              <fieldset disabled={done}>
                <legend className="flex gap-3 font-display text-[length:var(--text-title)] leading-snug text-tide-900">
                  <span className="figure text-tide-600">{qi + 1}.</span>
                  <span>{q.question}</span>
                </legend>
                <div className="mt-5 grid gap-2 sm:grid-cols-3">
                  {q.options.map((opt, oi) => (
                    <label
                      key={opt}
                      className={cn(
                        "flex min-h-11 cursor-pointer items-center gap-3 rounded-md border p-3 transition-colors has-disabled:cursor-default",
                        done && oi === q.correct
                          ? "border-success bg-success/10 font-semibold text-ink"
                          : done && oi === choice
                            ? "border-error bg-error/10 text-ink"
                            : "border-rule bg-paper text-ink hover:border-tide-600 has-checked:border-tide-600 has-checked:bg-tide-50",
                      )}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={oi}
                        checked={choice === oi}
                        onChange={() => setPicked((p) => ({ ...p, [q.id]: oi }))}
                        className="size-4 shrink-0 accent-tide-600"
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </fieldset>

              {done ? (
                <div role="status" className="mt-5 border-t border-rule pt-4">
                  <p className={cn("flex items-center gap-2 font-semibold", right ? "text-success" : "text-error")}>
                    {right ? (
                      <CircleCheckIcon aria-hidden="true" className="size-5" />
                    ) : (
                      <CircleXIcon aria-hidden="true" className="size-5" />
                    )}
                    {right ? c.correct : c.incorrect}
                  </p>
                  <p className="mt-2 text-ink-2">{q.explanation}</p>
                  <SourceCite refs={[q.source]} section={section} className="mt-2" />
                </div>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  className="mt-5"
                  disabled={choice === undefined}
                  onClick={() => setChecked((ch) => ({ ...ch, [q.id]: true }))}
                >
                  {c.check}
                </Button>
              )}
            </li>
          );
        })}
      </ol>

      {answered === total ? (
        <div role="status" className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-panel bg-tide-50 p-6 sm:p-8">
          <p className="font-display text-[length:var(--text-2xl)] leading-tight text-tide-900">
            {c.score.replace("{correct}", String(correct)).replace("{total}", String(total))}
          </p>
          <Button type="button" variant="outline" className="bg-paper-raised" onClick={restart}>
            <RotateCcwIcon aria-hidden="true" />
            {c.restart}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
