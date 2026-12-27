import { useId } from "react";

/**
 * The three headline facts drawn as the experiment's instruments: a lab
 * beaker (share of calories), a pressure-gauge dial (outcomes) and a balance
 * scale (weight change). Each takes the animated count-up value, so the
 * drawing moves with its number; at the final value it is a static figure
 * (server HTML, reduced motion). Colours come from the night/alert/leaf
 * palette tokens, so every review palette recolours them.
 */

const svgId = (raw: string) => raw.replace(/[^a-zA-Z0-9_-]/g, "");
// Server and browser trig can differ in the last digit; round so hydration matches.
const r2 = (n: number) => Math.round(n * 100) / 100;

/* ---------- Beaker: a day's calories as one full beaker ---------- */

const B_TOP = 46; // 100 % mark
const B_BOTTOM = 199; // 0 %
const B_H = B_BOTTOM - B_TOP;
const B_VIEW_H = 220;
const BEAKER_OUTLINE =
  "M20 16 Q31 17 32 29 V186 Q32 202 48 202 H134 Q150 202 150 186 V22 Q150 16 157 14";
const BEAKER_INNER = "M35 24 V186 Q35 199 48 199 H134 Q147 199 147 186 V24 Z";

interface CalorieBeakerProps {
  value: number;
  target: number;
  upfLabel: string;
  otherLabel: string;
  ariaLabel: string;
}

export function CalorieBeaker({
  value,
  target,
  upfLabel,
  otherLabel,
  ariaLabel,
}: CalorieBeakerProps) {
  const clip = svgId(useId());
  const share = target / 100;
  const p = target ? value / target : 0;
  const upfH = r2(Math.max(0, p) * share * B_H);
  const otherH = r2(Math.max(0, p) * (1 - share) * B_H);
  const upfTop = B_BOTTOM - upfH;
  const otherTop = upfTop - otherH;
  // Label anchors sit at the centre of each layer once full.
  const upfMid = B_BOTTOM - (share * B_H) / 2;
  const otherMid = B_TOP + ((1 - share) * B_H) / 2;

  return (
    <figure role="img" aria-label={ariaLabel} className="flex w-full items-stretch">
      <svg
        viewBox={`0 0 184 ${B_VIEW_H}`}
        aria-hidden="true"
        className="w-[8.5rem] shrink-0 overflow-visible sm:w-[10rem]"
      >
        <defs>
          <clipPath id={clip}>
            <path d={BEAKER_INNER} />
          </clipPath>
        </defs>
        <path d={BEAKER_INNER} className="fill-night-inset" />
        <g clipPath={`url(#${clip})`}>
          <rect x="30" y={otherTop} width="124" height={otherH} className="fill-leaf" />
          <rect x="30" y={upfTop} width="124" height={upfH + 1} className="fill-alert" />
          {p > 0 && (
            <ellipse cx="91" cy={otherTop} rx="57" ry="4" className="fill-leaf-soft" opacity="0.75" />
          )}
          {/* the glass catches the light */}
          <rect x="41" y="30" width="7" height="158" rx="3.5" fill="#fff" opacity="0.14" />
        </g>
        {/* graduation marks, as printed on lab glass */}
        {[0.25, 0.5, 0.75, 1].map((m) => {
          const y = B_BOTTOM - m * B_H;
          return (
            <line
              key={m}
              x1="132"
              x2="147"
              y1={y}
              y2={y}
              className="stroke-night-ink"
              strokeWidth={m === 0.5 ? 2 : 1.25}
              opacity="0.55"
            />
          );
        })}
        <path
          d={BEAKER_OUTLINE}
          fill="none"
          className="stroke-night-ink-2"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* leaders to the labels */}
        <g opacity={p} className="stroke-night-muted" strokeWidth="1.5">
          <line x1="156" x2="184" y1={otherMid} y2={otherMid} />
          <line x1="156" x2="184" y1={upfMid} y2={upfMid} />
        </g>
      </svg>

      <div aria-hidden="true" className="relative min-w-0 flex-1" style={{ opacity: p }}>
        <p
          className="absolute inset-x-0 -translate-y-1/2 pl-2.5"
          style={{ top: `${(otherMid / B_VIEW_H) * 100}%` }}
        >
          <span className="figure block font-display text-[length:var(--text-2xl)] leading-none font-semibold text-leaf-soft">
            {Math.round(100 - target)}%
          </span>
          <span className="mt-1 block text-[length:var(--text-sm)] leading-snug text-night-muted">
            {otherLabel}
          </span>
        </p>
        <p
          className="absolute inset-x-0 -translate-y-1/2 pl-2.5"
          style={{ top: `${(upfMid / B_VIEW_H) * 100}%` }}
        >
          <span className="figure block font-display text-[length:var(--text-3xl)] leading-none font-semibold text-alert-text">
            {value}%
          </span>
          <span className="mt-1 block text-[length:var(--text-sm)] leading-snug text-night-ink-2">
            {upfLabel}
          </span>
        </p>
      </div>
    </figure>
  );
}

/* ---------- Gauge: outcomes on a pressure-gauge dial ---------- */

const G = 110; // dial centre
const G_SWEEP = 270;

interface OutcomeGaugeProps {
  value: number;
  max: number;
  ariaLabel: string;
}

export function OutcomeGauge({ value, max, ariaLabel }: OutcomeGaugeProps) {
  const rad = (v: number) => ((135 + (G_SWEEP * v) / max) * Math.PI) / 180;
  const at = (v: number, r: number) => [r2(G + r * Math.cos(rad(v))), r2(G + r * Math.sin(rad(v)))];
  const [sx, sy] = at(0, 84);
  const [ex, ey] = at(value, 84);
  const large = (G_SWEEP * value) / max > 180 ? 1 : 0;
  const a = rad(value);
  const perp = a + Math.PI / 2;
  const needle = [
    [G + 80 * Math.cos(a), G + 80 * Math.sin(a)],
    [G + 4.5 * Math.cos(perp), G + 4.5 * Math.sin(perp)],
    [G - 18 * Math.cos(a), G - 18 * Math.sin(a)],
    [G - 4.5 * Math.cos(perp), G - 4.5 * Math.sin(perp)],
  ]
    .map(([x, y]) => `${r2(x)},${r2(y)}`)
    .join(" ");

  return (
    <svg
      viewBox="0 0 220 220"
      role="img"
      aria-label={ariaLabel}
      className="mx-auto block w-full max-w-[14rem]"
    >
      {/* bezel and face */}
      <circle cx={G} cy={G} r="103" className="fill-night-line-strong" />
      <circle cx={G} cy={G} r="96" className="fill-night-inset" />
      {/* the needle paints the face as it climbs */}
      {value > 0 && (
        <path
          d={`M${G} ${G} L${sx} ${sy} A84 84 0 ${large} 1 ${ex} ${ey} Z`}
          className="fill-alert"
          opacity="0.28"
        />
      )}
      {Array.from({ length: max + 1 }, (_, v) => {
        const major = v % 5 === 0;
        const [x1, y1] = at(v, 88);
        const [x2, y2] = at(v, major ? 77 : 83);
        return (
          <line
            key={v}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            className="stroke-night-ink-2"
            strokeWidth={major ? 2.2 : 1}
            opacity={major ? 0.9 : 0.45}
          />
        );
      })}
      {[0, 15, 30, max].map((v) => {
        const [x, y] = at(v, 63);
        return (
          <text
            key={v}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-night-muted text-[13px] font-semibold"
          >
            {v}
          </text>
        );
      })}
      <polygon points={needle} className="fill-alert" />
      <circle cx={G} cy={G} r="9" className="fill-gold" />
      <circle cx={G} cy={G} r="3.5" className="fill-night-inset" />
      {/* glass reflection */}
      <path d="M38 78 A78 78 0 0 1 96 30" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.07" />
    </svg>
  );
}

/* ---------- Balance: weight change on a two-pan scale ---------- */

const W = 360;
const PX = W / 2;
const PY = 40;
const ARM = W / 4;
const TILT = 11; // degrees at full weight difference

interface WeightBalanceProps {
  progress: number;
  heavy: { label: string; value: string };
  light: { label: string; value: string };
  ariaLabel: string;
}

function Pan({ x, y, value, tone }: { x: number; y: number; value: string; tone: "alert" | "leaf" }) {
  return (
    <g>
      <path
        d={`M${x} ${y} L${x - 40} ${y + 66} M${x} ${y} L${x + 40} ${y + 66}`}
        className="stroke-night-muted"
        strokeWidth="1.5"
      />
      <text
        x={x}
        y={y + 50}
        textAnchor="middle"
        paintOrder="stroke"
        strokeWidth="6"
        strokeLinejoin="round"
        className={
          tone === "alert"
            ? "fill-alert-text stroke-night-raised text-[16px] font-bold"
            : "fill-leaf-soft stroke-night-raised text-[16px] font-bold"
        }
      >
        {value}
      </text>
      <path
        d={`M${x - 46} ${y + 66} H${x + 46} Q${x + 42} ${y + 88} ${x} ${y + 90} Q${x - 42} ${y + 88} ${x - 46} ${y + 66} Z`}
        className={tone === "alert" ? "fill-alert" : "fill-leaf"}
      />
    </g>
  );
}

export function WeightBalance({ progress, heavy, light, ariaLabel }: WeightBalanceProps) {
  // Negative = anticlockwise: the left (heavier) pan sinks.
  const deg = r2(-TILT * progress);
  const r = (deg * Math.PI) / 180;
  const dx = r2(ARM * Math.cos(r));
  const dy = r2(ARM * Math.sin(r));

  return (
    <figure role="img" aria-label={ariaLabel} className="w-full">
      <svg viewBox={`0 0 ${W} 205`} aria-hidden="true" className="block w-full overflow-visible">
        {/* stand */}
        <path d={`M${PX - 54} 202 L${PX - 40} 188 H${PX + 40} L${PX + 54} 202 Z`} className="fill-night-line-strong" />
        <rect x={PX - 3.5} y={PY} width="7" height="150" rx="3" className="fill-night-line-strong" />
        {/* indicator scale on the post */}
        <path
          d={`M${PX - 30} 168 Q${PX} 176 ${PX + 30} 168`}
          fill="none"
          className="stroke-night-muted"
          strokeWidth="1.5"
        />
        <line x1={PX} x2={PX} y1="166" y2="178" className="stroke-night-muted" strokeWidth="1.5" />
        {/* beam with its pointer */}
        <g transform={`rotate(${deg} ${PX} ${PY})`}>
          <rect x={PX - 1.5} y={PY} width="3" height="126" rx="1.5" className="fill-gold" />
          <rect x={PX - ARM - 6} y={PY - 3.5} width={ARM * 2 + 12} height="7" rx="3.5" className="fill-night-ink-2" />
        </g>
        <Pan x={PX - dx} y={PY - dy} value={heavy.value} tone="alert" />
        <Pan x={PX + dx} y={PY + dy} value={light.value} tone="leaf" />
        <circle cx={PX} cy={PY} r="8" className="fill-gold" />
        <circle cx={PX} cy={PY} r="3" className="fill-night-raised" />
      </svg>
      <figcaption aria-hidden="true" className="mt-2 grid grid-cols-2 text-center text-[length:var(--text-sm)] font-semibold">
        <span className="text-alert-soft">{heavy.label}</span>
        <span className="text-leaf-soft">{light.label}</span>
      </figcaption>
    </figure>
  );
}
