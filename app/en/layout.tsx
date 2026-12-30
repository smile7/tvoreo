import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";

const SITE = "https://tvoreo.com";
const dict = getDictionary("en");

export const metadata: Metadata = {
  title: dict.meta.title,
  description: dict.meta.description,
  alternates: {
    canonical: "/en",
    languages: { "bg-BG": "/", en: "/en", "x-default": "/" },
  },
  keywords: dict.meta.keywords,
  openGraph: {
    type: "website",
    locale: dict.meta.openGraph.locale,
    url: `${SITE}/en`,
    siteName: "Tvoreo",
    title: dict.meta.openGraph.title,
    description: dict.meta.openGraph.description,
  },
  twitter: {
    card: "summary_large_image",
    title: dict.meta.twitter.title,
    description: dict.meta.twitter.description,
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return children;
}