"use client";

import { useDictionary } from "@/components/i18n/LocaleProvider";

const Arrow = () => (
  <svg className="tile-arrow" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

function tileUi(id: string, domainExample: string | undefined, addToCart: string | undefined) {
  switch (id) {
    case "web":
      return (
        <div className="ui-browser">
          <div className="ub-bar">
            <i />
            <i />
            <i />
            <span>{domainExample}</span>
          </div>
          <div className="ub-body">
            <div className="ub-hero">
              <b />
              <b />
              <em />
            </div>
            <div className="ub-grid">
              <s />
              <s />
              <s />
            </div>
          </div>
          <div className="ub-cursor" />
        </div>
      );
    case "shop":
      return (
        <div className="ui-shop">
          <div className="us-card">
            <div className="us-img" />
            <b />
            <em>{addToCart}</em>
          </div>
          <div className="us-cart">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M3 4h2l2.4 11h11L21 7H6.2" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="9" cy="19.5" r="1.5" fill="currentColor" />
              <circle cx="17" cy="19.5" r="1.5" fill="currentColor" />
            </svg>
            <span className="us-n">
              <i>1</i>
              <i>2</i>
            </span>
          </div>
          <div className="us-fly" />
        </div>
      );
    case "app":
      return (
        <div className="ui-dash">
          <div className="ud-side">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="ud-main">
            <div className="ud-kpi">
              <b />
              <b />
              <b />
            </div>
            <div className="ud-bars">
              {[42, 68, 51, 84, 60, 92, 74].map((h, i) => (
                <s key={i} style={{ ["--h" as string]: `${h}%`, ["--i" as string]: i }} />
              ))}
            </div>
          </div>
        </div>
      );
    case "museum":
      return (
        <div className="ui-museum">
          <svg className="um-map" viewBox="0 0 200 120" aria-hidden="true">
            <path d="M10 90 C 50 40, 80 110, 120 60 S 180 30, 192 20" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 6" />
            <circle cx="120" cy="60" r="5" />
          </svg>
          <div className="um-wave">
            {Array.from({ length: 18 }).map((_, i) => (
              <s key={i} style={{ ["--i" as string]: i }} />
            ))}
          </div>
        </div>
      );
    case "mobile":
      return (
        <div className="ui-phone">
          <div className="up-notch" />
          <div className="up-list">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="up-row">
                <i />
                <b />
              </div>
            ))}
          </div>
        </div>
      );
    case "qr":
      return (
        <div className="ui-qr">
          <div className="uq-code">
            {Array.from({ length: 49 }).map((_, i) => {
              const r = Math.floor(i / 7),
                c = i % 7;
              const finder = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
              const on = finder || [3, 9, 10, 17, 19, 23, 24, 25, 29, 31, 33, 38, 39, 44, 46, 48].includes(i);
              return <i key={i} className={on ? "on" : ""} />;
            })}
          </div>
          <div className="uq-scan" />
        </div>
      );
    default:
      return null;
  }
}

export function Services() {
  const s = useDictionary().services;

  return (
    <section className="services" id="uslugi" aria-labelledby="svc-title">
      <div className="wrap">
        <div className="sec-head sec-head-split">
          <p className="kicker" data-reveal>
            {s.kicker}
          </p>
          <h2 id="svc-title" className="h2" data-reveal>
            {s.title} <span className="muted">{s.titleMuted}</span>
          </h2>
          <p className="sec-lede" data-reveal>
            {s.lede}
          </p>
        </div>

        <ul className="bento">
          {s.tiles.map((t) => (
            <li key={t.id} className={`tile ${t.cls}`} data-spot data-reveal>
              <a href="#ocenka" data-estimate={t.type} data-cursor={t.cursor}>
                <div className="tile-ui" aria-hidden="true">
                  {tileUi(t.id, t.domainExample, t.addToCart)}
                </div>
                <div className="tile-txt">
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
                <Arrow />
              </a>
            </li>
          ))}
          <li className="tile t-other" data-spot data-reveal>
            <a href="#ocenka" data-estimate="other" data-cursor={s.otherCursor}>
              <div className="tile-q" aria-hidden="true">
                <span className="q-l">‹</span>
                <span className="q-m">?</span>
                <span className="q-r">›</span>
              </div>
              <div className="tile-txt">
                <h3>{s.otherTitle}</h3>
                <p>{s.otherText}</p>
              </div>
              <Arrow />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}