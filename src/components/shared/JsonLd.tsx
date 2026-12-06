import { serializeJsonLd } from "@/lib/json-ld";

/** A JSON-LD block, serialized so "<" in any value cannot close the script. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
  );
}
