import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import landTopology from "world-atlas/land-110m.json";
import type { Region, RegionKey } from "@/content/gne/types";

/** Where each region's marker sits, as [longitude, latitude]. */
const COORDS: Record<RegionKey, [number, number]> = {
  alaska: [-152, 64],
  northAmerica: [-112, 55],
  southAmerica: [-76, -10],
  southSea: [166, -16],
  switzerland: [7.9, 46.4],
  newZealand: [174, -41],
  usa: [-97, 38],
};

const WIDTH = 960;
const HEIGHT = 470;

// Projected once at module load: the land outline never changes, so the
// map costs the browser no script at all (Server Component).
const topology = landTopology as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(topology, topology.objects.land);
const projection = geoNaturalEarth1().fitExtent(
  [
    [8, 8],
    [WIDTH - 8, HEIGHT - 8],
  ],
  { type: "MultiPoint", coordinates: [[-170, 78], [180, -56]] },
);
const landPath = geoPath(projection)(land) ?? "";

interface WorldMapProps {
  regions: readonly Region[];
  label: string;
  legendHistorical: string;
  legendToday: string;
}

/**
 * Explore the world (requirement 3.4): Price's regions (historical, 1930s)
 * and today's measurement on a Natural Earth projection. Each numbered
 * marker is a link to its card below, so the map works with keyboard and
 * screen reader, and the cards carry all the content. On phones the
 * markers are drawn larger so each stays a 24px+ touch target.
 */
export function WorldMap({ regions, label, legendHistorical, legendToday }: WorldMapProps) {
  return (
    <figure className="diagram">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="h-auto w-full" aria-labelledby="world-map-title">
        <title id="world-map-title">{label}</title>
        <path d={landPath} className="fill-tide-100 stroke-tide-200" strokeWidth={0.6} />
        {regions.map((r, i) => {
          const point = projection(COORDS[r.key]);
          if (!point) return null;
          const [x, y] = point;
          return (
            <a key={r.key} href={`#region-${r.key}`} aria-label={`${i + 1}. ${r.name}`} className="group">
              <circle cx={x} cy={y} r={22} className="fill-transparent max-sm:[r:44px]" />
              <circle
                cx={x}
                cy={y}
                r={14}
                className={
                  "max-sm:[r:30px] max-sm:[stroke-width:5px] " +
                  (r.historical
                    ? "fill-tide-700 stroke-paper transition-[fill] group-hover:fill-tide-900 group-focus-visible:fill-tide-900"
                    : "fill-beet stroke-paper transition-[fill] group-hover:fill-beet-700 group-focus-visible:fill-beet-700")
                }
                strokeWidth={3}
              />
              <text
                x={x}
                y={y}
                dy="0.35em"
                textAnchor="middle"
                className="pointer-events-none fill-paper font-body text-[15px] font-semibold max-sm:text-[32px]"
              >
                {i + 1}
              </text>
            </a>
          );
        })}
      </svg>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[length:var(--text-sm)] text-ink-2">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3.5 rounded-full bg-tide-700" />
          {legendHistorical}
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3.5 rounded-full bg-beet" />
          {legendToday}
        </span>
      </figcaption>
    </figure>
  );
}
