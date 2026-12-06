import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Language routing (requirement.md D1):
 * - German is served at the root: "/x" is rewritten to the internal "/de/x".
 * - English lives under "/en/...".
 * - "/de/..." is redirected to the root so German never has two URLs.
 * Kept self-contained: proxy should not rely on shared app modules.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  if (pathname === "/de" || pathname.startsWith("/de/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/de" : `/de${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next.js internals, generated social images (Next.js
  // links them at their internal /de/... and /en/... paths) and any file with
  // an extension (icon.svg, robots.txt, sitemap.xml, images, ...).
  matcher: ["/((?!api|_next/static|_next/image|.*opengraph-image|.*twitter-image|.*\\..*).*)"],
};
