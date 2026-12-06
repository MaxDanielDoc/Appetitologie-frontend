import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/**
 * Open to all crawlers. The AI-crawler policy is the owner's decision and is
 * still open (requirement.md Q9); until it is answered no crawler is singled
 * out. Robots rules are crawl hints, not access control.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteUrl).href,
  };
}
