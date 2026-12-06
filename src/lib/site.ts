function readSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (!raw) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL is not set. Add it to .env (see .env.example).",
    );
  }
  try {
    return new URL(raw);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid URL: "${raw}"`);
  }
}

/** Public production origin, e.g. https://appetitologie.de */
export const siteUrl = readSiteUrl();
