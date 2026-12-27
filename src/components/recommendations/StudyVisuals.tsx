import type { ReactNode } from "react";
import type { RecommendationsContent } from "@/content/recommendations";

/**
 * One picture per fat study, each from the figures in its text. They draw
 * themselves as their column scrolls in (globals.css, fact visuals) and
 * stand finished without scroll timelines or with reduced motion.
 */
type Visuals = RecommendationsContent["fat"]["visuals"];

/** Outline of a one-litre oil bottle in a 100 x 220 box. */
const BOTTLE =
  "M40 8h20v46c0 14 22 22 22 46v98c0 8-6 14-14 14H32c-8 0-14-6-14-14v-98c0-24 22-32 22-46Z";

function Bottle({ v }: { v: Visuals["bottle"] }) {
  return (
    <div className="flex h-full items-center gap-6">
      <svg viewBox="0 0 100 220" aria-hidden="true" className="h-full w-auto shrink-0">
        <clipPath id="oil-bottle">
          <path d={BOTTLE} />
        </clipPath>
        <path d={BOTTLE} className="fill-paper-raised" />
        <g clipPath="url(#oil-bottle)">
          <rect data-fill x="0" y="62" width="100" height="158" className="fill-tide-400" />
        </g>
        <path d={BOTTLE} fill="none" strokeWidth="3" className="stroke-tide-700" />
        <rect x="38" y="2" width="24" height="12" rx="3" className="fill-tide-800" />
      </svg>
      <p>
        <span className="block font-display text-[length:var(--text-2xl)] leading-none font-semibold text-tide-900">
          {v.value}
        </span>
        <span className="mt-2 block text-[length:var(--text-sm)] text-ink-2">{v.label}</span>
      </p>
    </div>
  );
}

function RiskBars({ v }: { v: Visuals["risk"] }) {
  const scale = 25;
  return (
    <div className="flex h-full flex-col justify-between">
      <p className="text-[length:var(--text-sm)] text-ink-2">{v.title}</p>
      <dl className="grid gap-2.5">
        {v.rows.map((row) => (
          <div key={row.label}>
            <dt className="text-[length:var(--text-sm)] leading-tight text-ink">{row.label}</dt>
            <dd className="mt-1 flex items-center gap-2">
              <span className="block h-3 flex-1">
                <span
                  data-bar
                  style={{ width: `${(row.less / scale) * 100}%` }}
                  className="block h-full origin-left rounded-r-[4px] bg-tide-500"
                />
              </span>
              <span className="figure w-14 text-right leading-none font-semibold text-tide-900">−{row.less} %</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function FatVersusCarbs({ v }: { v: Visuals["balance"] }) {
  // Both bars share one scale: 30 % fills half the width.
  const width = (value: number) => ({ width: `${(value / 30) * 100}%` });
  return (
    <div className="flex h-full flex-col justify-between">
      <p className="text-[length:var(--text-sm)] text-ink-2">{v.title}</p>
      <dl className="relative grid gap-5">
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-ink-3" />
        <div className="grid grid-cols-2">
          <dt className="col-start-2 pl-3 text-ink">{v.carbs.label}</dt>
          <dd className="col-start-2 mt-1">
            <span data-bar style={width(v.carbs.more)} className="block h-5 origin-left rounded-r-[4px] bg-beet-500" />
            <span className="figure mt-1.5 block pl-3 font-display text-[length:var(--text-xl)] leading-none font-semibold text-ink">
              +{v.carbs.more} %
            </span>
          </dd>
        </div>
        <div className="grid grid-cols-2">
          <dt className="pr-3 text-right text-ink">{v.fat.label}</dt>
          <dd className="col-start-1 mt-1 text-right">
            <span
              data-bar
              style={width(v.fat.less)}
              className="ml-auto block h-5 origin-right rounded-l-[4px] bg-tide-500"
            />
            <span className="figure mt-1.5 block pr-3 font-display text-[length:var(--text-xl)] leading-none font-semibold text-ink">
              −{v.fat.less} %
            </span>
          </dd>
        </div>
      </dl>
    </div>
  );
}

/** The visuals in the order of fat.studies: PREDIMED, Ke et al., PURE. */
export function studyVisuals(v: Visuals): ReactNode[] {
  return [
    <Bottle key="bottle" v={v.bottle} />,
    <RiskBars key="risk" v={v.risk} />,
    <FatVersusCarbs key="balance" v={v.balance} />,
  ];
}
