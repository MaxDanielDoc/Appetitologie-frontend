import type { ReactNode } from "react";
import { EcgTrace } from "./EcgTrace";

/**
 * Alternative hero title (not in use): the title as a patient monitor, real
 * text revealed once by a monitor sweep with the ECG trace beneath it. Pure
 * CSS (globals.css, "Hero monitor"). The subtitle sits between title and trace.
 */
export function HeroHeadline({ title, subtitle }: { title: string; subtitle?: ReactNode }) {
  return (
    <div className="hero-monitor relative mx-auto max-w-[62rem]">
      <h1 id="hero-title" className="hero-monitor__title">
        {title}
      </h1>
      <span aria-hidden="true" className="hero-monitor__sweep" />
      {subtitle && <div className="mt-5">{subtitle}</div>}
      <EcgTrace />
    </div>
  );
}
