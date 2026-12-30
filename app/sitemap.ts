import type { MetadataRoute } from "next";

const SITE = "https://tvoreo.com";

const LEGAL = [
  { path: "/usloviya", priority: 0.3 },
  { path: "/poveritelnost", priority: 0.3 },
  { path: "/en/terms", priority: 0.3 },
  { path: "/en/privacy", priority: 0.3 },
] as const;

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
    ...LEGAL.map(({ path, priority }) => ({
      url: `${SITE}${path}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority,
    })),
  ];
}