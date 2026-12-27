"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { isTitleStyleId, type TitleStyleId } from "@/config/palettes";
import { EcgTrace } from "./EcgTrace";
import { HeroHeadline } from "./HeroHeadline";
import { KineticHeadlineCanvas } from "./KineticHeadlineCanvas";

// The title style is chosen in the review preview (PalettePreview) through
// <html data-title-style>; without it (the public site) capsules fuse.
const read = (): TitleStyleId => {
  const value = document.documentElement.getAttribute("data-title-style");
  return isTitleStyleId(value) ? value : "fuse";
};
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-title-style"] });
  return () => observer.disconnect();
};

/**
 * The hero title: kinetic capsule title (or the monitor), the subtitle
 * directly beneath it, then the heartbeat line.
 */
export function HeroTitle({ title, subtitle }: { title: string; subtitle: ReactNode }) {
  const style = useSyncExternalStore(subscribe, read, () => "fuse" as TitleStyleId);

  if (style === "monitor") {
    return (
      <div className="mt-6 sm:mt-8">
        <HeroHeadline title={title} subtitle={subtitle} />
      </div>
    );
  }
  return (
    <>
      {/* SEO/screen-reader H1; the canvas draws the visible title */}
      <h1 id="hero-title" className="sr-only">
        {title}
      </h1>
      <div className="mt-4">
        <KineticHeadlineCanvas key={style} title={title} variant={style} />
        {subtitle}
        <EcgTrace />
      </div>
    </>
  );
}
