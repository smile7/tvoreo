import type { MetadataRoute } from "next";

const SITE = "https://tvoreo.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${SITE}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: { bg: `${SITE}/`, en: `${SITE}/en` } },
    },
    {
      url: `${SITE}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: { bg: `${SITE}/`, en: `${SITE}/en` } },
    },
  ];
}