import { notFound } from "next/navigation";

// This route only ever calls notFound(), so it never renders UI that
// instant-navigation validation could check (like Next's own /_not-found,
// which the framework excludes automatically).
export const instant = false;

/**
 * Any URL under a language that no route handles renders [lang]/not-found.tsx
 * inside the root layout (header, lang attribute, styles), instead of the
 * bare framework 404.
 */
export default function CatchAllNotFound() {
  notFound();
}
