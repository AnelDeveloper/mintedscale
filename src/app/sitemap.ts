import type { MetadataRoute } from "next";
import { site } from "@/lib/config";

/**
 * One page for now: the English homepage. /bs forwards to it until the new
 * site is translated, so it is left out rather than listed as a duplicate.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/en`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${site.url}/og-en.jpg`],
    },
  ];
}
