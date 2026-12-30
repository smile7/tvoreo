import type { Metadata, Viewport } from "next";
import { getDictionary, type Locale } from "@/lib/i18n";
import { metadataRobots } from "@/lib/search-indexing";

export const SITE_URL = "https://tvoreo.com";

export const PAGES = {
  home: { bg: "/", en: "/en" },
  terms: { bg: "/usloviya", en: "/en/terms" },
  privacy: { bg: "/poveritelnost", en: "/en/privacy" },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof PAGES;

export function pageUrl(page: PageKey, locale: Locale): string {
  return `${SITE_URL}${PAGES[page][locale]}`;
}

export function shareImageUrl(locale: Locale): string {
  return `${SITE_URL}/og/tvoreo-${locale}.png`;
}

/** hreflang за страница. x-default е английската версия: за посетители, чийто език не е нито bg, нито en. */
export function languageAlternates(page: PageKey) {
  return { bg: pageUrl(page, "bg"), en: pageUrl(page, "en"), "x-default": pageUrl(page, "en") };
}

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Tvoreo",
  authors: [{ name: "Tvoreo", url: SITE_URL }],
  formatDetection: { telephone: false },
};

export const siteViewport: Viewport = {
  themeColor: "#F5F7FA",
  width: "device-width",
  initialScale: 1,
};

type PageMetadataConfig = {
  locale: Locale;
  page: PageKey;
  title: string;
  description: string;
  /** Текст за споделяне в социални мрежи, ако се различава от този за търсачки. */
  social?: { title: string; description: string };
};

export function pageMetadata({ locale, page, title, description, social }: PageMetadataConfig): Metadata {
  const dict = getDictionary(locale);
  const share = social ?? { title, description };
  const images = [{ url: shareImageUrl(locale), width: 1200, height: 630, alt: `Tvoreo — ${dict.jsonLd.slogan}` }];

  return {
    title,
    description,
    robots: metadataRobots(),
    alternates: { canonical: pageUrl(page, locale), languages: languageAlternates(page) },
    openGraph: {
      type: "website",
      siteName: "Tvoreo",
      locale: dict.meta.openGraph.locale,
      alternateLocale: getDictionary(dict.otherLocale).meta.openGraph.locale,
      url: pageUrl(page, locale),
      title: share.title,
      description: share.description,
      images,
    },
    twitter: { card: "summary_large_image", title: share.title, description: share.description, images },
  };
}

export function homeMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  return {
    ...pageMetadata({
      locale,
      page: "home",
      title: meta.title,
      description: meta.description,
      social: { title: meta.openGraph.title, description: meta.openGraph.description },
    }),
    keywords: meta.keywords,
  };
}
