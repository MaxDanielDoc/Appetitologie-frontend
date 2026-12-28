"use client";

import { useEffect, useRef } from "react";

export type KineticVariant = "fuse" | "letters" | "tablets" | "blister";

interface KineticHeadlineCanvasProps {
  title: string;
  /**
   * fuse: small capsules fly in, then widen and fuse into solid letters.
   * letters: every letter is imprinted on a two-part capsule (coloured cap,
   * cream body, seam, gloss); the capsules tumble in and line up.
   * tablets: round coated tablets with a letter drop in and bounce to rest.
   * blister: a foil blister strip slides in and its pockets fill with
   * letter capsules, left to right; a pocket presses in under the pointer.
   */
  variant?: KineticVariant;
}

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  angle: number;
  targetAngle: number;
  /** Tone index of the capsule (left half) */
  tone: number;
  /** Tone index of the right half: equal to tone for a one-colour capsule */
  tone2: number;
  delay: number;
  /** letters, tablets, blister: the glyph and its pill size */
  char?: string;
  w?: number;
  h?: number;
  /** tablets: has landed (then springs like the others) */
  landed?: boolean;
}

interface Strip {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Kinetic capsule typography on HTML5 <canvas> (decorative; the real <h1> is
 * in the DOM). The headline is set in the site's body face (Atkinson
 * Hyperlegible, heavy). Capsules converge left-to-right into the title and
 * react to the pointer with a radial repulsion halo; the colours come from
 * the palette tokens and follow the palette preview.
 */
/** Hero ink, ink-2, accent, gold, and the dark hero ground for imprints. */
const TONE_TOKENS = [
  "--color-hero-ink",
  "--color-hero-ink-2",
  "--color-hero-accent",
  "--color-hero-gold",
  "--color-hero",
] as const;
const FALLBACK_TONES = ["#faf6ee", "#f4f0e8", "#e0633e", "#e0b46b", "#121614"];
const INK = 0;
const INK2 = 1;
const ACCENT = 2;
const GOLD = 3;
const GROUND = 4;

function readTones(): string[] {
  const style = getComputedStyle(document.documentElement);
  return TONE_TOKENS.map((name, i) => style.getPropertyValue(name).trim() || FALLBACK_TONES[i]);
}

/** Slimmest capsule, in em (capsule height is 1.1em). */
const CAPSULE_MIN = 0.62;
/** Tablet diameter, in em (wide enough for an "m" imprinted at 0.66em). */
const TABLET = 0.86;

/** Fuse timing: capsules land by ~1.4s, then fuse over 0.7s. */
const FUSE_START = 1350;
const FUSE_TIME = 700;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

export function KineticHeadlineCanvas({ title, variant = "fuse" }: KineticHeadlineCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let particles: Particle[] = [];
    let rafId = 0;
    // The loop runs only while something moves; it stops once the title has
    // settled and restarts on pointer movement, resize, font or palette change.
    let running = false;
    let moving = false;
    let pointerX = -9999;
    let pointerY = -9999;
    let width = 0;
    let height = 0;
    let startTime = performance.now();
    let tones = readTones();
    let step = 5;
    let across = 8;
    let pillWidth = 4;
    let fontSize = 60;
    let family = "system-ui, 'Segoe UI', Arial, sans-serif";
    let strips: Strip[] = [];

    /** Lines and font size that give the biggest letters in the box. */
    /** Advance of one character at 100px: equal round cells for tablets. */
    const advance100 = (measure: CanvasRenderingContext2D, c: string, spacing: number) =>
      variant === "tablets"
        ? c === " "
          ? 45
          : 100 * (TABLET + spacing)
        : c === " "
          ? measure.measureText(c).width + spacing * 100
          : // never narrower than the slimmest capsule (narrow letters: i, l, t)
            Math.max(measure.measureText(c).width, 100 * CAPSULE_MIN) + spacing * 100;

    const layout = (measure: CanvasRenderingContext2D, spacing: number) => {
      const words = title.split(" ");
      const mid = Math.ceil(words.length / 2);
      const layouts: string[][] = [
        words.length >= 3 ? [words.slice(0, mid).join(" "), words.slice(mid).join(" ")] : [title],
      ];
      // Narrow screens: one word per line, long compounds split at their hyphen.
      const stacked = words.flatMap((w) => w.replace(/-(?=\p{L})/gu, "-\n").split("\n"));
      const firstTwo = stacked.length > 3 ? [stacked.slice(0, 2).join(" "), ...stacked.slice(2)] : stacked;
      if (firstTwo.length <= 3) layouts.push(firstTwo);
      const LINE = variant === "fuse" ? 1.02 : variant === "blister" ? 1.5 : 1.24;
      const fit = (lines: string[]) => {
        measure.font = `800 100px ${family}`;
        const widest = Math.max(
          ...lines.map((l) => [...l].reduce((sum, c) => sum + advance100(measure, c, spacing), 0)),
        );
        return Math.min(132, (width * 0.96 * 100) / widest, (height * 0.94) / (lines.length * LINE));
      };
      let lines = layouts[0];
      let size = fit(lines);
      for (const l of layouts.slice(1)) {
        const f = fit(l);
        if (f > size * 1.2) {
          lines = l;
          size = f;
        }
      }
      return { lines, size: Math.floor(size), lineHeight: Math.floor(size) * LINE };
    };

    const buildFuse = (octx: CanvasRenderingContext2D) => {
      const { lines, size, lineHeight } = layout(octx, 0);
      fontSize = size;
      const startY = (height - lines.length * lineHeight) / 2 + size * 0.8;
      octx.fillStyle = "#ffffff";
      octx.textAlign = "center";
      octx.font = `800 ${size}px ${family}`;
      lines.forEach((line, idx) => octx.fillText(line, width / 2, startY + idx * lineHeight));

      const img = octx.getImageData(0, 0, width, height).data;
      // ~20 capsule rows per em, cells 1.6x as wide as tall, bricked rows.
      step = Math.max(2.6, size / 20);
      across = step * 1.6;
      pillWidth = step * 0.8;
      const next: Particle[] = [];
      for (let row = 0, y = step / 2; y < height; row++, y += step) {
        for (let x = (row % 2) * (across / 2); x < width; x += across) {
          if (img[(Math.round(y) * width + Math.round(x)) * 4 + 3] > 128) {
            const r = Math.random();
            const tone = Math.random() < 0.25 ? INK2 : INK;
            next.push({
              x: reduced ? x : Math.random() * width,
              y: reduced ? y : Math.random() * height,
              tx: x,
              ty: y,
              vx: 0,
              vy: 0,
              angle: reduced ? 0 : Math.random() * Math.PI * 2,
              targetAngle: 0,
              tone,
              tone2: r < 0.12 ? ACCENT : r < 0.18 ? GOLD : tone,
              delay: reduced ? 0 : (x / width) * 650 + Math.random() * 140,
            });
          }
        }
      }
      return next;
    };

    const buildLetters = (octx: CanvasRenderingContext2D) => {
      const GAP = variant === "blister" ? 0.2 : variant === "tablets" ? 0.08 : 0.16; // in em
      const { lines, size, lineHeight } = layout(octx, GAP);
      fontSize = size;
      octx.font = `800 ${size}px ${family}`;
      const capH = size * 1.1;
      const top = (height - lines.length * lineHeight) / 2 + lineHeight / 2;
      const next: Particle[] = [];
      strips = [];
      let n = 0;
      lines.forEach((line, li) => {
        const chars = [...line];
        octx.font = `800 100px ${family}`;
        const adv = chars.map((c) => (advance100(octx, c, GAP) * size) / 100);
        octx.font = `800 ${size}px ${family}`;
        const total = adv.reduce((a, b) => a + b, 0);
        let x = (width - total) / 2;
        const ty = top + li * lineHeight;
        strips.push({ x: x - size * 0.12, y: ty - capH * 0.72, w: total + size * 0.24, h: capH * 1.44 });
        chars.forEach((c, ci) => {
          const w = adv[ci];
          if (c !== " ") {
            const tx = x + w / 2;
            // Cap colours cycle through the UPF accent and the gold, with
            // an all-cream capsule now and then, like a mixed pill box.
            const tone = n % 4 === 3 ? INK2 : n % 2 === 0 ? ACCENT : GOLD;
            n++;
            const pw =
              variant === "tablets" ? TABLET * size : w - GAP * size;
            const start =
              variant === "tablets"
                ? { x: tx, y: -capH * (0.6 + Math.random() * 1.4) }
                : variant === "blister"
                  ? { x: tx, y: ty }
                  : { x: Math.random() * width, y: Math.random() * height };
            next.push({
              x: reduced ? tx : start.x,
              y: reduced ? ty : start.y,
              tx,
              ty,
              vx: 0,
              vy: 0,
              angle:
                reduced || variant === "blister"
                  ? 0
                  : variant === "tablets"
                    ? (Math.random() - 0.5) * 0.8
                    : (Math.random() - 0.5) * Math.PI * 3,
              targetAngle: 0,
              tone,
              tone2: tone,
              delay: reduced ? 0 : (tx / width) * 700 + Math.random() * 120,
              char: c,
              w: pw,
              h: variant === "tablets" ? pw : capH,
              landed: reduced,
            });
          }
          x += w;
        });
      });
      return next;
    };

    // All layout/style reads happen before the canvas is resized, so the
    // browser never has to recalculate layout mid-build (no forced reflow).
    const build = (size?: { width: number; height: number }) => {
      const rect = size ?? wrap.getBoundingClientRect();
      family =
        getComputedStyle(document.body).getPropertyValue("--font-atkinson").trim() || family;
      width = Math.max(300, Math.round(rect.width));
      height = Math.max(150, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      particles = variant === "fuse" ? buildFuse(octx) : buildLetters(octx);
      startTime = performance.now();
    };

    const move = (p: Particle, elapsed: number, repelRadius: number) => {
      if (reduced) {
        p.x = p.tx;
        p.y = p.ty;
        p.angle = p.targetAngle;
        return;
      }
      if (elapsed <= p.delay) {
        moving = true;
        return;
      }
      const dx = p.tx - p.x;
      const dy = p.ty - p.y;
      p.vx = (p.vx + dx * 0.095) * 0.78;
      p.vy = (p.vy + dy * 0.095) * 0.78;
      const pdx = p.x - pointerX;
      const pdy = p.y - pointerY;
      const distSq = pdx * pdx + pdy * pdy;
      if (distSq < repelRadius * repelRadius && distSq > 1) {
        const dist = Math.sqrt(distSq);
        const force = ((repelRadius - dist) / repelRadius) * 6.5;
        p.vx += (pdx / dist) * force;
        p.vy += (pdy / dist) * force;
      }
      p.x += p.vx;
      p.y += p.vy;
      p.angle += (p.targetAngle - p.angle) * 0.1;
      if (
        Math.abs(dx) > 0.2 ||
        Math.abs(dy) > 0.2 ||
        Math.abs(p.vx) > 0.05 ||
        Math.abs(p.vy) > 0.05 ||
        Math.abs(p.targetAngle - p.angle) > 0.002
      ) {
        moving = true;
      }
    };

    const drawFuse = (elapsed: number) => {
      // F: 0 = separate capsules, 1 = fused into solid letters.
      const F = reduced ? 1 : easeOut(Math.min(1, Math.max(0, (elapsed - FUSE_START) / FUSE_TIME)));
      const lineWidth = pillWidth + (step * 1.3 - pillWidth) * F;
      const half = across * 0.42 + (across * 0.5 + step * 0.3 - across * 0.42) * F;
      const run = Math.max(0.5, half - lineWidth * 0.5);
      ctx.lineCap = "round";
      ctx.lineWidth = lineWidth;
      const repel = width < 640 ? 60 : 95;
      // One path per tone; a round-capped segment is a capsule, a two-tone
      // capsule is two halves. Once fusing, everything turns hero ink.
      const paths = tones.map(() => new Path2D());
      const fused = F > 0.45;
      for (const p of particles) {
        move(p, elapsed, repel);
        const cx = Math.cos(p.angle) * run;
        const cy = Math.sin(p.angle) * run;
        const a = fused ? INK : p.tone;
        const b = fused ? INK : p.tone2;
        if (a === b) {
          paths[a].moveTo(p.x - cx, p.y - cy);
          paths[a].lineTo(p.x + cx, p.y + cy);
        } else {
          paths[a].moveTo(p.x - cx, p.y - cy);
          paths[a].lineTo(p.x, p.y);
          paths[b].moveTo(p.x, p.y);
          paths[b].lineTo(p.x + cx, p.y + cy);
        }
      }
      paths.forEach((path, i) => {
        ctx.strokeStyle = tones[i];
        ctx.stroke(path);
      });
    };

    /** Gloss and shading over a pill already traced as the current path. */
    const shade = (w: number) => {
      const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
      g.addColorStop(0, "rgba(255,255,255,0.10)");
      g.addColorStop(0.18, "rgba(255,255,255,0.55)");
      g.addColorStop(0.32, "rgba(255,255,255,0.06)");
      g.addColorStop(0.7, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(0,0,0,0.22)");
      ctx.fillStyle = g;
      ctx.fill();
    };

    /** Two-part capsule: coloured cap on top, cream body, seam, gloss, imprint. */
    const drawCapsule = (p: Particle, w: number, h: number) => {
      const r = w / 2;
      const seam = -h / 2 + h * 0.5;
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = h * 0.12;
      ctx.shadowOffsetY = h * 0.05;
      // Body (cream), then the cap, a little wider, overlapping it.
      ctx.beginPath();
      ctx.roundRect(-w / 2, seam - h * 0.04, w, h / 2 + h * 0.04, [0, 0, r, r]);
      ctx.fillStyle = tones[INK];
      ctx.fill();
      ctx.shadowColor = "transparent";
      const cw = w * 1.06;
      ctx.beginPath();
      ctx.roundRect(-cw / 2, -h / 2, cw, h * 0.5, [cw / 2, cw / 2, 0, 0]);
      ctx.fillStyle = tones[p.tone];
      ctx.fill();
      // Seam: the cap's rim over the body.
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(-cw / 2, seam - 1, cw, 2);
      // One gloss over the whole capsule.
      ctx.beginPath();
      ctx.roundRect(-cw / 2, -h / 2, cw, h, cw / 2);
      shade(cw);
    };

    /** Round (or oval) coated tablet with a bevel ring. */
    const drawTablet = (p: Particle, w: number, h: number) => {
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = h * 0.12;
      ctx.shadowOffsetY = h * 0.06;
      ctx.beginPath();
      ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = tones[p.tone === INK2 ? INK : p.tone];
      ctx.fill();
      ctx.shadowColor = "transparent";
      const g = ctx.createRadialGradient(-w * 0.2, -h * 0.25, h * 0.05, 0, 0, h * 0.62);
      g.addColorStop(0, "rgba(255,255,255,0.55)");
      g.addColorStop(0.45, "rgba(255,255,255,0.05)");
      g.addColorStop(1, "rgba(0,0,0,0.25)");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, 0, w / 2 - h * 0.07, h / 2 - h * 0.07, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0,0,0,0.14)";
      ctx.lineWidth = Math.max(1, h * 0.025);
      ctx.stroke();
    };

    const imprint = (p: Particle, h: number) => {
      ctx.fillStyle = tones[GROUND];
      ctx.fillText(p.char ?? "", 0, h * 0.04);
    };

    /** tablets: fall under gravity, bounce, then spring like the others. */
    const fall = (p: Particle, elapsed: number, repel: number) => {
      if (p.landed) return move(p, elapsed, repel);
      moving = true;
      if (elapsed <= p.delay) return;
      p.vy += 1.1;
      p.y += p.vy;
      p.angle += (p.targetAngle - p.angle) * 0.06;
      if (p.y >= p.ty) {
        p.y = p.ty;
        p.vy = -p.vy * 0.42;
        if (Math.abs(p.vy) < 1.2) {
          p.vy = 0;
          p.landed = true;
        }
      }
    };

    const easeBack = (t: number) => {
      const c = 1.7;
      return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2;
    };

    const drawLetters = (elapsed: number) => {
      const repel = width < 640 ? 70 : 110;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      if (variant === "blister") {
        // Foil strips slide in from the left over 0.6s.
        const S = reduced ? 1 : easeOut(Math.min(1, elapsed / 600));
        for (const s of strips) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(s.x, s.y - 4, s.w * S, s.h + 8);
          ctx.clip();
          ctx.shadowColor = "rgba(0,0,0,0.5)";
          ctx.shadowBlur = 18;
          ctx.shadowOffsetY = 6;
          const g = ctx.createLinearGradient(0, s.y, 0, s.y + s.h);
          g.addColorStop(0, "#eef1f4");
          g.addColorStop(0.5, "#c4cad1");
          g.addColorStop(1, "#dfe3e7");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.roundRect(s.x, s.y, s.w, s.h, s.h * 0.16);
          ctx.fill();
          ctx.restore();
        }
      }

      for (const p of particles) {
        const w = p.w ?? 10;
        const h = p.h ?? 10;
        let scale = 1;
        if (variant === "blister") {
          // Pockets pop in after the foil, left to right; hover presses one.
          const t = reduced ? 1 : Math.min(1, Math.max(0, (elapsed - 450 - p.delay * 0.9) / 380));
          if (t <= 0) continue;
          scale = easeBack(t);
          const hover = Math.abs(pointerX - p.tx) < w * 0.6 && Math.abs(pointerY - p.ty) < h * 0.6;
          if (hover) scale *= 0.9;
        } else if (variant === "tablets") {
          fall(p, elapsed, repel);
        } else {
          move(p, elapsed, repel);
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        if (scale !== 1) ctx.scale(scale, scale);
        if (variant === "blister") {
          // Clear plastic pocket around the capsule.
          ctx.beginPath();
          ctx.roundRect(-w * 0.62, -h * 0.6, w * 1.24, h * 1.2, Math.min(w, h) * 0.6);
          ctx.fillStyle = "rgba(255,255,255,0.28)";
          ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,0.85)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.scale(0.86, 0.86);
        }
        // The imprint sits inside the pill with a margin all round.
        ctx.font = `800 ${Math.round(fontSize * (variant === "tablets" ? 0.66 : 0.8))}px ${family}`;
        if (variant === "tablets") drawTablet(p, w, h);
        else drawCapsule(p, w, h);
        imprint(p, h);
        ctx.restore();
      }
    };

    const paint = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const elapsed = now - startTime;
      if (variant === "fuse") drawFuse(elapsed);
      else drawLetters(elapsed);
      if (reduced) return;
      // Timed phases (fusing, blister pockets) run to their end; then the loop
      // stops unless a particle still moves or the pointer is over the title.
      const lastDelay = particles.reduce((m, p) => Math.max(m, p.delay), 0);
      const phasesEnd =
        variant === "fuse"
          ? FUSE_START + FUSE_TIME
          : variant === "blister"
            ? 450 + lastDelay * 0.9 + 380
            : 0;
      if (moving || elapsed < phasesEnd || pointerX > -9999) {
        rafId = requestAnimationFrame(draw);
      } else {
        running = false;
      }
    };
    const draw = (now: number) => {
      moving = false;
      paint(now);
    };
    const start = () => {
      if (reduced) {
        paint(performance.now());
        return;
      }
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(draw);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      start();
    };
    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
      start(); // let pushed capsules spring back
    };

    let alive = true;
    // Start once the browser is idle after loading (at most ~1s later), so
    // building the particles does not compete with hydration and the hero
    // photo's first paint.
    let ready = false;
    const begin = () => {
      if (!alive || ready) return;
      ready = true;
      build();
      start();
    };
    // Safari has no requestIdleCallback: fall back to a short timeout.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idleId = hasIdle
      ? window.requestIdleCallback(begin, { timeout: 1000 })
      : window.setTimeout(begin, 200);
    // Rebuild once the page font is ready, if it arrives after mount.
    const fontsAtMount = document.fonts?.status === "loaded";
    document.fonts?.ready.then(() => {
      if (!alive || fontsAtMount || !ready) return;
      build();
      start();
    });

    // Palette preview: recolour in place (reduced motion has no loop, so redraw).
    const paletteObserver = new MutationObserver(() => {
      tones = readTones();
      if (ready) start();
    });
    paletteObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-palette"],
    });

    // The observer hands over the new size, so resizing needs no layout read;
    // its first call (same size) is skipped so the intro is not restarted.
    const resizeObserver = new ResizeObserver(([entry]) => {
      const box = entry.contentRect;
      if (!ready) return;
      if (Math.max(300, Math.round(box.width)) === width && Math.max(150, Math.round(box.height)) === height) return;
      build(box);
      start();
    });
    resizeObserver.observe(wrap);
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);

    return () => {
      alive = false;
      if (hasIdle) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      cancelAnimationFrame(rafId);
      paletteObserver.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [title, variant]);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto h-[10.5rem] w-full max-w-[66rem] sm:h-[13.5rem] lg:h-[15.5rem] [@media(min-width:1024px)_and_(max-height:820px)]:h-[11rem]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block size-full cursor-crosshair drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]"
      />
    </div>
  );
}
