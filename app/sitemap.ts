import type { MetadataRoute } from "next";
import { languageAlternates, pageUrl, type PageKey } from "@/lib/seo";

const LOCALES = ["bg", "en"] as const;
const LEGAL_PAGES: PageKey[] = ["terms", "privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  // Картата се генерира при build, т.е. датата е на последното публикуване.
  const lastModified = new Date();
  return [
    ...LOCALES.map((locale) => ({
      url: pageUrl("home", locale),
      lastModified,
      alternates: { languages: languageAlternates("home") },
    })),
    ...LEGAL_PAGES.flatMap((page) =>
      LOCALES.map((locale) => ({
        url: pageUrl(page, locale),
        alternates: { languages: languageAlternates(page) },
      })),
    ),
  ];
}
