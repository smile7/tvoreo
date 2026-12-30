import { readFileSync } from "fs";
import { join } from "path";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Interactions } from "@/components/Interactions";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { getDictionary, type Locale } from "@/lib/i18n";
import { LegalMarkdown } from "@/lib/legal/render";

type LegalPageConfig = {
  locale: Locale;
  file: string;
  path: string;
  otherPath: string;
  homePath: "/" | "/en";
  title: string;
  description: string;
};

export function legalMetadata(config: Pick<LegalPageConfig, "locale" | "path" | "title" | "description">): Metadata {
  const canonical = `https://tvoreo.com${config.path}`;
  const enPath = config.locale === "bg" ? (config.path === "/usloviya" ? "/en/terms" : "/en/privacy") : config.path;
  const bgPath = config.locale === "en" ? (config.path === "/en/terms" ? "/usloviya" : "/poveritelnost") : config.path;
  return {
    title: config.title,
    description: config.description,
    alternates: {
      canonical,
      languages: { "bg-BG": `https://tvoreo.com${bgPath}`, en: `https://tvoreo.com${enPath}`, "x-default": `https://tvoreo.com${bgPath}` },
    },
    robots: process.env.TVOREO_INDEX === "1" ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export function LegalPage({ locale, file, path, otherPath, homePath }: Omit<LegalPageConfig, "title" | "description">) {
  const base = getDictionary(locale);
  const dict = { ...base, path, otherPath, homePath };
  const source = readFileSync(join(process.cwd(), "content/legal", file), "utf8");

  return (
    <LocaleProvider dict={dict}>
      <Header />
      <main id="main" className="legal-page">
        <div className="wrap legal-wrap">
          <LegalMarkdown source={source} />
        </div>
      </main>
      <Footer />
      <Interactions />
    </LocaleProvider>
  );
}