/**
 * Serialises JSON-LD for a <script type="application/ld+json"> tag.
 * Escapes "<" so a value can never close the script element (requirement E2).
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
