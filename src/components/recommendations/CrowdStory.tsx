"use client";

import { useEffect, useRef } from "react";

interface CrowdStoryProps {
  /** Participants, meta-analyses, pooled analyses, linked outcomes, in story order. */
  steps: readonly { value: string; label: string }[];
  labels: { canvas: string; scale: string; linked: string; notLinked: string };
}

/** One dot per 1,000 of the review's 9,888,373 participants. */
const DOTS = 9888;
const META_ANALYSES = 14;
const POOLED = 45;
const LINKED = 32;
const LAST_STEP = 3;

/** Must match the media query of the crowd story in globals.css. */
const SCROLL_STORY = "(prefers-reduced-motion: no-preference) and (min-height: 30rem)";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

type Layout = Float32Array;

/** Everyone, spread evenly over the stage (R2 low-discrepancy sequence). */
function crowd(w: number, h: number): Layout {
  const out = new Float32Array(DOTS * 2);
  for (let i = 0; i < DOTS; i++) {
    out[i * 2] = ((i * 0.7548776662) % 1) * w;
    out[i * 2 + 1] = ((i * 0.5698402910) % 1) * h;
  }
  return out;
}

const groupOf = (i: number, groups: number) => Math.floor((i * groups) / DOTS);

/** The same dots packed into equal discs on a grid, the last row centred. */
function discs(w: number, h: number, groups: number, cols: number): Layout {
  const rows = Math.ceil(groups / cols);
  const cellW = w / cols;
  const cellH = h / rows;
  const radius = Math.min(cellW, cellH) * 0.43;
  const out = new Float32Array(DOTS * 2);
  for (let i = 0; i < DOTS; i++) {
    const g = groupOf(i, groups);
    const first = Math.ceil((g * DOTS) / groups);
    const size = DOTS / groups;
    const row = Math.floor(g / cols);
    const inRow = row === rows - 1 ? groups - row * cols : cols;
    const cx = (g % cols) * cellW + cellW / 2 + ((cols - inRow) * cellW) / 2;
    const r = radius * Math.sqrt((i - first + 0.5) / size);
    const a = (i - first) * 2.399963;
    out[i * 2] = cx + r * Math.cos(a);
    out[i * 2 + 1] = row * cellH + cellH / 2 + r * Math.sin(a);
  }
  return out;
}

/**
 * The umbrella review as a crowd: 9,888 dots gather into 14 meta-analyses,
 * split into 45 pooled analyses, and 32 of those turn beet. The stage is
 * sticky (CSS) and the canvas follows the scroll position. With reduced
 * motion, on very low screens or without script, the figures stand side by
 * side and the canvas shows the last picture.
 */
export function CrowdStory({ steps, labels }: CrowdStoryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!track || !canvas || !stage || !ctx) return;

    const css = getComputedStyle(document.documentElement);
    const color = (name: string) => css.getPropertyValue(`--color-${name}`).trim();
    const colors = { all: color("tide-200"), linked: color("beet-300"), rest: color("tide-600") };
    const query = window.matchMedia(SCROLL_STORY);

    let layouts: Layout[] = [];
    let dot = 2;
    let shown = -1;
    let frame = 0;

    /** Where the story stands, 0 to 3, from how far the track has scrolled past the sticky stage. */
    const target = () => {
      if (!query.matches) return LAST_STEP;
      const distance = track.offsetHeight - window.innerHeight;
      const done = clamp(-track.getBoundingClientRect().top / Math.max(1, distance));
      return clamp(done * (LAST_STEP + 0.5) - 0.1, 0, LAST_STEP);
    };

    const draw = (progress: number) => {
      const from = Math.min(LAST_STEP - 1, Math.floor(progress));
      const move = clamp((progress - from - 0.15) / 0.7);
      const a = layouts[from];
      const b = layouts[from + 1];
      const turning = from === LAST_STEP - 1 ? move : 0;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      for (const pass of ["all", "linked", "rest"] as const) {
        ctx.fillStyle = colors[pass];
        // Linked analyses also grow denser, so colour is not the only signal.
        const size = pass === "linked" ? dot * 1.5 : dot;
        for (let i = 0; i < DOTS; i++) {
          const group = groupOf(i, POOLED);
          // The analyses turn one after another, in reading order.
          const turned = turning > 0 && turning >= (group + 1) / POOLED;
          const kind = !turned ? "all" : group < LINKED ? "linked" : "rest";
          if (kind !== pass) continue;
          // Each dot sets off at its own moment, so the crowd flows instead of jumping.
          const t = ease(clamp(move * 1.5 - ((i * 0.618034) % 1) * 0.5));
          const x = a[i * 2] + (b[i * 2] - a[i * 2]) * t;
          const y = a[i * 2 + 1] + (b[i * 2 + 1] - a[i * 2 + 1]) * t;
          ctx.fillRect(x, y, size, size);
        }
      }
      track.dataset.step = String(Math.round(progress));
    };

    const tick = () => {
      frame = 0;
      const goal = target();
      const next = shown < 0 || Math.abs(goal - shown) < 0.002 ? goal : shown + (goal - shown) * 0.18;
      if (next === shown) return;
      shown = next;
      draw(shown);
      frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(stage.clientWidth * ratio);
      const h = Math.round(stage.clientHeight * ratio);
      if (!w || !h) return;
      canvas.width = w;
      canvas.height = h;
      const wide = w > h;
      const pooled = discs(w, h, POOLED, wide ? 9 : 5);
      layouts = [crowd(w, h), discs(w, h, META_ANALYSES, wide ? 5 : 3), pooled, pooled];
      dot = clamp(Math.sqrt((w * h) / DOTS) * 0.3, 1.2 * ratio, 2.6 * ratio);
      shown = -1;
      wake();
    };

    // Only listen to scrolling while the story is near the screen.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", wake, { passive: true });
          wake();
        } else {
          window.removeEventListener("scroll", wake);
        }
      },
      { rootMargin: "25%" },
    );
    const size = new ResizeObserver(resize);
    size.observe(stage);
    near.observe(track);
    query.addEventListener("change", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      query.removeEventListener("change", resize);
      size.disconnect();
      near.disconnect();
    };
  }, []);

  return (
    <div ref={trackRef} data-step="0" className="crowd-track">
      <div className="crowd-stage container">
        <div className="crowd-text">
          <ol className="crowd-steps grid gap-x-[var(--gap-columns)] gap-y-8 sm:grid-cols-2">
            {steps.map((s) => (
              <li key={s.label} className="crowd-step">
                <p className="figure font-display text-[length:clamp(2.5rem,5.5vw,5rem)] leading-none font-semibold tracking-[-0.03em] text-paper">
                  {s.value}
                </p>
                <p className="mt-2 text-[length:var(--text-lead)] text-tide-100">{s.label}</p>
              </li>
            ))}
          </ol>
          <div className="mt-5 text-[length:var(--text-sm)] text-tide-100 lg:mt-8">
            <ul className="crowd-legend flex flex-wrap gap-x-5 gap-y-1">
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="size-3 rounded-full bg-beet-300" />
                {labels.linked}
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="size-3 rounded-full border border-tide-200 bg-tide-600" />
                {labels.notLinked}
              </li>
            </ul>
            <p className="mt-2">{labels.scale}</p>
          </div>
        </div>
        <div className="crowd-canvas relative">
          <canvas ref={canvasRef} role="img" aria-label={labels.canvas} className="absolute inset-0 size-full" />
        </div>
      </div>
    </div>
  );
}
