import Script from "next/script";
import { body, display } from "@/app/fonts";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import type { Locale } from "@/lib/i18n";
import "@/app/globals.css";

type RootDocumentProps = { locale: Locale; children: React.ReactNode };

/* Общ <html> за двата езика. Всеки език има собствен root layout, за да е верен lang и страниците да са статични. */
export function RootDocument({ locale, children }: RootDocumentProps) {
  return (
    <html lang={locale} className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <Script id="tvoreo-js-class" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js')`}
        </Script>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
