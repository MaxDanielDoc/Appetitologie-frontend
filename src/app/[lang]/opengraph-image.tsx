import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/**
 * The social preview for every page under [lang] until a page brings its own:
 * the hero question in Literata on paper, the plate on the teal field, the
 * brand line beneath. ImageResponse cannot read CSS variables, so the brand
 * tokens (tokens.css) are repeated here as hex values.
 */
const C = {
  paper: "#f5f7f4",
  field: "#dcecec",
  tide200: "#b5d7da",
  tide600: "#1b5f6e",
  tide800: "#103f49",
  ink2: "#34413e",
  beet200: "#e8b9c8",
} as const;

const size = { width: 1200, height: 630 };

// One static weight, read synchronously once at module scope: a predictable
// value under Cache Components, so the image prerenders (bundle limit 500 KB; this is 171 KB).
const literata = readFileSync(join(process.cwd(), "src/assets/fonts/Literata-SemiBold.ttf"));

/** The dictionary marks hyphenation points with U+00AD; images and alt text need none. */
const stripSoftHyphens = (s: string) => s.replace(/\u00AD/g, "");

function altFor(lang: Locale) {
  const { brand, home } = getDictionary(lang);
  return `${brand.name}: ${stripSoftHyphens(home.hero.title)} ${brand.byline}`;
}

export function generateImageMetadata({ params }: { params: { lang: string } }) {
  const lang: Locale = isLocale(params.lang) ? params.lang : "de";
  return [{ id: "og", alt: altFor(lang), size, contentType: "image/png" }];
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "de";
  const { brand, home } = getDictionary(lang);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: C.paper }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "64%",
            padding: "72px 56px 64px 72px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: C.tide800,
            }}
          >
            {stripSoftHyphens(home.hero.title)}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", fontSize: 40, color: C.tide800 }}>{brand.name}</div>
            <div style={{ display: "flex", fontSize: 26, color: C.ink2 }}>{brand.byline}</div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "36%",
            background: C.field,
            borderBottomLeftRadius: 64,
          }}
        >
          <svg width="340" height="340" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="48" fill="none" stroke={C.tide200} strokeWidth="0.6" />
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke={C.beet200}
              strokeWidth="0.6"
              strokeDasharray="1 2.5"
            />
            <circle cx="50" cy="50" r="27" fill={C.tide600} />
            <mask id="bite">
              <rect width="100" height="100" fill="white" />
              <circle cx="62" cy="38" r="5.2" fill="black" />
              <circle cx="64.4" cy="44.2" r="3.6" fill="black" />
            </mask>
            <circle cx="50" cy="50" r="13.7" fill={C.paper} mask="url(#bite)" />
            <circle
              cx="50"
              cy="50"
              r="7.1"
              fill="none"
              stroke={C.tide600}
              strokeWidth="1.4"
              mask="url(#bite)"
            />
          </svg>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Literata", data: literata, style: "normal", weight: 600 }],
    },
  );
}
