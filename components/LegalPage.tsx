import { readFileSync } from "fs";
import { join } from "path";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Interactions } from "@/components/Interactions";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { getDictionary, type Locale } from "@/lib/i18n";
import { LegalMarkdown } from "@/lib/legal/render";
import { PAGES, type PageKey } from "@/lib/seo";

type LegalPageProps = { locale: Locale; page: PageKey; file: string };

export function LegalPage({ locale, page, file }: LegalPageProps) {
  const base = getDictionary(locale);
  const dict = { ...base, path: PAGES[page][locale], otherPath: PAGES[page][base.otherLocale] };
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