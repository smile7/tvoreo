"use client";

import { useDictionary } from "@/components/i18n/LocaleProvider";

export function Footer() {
  const dict = useDictionary();
  const f = dict.footer;

  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/tvoreo-logo-white.svg" alt="Tvoreo" width="159" height="57" loading="lazy" />
          <p>{f.tagline}</p>
        </div>
        <nav aria-label={f.servicesNavAria}>
          <p className="foot-h">{f.servicesTitle}</p>
          <ul>
            {f.services.map((s) => (
              <li key={s}>
                <a href="#uslugi">{s}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={f.studioNavAria}>
          <p className="foot-h">{f.studioTitle}</p>
          <ul>
            {f.studioLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="foot-h">{f.companyTitle}</p>
          <address>
            <span className="ph-inline">{f.companyNamePh}</span>
            {dict.locale === "bg" ? " · ЕИК " : " · ID "}
            <span className="ph-inline">{f.eikPh}</span>
            <br />
            <span className="ph-inline">{f.addressPh}</span>, {f.cityLine}
            <br />
            <span className="ph-inline">{f.phonePh}</span>
          </address>
          <p className="foot-social">
            <span className="ph-inline">[LinkedIn]</span> <span className="ph-inline">[GitHub]</span>{" "}
            <span className="ph-inline">[Clutch]</span> <span className="ph-inline">[Google]</span>
          </p>
        </div>
      </div>
      <div className="foot-giant" aria-hidden="true">
        Tvoreo
      </div>
      <div className="wrap foot-bottom">
        <p>{f.copyright}</p>
        <p>
          <span className="ph-inline">{f.privacyPh}</span> · <span className="ph-inline">{f.cookiesPh}</span>
        </p>
        <p className="foot-made">{f.made}</p>
      </div>
    </footer>
  );
}