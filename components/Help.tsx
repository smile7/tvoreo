"use client";

import { useDictionary } from "@/components/i18n/LocaleProvider";

export function Help() {
  const h = useDictionary().help;

  return (
    <section className="help" aria-labelledby="help-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            {h.kicker}
          </p>
          <h2 id="help-title" className="h2" data-reveal>
            {h.title} <span className="muted">{h.titleMuted}</span>
          </h2>
        </div>
        <ul className="help-grid">
          {h.items.map((item, i) => (
            <li key={item.text} className="help-card" data-reveal data-spot style={{ ["--i" as string]: i }}>
              <a href="#ocenka" data-estimate={item.type} data-cursor={h.cursor}>
                <span className="help-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="help-t">{item.text}</span>
                <svg className="help-arrow" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
