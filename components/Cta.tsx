"use client";

import { QuickForm } from "./QuickForm";
import { useDictionary } from "@/components/i18n/LocaleProvider";

export function Cta() {
  const c = useDictionary().cta;

  return (
    <section className="cta-final" id="kontakt" aria-labelledby="cta-title">
      <div className="wrap cta-grid">
        <div className="cta-l">
          <p className="kicker kicker-d" data-reveal>
            {c.kicker}
          </p>
          <h2 id="cta-title" className="h-xl" data-reveal>
            {c.title} <span className="accent-d">{c.titleAccent}</span>
          </h2>
          <p className="sec-lede" data-reveal>
            {c.lede}
          </p>
          <a className="btn btn-xl" href="#ocenka" data-magnetic data-estimate="" data-reveal>
            <span>{c.primary}</span>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </a>
          <ul className="contacts" data-reveal>
            <li>
              <span>{c.phone}</span>
              <span className="ph-inline">+359 883 472 597</span>
            </li>
            <li>
              <span>{c.email}</span>
              <span className="ph-inline">office@tvoreo.com</span>
            </li>
          </ul>
        </div>
        <div className="cta-r" data-reveal>
          <p className="qf-h">{c.quickHeading}</p>
          <QuickForm />
        </div>
      </div>
    </section>
  );
}