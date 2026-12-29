"use client";

import { MobileNav } from "./MobileNav";
import { useDictionary } from "@/components/i18n/LocaleProvider";

export function Header() {
  const dict = useDictionary();
  const { nav, header, locale, path, otherPath } = dict;

  return (
    <header className="site-header" data-header>
      <a className="skip" href="#main">
        {header.skip}
      </a>
      <div className="hdr">
        <a className="hdr-logo" href="#top" aria-label={header.logoAria}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/tvoreo-logo.svg" alt="Tvoreo" width="137" height="49" fetchPriority="high" />
        </a>
        <nav className="hdr-nav" aria-label={header.navAria}>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hdr-end">
          <div className="lang" role="group" aria-label={header.langAria}>
            <a href={path} aria-current={locale === "bg" ? "true" : undefined} lang="bg">
              BG
            </a>
            <a href={otherPath} aria-current={locale === "en" ? "true" : undefined} lang="en">
              EN
            </a>
          </div>
          <a className="btn btn-primary btn-sm" href="#ocenka" data-magnetic data-estimate="">
            {header.cta}
          </a>
          <MobileNav items={nav} />
        </div>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}