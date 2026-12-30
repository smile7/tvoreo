import type { MetadataRoute } from "next";
import { robotsTxtRules } from "@/lib/search-indexing";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: robotsTxtRules(),
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
