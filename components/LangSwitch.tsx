"use client";

import { useDictionary } from "@/components/i18n/LocaleProvider";

export function LangSwitch() {
  const { header, locale, path, otherPath } = useDictionary();
  const bgPath = locale === "bg" ? path : otherPath;
  const enPath = locale === "en" ? path : otherPath;

  return (
    <div className="lang" role="group" aria-label={header.langAria}>
      <a href={bgPath} aria-current={locale === "bg" ? "true" : undefined} lang="bg" hrefLang="bg">
        BG
      </a>
      <a href={enPath} aria-current={locale === "en" ? "true" : undefined} lang="en" hrefLang="en">
        EN
      </a>
    </div>
  );
}
