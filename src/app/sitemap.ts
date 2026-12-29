import type { MetadataRoute } from "next";
import { site } from "@/lib/config";
import { locales } from "@/lib/i18n";

/**
 * One entry per language, each naming the other as its translation, so the
 * hreflang pairing in the page head is confirmed here as well.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}`]));

  return locales.map((locale) => {
    return {
      url: `${site.url}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: locale === "en" ? 1 : 0.9,
      alternates: { languages: { ...languages, "x-default": `${site.url}/en` } },
      images: [`${site.url}/og-${locale}.jpg`],
    };
  });
}
