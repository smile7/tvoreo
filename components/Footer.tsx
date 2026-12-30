"use client";

import { useDictionary } from "@/components/i18n/LocaleProvider";

const EMAIL = "office@tvoreo.com";
const PHONE_DISPLAY = "+359 883 472 597";
const PHONE_TEL = "+359883472597";
const SOCIAL = [
  { href: "https://www.linkedin.com/in/silvena-miteva-588284106/", label: "LinkedIn" },
  { href: "https://github.com/smile7/", label: "GitHub" },
] as const;

export function Footer() {
  const { footer: f, homePath } = useDictionary();
  const home = homePath;

  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/tvoreo-logo-white.svg" alt="Tvoreo" width="159" height="57" loading="lazy" />
          <p>{f.tagline}</p>
        </div>
        <nav aria-label={f.pageNavAria}>
          <p className="foot-h">{f.pageTitle}</p>
          <ul>
            {f.pageLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href.startsWith("#") ? `${home}${l.href}` : l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="foot-contact" aria-label={f.contactNavAria}>
          <p className="foot-h">{f.contactTitle}</p>
          <address>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <br />
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <br />
            {f.cityLine}
          </address>
          <a className="btn btn-primary btn-sm foot-cta" href={`${home}#ocenka`} data-magnetic data-estimate="">
            {f.cta}
          </a>
          <p className="foot-social">
            {SOCIAL.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </p>
        </div>
      </div>
      <div className="foot-giant" aria-hidden="true">
        Tvoreo
      </div>
      <div className="wrap foot-bottom">
        <p>{f.copyright}</p>
        <nav className="foot-legal" aria-label={f.legalNavAria}>
          {f.legalLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <p className="foot-made">{f.made}</p>
      </div>
    </footer>
  );
}