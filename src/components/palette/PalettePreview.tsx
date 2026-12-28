"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckIcon, LinkIcon, PaletteIcon, XIcon } from "lucide-react";
import {
  PALETTES,
  PALETTE_QUERY_PARAM,
  PALETTE_STORAGE_KEY,
  TITLE_STYLES,
  TITLE_STYLE_STORAGE_KEY,
  isPaletteId,
  DEFAULT_TITLE_STYLE,
  isTitleStyleId,
  type PaletteId,
  type TitleStyleId,
} from "@/config/palettes";
import type { Locale } from "@/i18n/config";

const TEXT = {
  de: {
    open: "Farbpalette wählen",
    close: "Schließen",
    legend: "Farbpalette",
    hint: "Vorschau für die Abstimmung. Öffentlich nicht sichtbar.",
    copy: "Link zu dieser Palette kopieren",
    copied: "Link kopiert",
    copyFailed: "Kopieren nicht möglich",
    titleLegend: "Titel-Animation",
  },
  en: {
    open: "Choose colour palette",
    close: "Close",
    legend: "Colour palette",
    hint: "Preview for the review. Not shown on the public site.",
    copy: "Copy link to this palette",
    copied: "Link copied",
    copyFailed: "Could not copy",
    titleLegend: "Title animation",
  },
} as const;

// The <html data-palette> attribute is the single source of truth: the head
// script sets it before paint, choosing a palette sets it, the store reads it.
const readPalette = (): PaletteId => {
  const value = document.documentElement.getAttribute("data-palette");
  return isPaletteId(value) ? value : "current";
};
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette"] });
  return () => observer.disconnect();
};

function applyPalette(id: PaletteId) {
  if (id === "current") document.documentElement.removeAttribute("data-palette");
  else document.documentElement.setAttribute("data-palette", id);
}

// Hero title style: same pattern on <html data-title-style> (default: DEFAULT_TITLE_STYLE).
const readTitleStyle = (): TitleStyleId => {
  const value = document.documentElement.getAttribute("data-title-style");
  return isTitleStyleId(value) ? value : DEFAULT_TITLE_STYLE;
};
const subscribeTitleStyle = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-title-style"] });
  return () => observer.disconnect();
};
function applyTitleStyle(id: TitleStyleId) {
  if (id === DEFAULT_TITLE_STYLE) document.documentElement.removeAttribute("data-title-style");
  else document.documentElement.setAttribute("data-title-style", id);
}
function storedTitleStyle(): TitleStyleId {
  try {
    const value = localStorage.getItem(TITLE_STYLE_STORAGE_KEY);
    return isTitleStyleId(value) ? value : DEFAULT_TITLE_STYLE;
  } catch {
    return DEFAULT_TITLE_STYLE;
  }
}

function storedPalette(): PaletteId {
  try {
    const value = localStorage.getItem(PALETTE_STORAGE_KEY);
    return isPaletteId(value) ? value : "current";
  } catch {
    // Storage blocked (private mode, policy): the current palette stays.
    return "current";
  }
}

function Swatches({ colors, className = "" }: { colors: readonly string[]; className?: string }) {
  return (
    <span aria-hidden="true" className={`flex overflow-hidden rounded-full ring-1 ring-ink/15 ${className}`}>
      {colors.map((c, i) => (
        // Index key: a palette may repeat a colour (header and highlight).
        <span key={i} className="h-full flex-1" style={{ backgroundColor: c }} />
      ))}
    </span>
  );
}

/** Floating palette switcher for showing the client the three proposals. */
export function PalettePreview({ lang }: { lang: Locale }) {
  const t = TEXT[lang];
  const palette = useSyncExternalStore(subscribe, readPalette, () => "current" as PaletteId);
  const active = PALETTES.find((p) => p.id === palette) ?? PALETTES[0];
  const titleStyle = useSyncExternalStore(subscribeTitleStyle, readTitleStyle, () => DEFAULT_TITLE_STYLE);
  const [open, setOpen] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // In development, Strict Mode's remount resets <html> attributes; re-apply
  // the stored choice before paint. A no-op in production.
  useLayoutEffect(() => {
    const stored = storedPalette();
    if (stored !== readPalette()) applyPalette(stored);
    const storedTitle = storedTitleStyle();
    if (storedTitle !== readTitleStyle()) applyTitleStyle(storedTitle);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const choose = (id: PaletteId) => {
    try {
      localStorage.setItem(PALETTE_STORAGE_KEY, id);
    } catch {
      // Not persisted, but still applied for this page view.
    }
    applyPalette(id);
    setCopyState("idle");
  };

  const chooseTitle = (id: TitleStyleId) => {
    try {
      localStorage.setItem(TITLE_STYLE_STORAGE_KEY, id);
    } catch {
      // Not persisted, but still applied for this page view.
    }
    applyTitleStyle(id);
  };

  const copyLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set(PALETTE_QUERY_PARAM, palette);
    try {
      await navigator.clipboard.writeText(url.href);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  return (
    <div
      ref={rootRef}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-[var(--z-toast)] flex flex-col items-start gap-3 print:hidden"
    >
      {open && (
        <div
          id={panelId}
          className="max-h-[calc(100svh-6.5rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-2xl bg-paper-raised p-4 text-ink shadow-panel ring-1 ring-rule sm:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <fieldset className="min-w-0 flex-1">
              <legend className="font-display text-[length:var(--text-lg)] font-semibold text-tide-800">
                {t.legend}
              </legend>
              <p className="mt-1 text-[length:var(--text-sm)] text-ink-3">{t.hint}</p>
              <div className="mt-4 grid gap-1">
                {PALETTES.map((p) => (
                  <label
                    key={p.id}
                    className="flex cursor-pointer items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-paper-2 has-[:checked]:bg-tide-50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-focus"
                  >
                    <input
                      type="radio"
                      name="palette-preview"
                      value={p.id}
                      checked={palette === p.id}
                      onChange={() => choose(p.id)}
                      className="mt-1 size-4 shrink-0 accent-tide-600 focus-visible:outline-none"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-ink">{p.name[lang]}</span>
                      <span className="mt-0.5 block text-[length:var(--text-sm)] leading-snug text-ink-2">
                        {p.note[lang]}
                      </span>
                      <Swatches colors={p.swatches} className="mt-2 h-3 w-full" />
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                toggleRef.current?.focus();
              }}
              aria-label={t.close}
              className="-mt-1 -mr-1 grid size-11 shrink-0 place-items-center rounded-full text-ink-3 hover:bg-paper-2 hover:text-ink"
            >
              <XIcon aria-hidden="true" className="size-4" />
            </button>
          </div>
          <fieldset className="mt-3 border-t border-rule pt-3">
            <legend className="float-left w-full font-semibold text-ink">{t.titleLegend}</legend>
            <div className="clear-left flex flex-wrap gap-2 pt-2">
              {TITLE_STYLES.map((s) => (
                <label
                  key={s.id}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-[length:var(--text-sm)] font-semibold text-ink-2 ring-1 ring-rule transition-colors hover:bg-paper-2 has-[:checked]:bg-tide-50 has-[:checked]:text-ink has-[:checked]:ring-tide-600 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-focus"
                >
                  <input
                    type="radio"
                    name="title-style-preview"
                    value={s.id}
                    checked={titleStyle === s.id}
                    onChange={() => chooseTitle(s.id)}
                    className="size-4 shrink-0 accent-tide-600 focus-visible:outline-none"
                  />
                  {s.name[lang]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-rule pt-3">
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex min-h-11 items-center gap-2 rounded-md text-[length:var(--text-sm)] font-semibold text-tide-700 underline-offset-4 hover:underline"
            >
              <LinkIcon aria-hidden="true" className="size-4" />
              {t.copy}
            </button>
            <span role="status" className="inline-flex items-center gap-1 text-[length:var(--text-sm)] text-ink-2">
              {copyState === "copied" && <CheckIcon aria-hidden="true" className="size-4 text-tide-600" />}
              {copyState === "copied" ? t.copied : copyState === "failed" ? t.copyFailed : ""}
            </span>
          </div>
        </div>
      )}
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 items-center gap-2.5 rounded-full bg-paper-raised pr-4 pl-3 text-[length:var(--text-sm)] font-semibold text-ink shadow-panel ring-1 ring-rule transition-colors hover:bg-paper-2"
      >
        <PaletteIcon aria-hidden="true" className="size-4 text-tide-700" />
        <span className="sr-only">{t.open}: </span>
        <span>{active.name[lang]}</span>
        <Swatches colors={active.swatches.slice(1, 5)} className="h-2.5 w-10" />
      </button>
    </div>
  );
}
