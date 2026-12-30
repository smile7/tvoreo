import type { Metadata } from "next";
import type { MetadataRoute } from "next";

const ROBOTS_ALLOW: Metadata["robots"] = {
  index: true,
  follow: true,
  "max-snippet": -1,
  "max-image-preview": "large",
  "max-video-preview": -1,
};
const ROBOTS_DENY: Metadata["robots"] = { index: false, follow: false };

export function isSearchIndexingEnabled(): boolean {
  if (process.env.TVOREO_INDEX === "0") return false;
  if (process.env.TVOREO_INDEX === "1") return true;
  if (process.env.VERCEL_ENV === "preview") return false;
  return true;
}

export function metadataRobots(): Metadata["robots"] {
  return isSearchIndexingEnabled() ? ROBOTS_ALLOW : ROBOTS_DENY;
}

/** Правилото важи и за AI ботовете (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended). */
export function robotsTxtRules(): MetadataRoute.Robots["rules"] {
  return isSearchIndexingEnabled()
    ? { userAgent: "*", allow: "/", disallow: "/api/" }
    : { userAgent: "*", disallow: "/" };
}