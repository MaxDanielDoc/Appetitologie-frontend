import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Literata } from "next/font/google";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header/SiteHeader";
import { SiteFooter } from "@/components/site-footer/SiteFooter";
import { PalettePreview } from "@/components/palette/PalettePreview";
import { isPalettePreviewEnabled, paletteInitScript } from "@/config/palettes";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteUrl } from "@/lib/site";
import "../globals.css";

// German and English need only the latin subset (it covers ä ö ü ß and the
// typographic quotes and dashes); latin-ext would double the preloaded fonts.
const literata = Literata({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-literata",
  display: "swap",
});

// Next.js has no fallback metrics for this family, so instead of a metric-
// adjusted fallback we use display "optional": the preloaded font is used if
// ready, otherwise the fallback stays. Either way text never swaps (no CLS, H1).
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  display: "optional",
  adjustFontFallback: false,
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { brand } = getDictionary(lang);

  return {
    metadataBase: siteUrl,
    title: { default: brand.name, template: `%s | ${brand.name}` },
    // The card image is the opengraph-image file in this segment; X/Twitter
    // falls back to og:image, so only the card type is set here.
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const palettePreview = isPalettePreviewEnabled();

  return (
    // suppressHydrationWarning: browser translation (e.g. Chrome Translate)
    // rewrites <html lang> and adds a class before React hydrates. This only
    // silences attribute mismatches on <html> itself, not its children.
    <html
      lang={lang}
      className={`${literata.variable} ${atkinson.variable} h-full overflow-x-clip`}
      suppressHydrationWarning
    >
      {palettePreview && (
        <head>
          {/* Applies the previewed palette before first paint (no flash). */}
          <script dangerouslySetInnerHTML={{ __html: paletteInitScript }} />
        </head>
      )}
      <body className="flex min-h-full flex-col overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-teal-deep focus:px-4 focus:py-2.5 focus:text-paper"
        >
          {dict.a11y.skipToContent}
        </a>
        <SiteHeader lang={lang} dict={dict} />
        {children}
        <SiteFooter lang={lang} dict={dict} />
        {palettePreview && <PalettePreview lang={lang} />}
      </body>
    </html>
  );
}
