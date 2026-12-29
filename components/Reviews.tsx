"use client";

import { useDictionary } from "@/components/i18n/LocaleProvider";

export function Reviews() {
  const r = useDictionary().reviews;

  return (
    <section className="reviews" aria-labelledby="rev-title">
      <div className="wrap">
        <div className="sec-head sec-head-row">
          <div>
            <p className="kicker" data-reveal>
              {r.kicker}
            </p>
            <h2 id="rev-title" className="h2" data-reveal>
              {r.title} <span className="muted">{r.titleMuted}</span>
            </h2>
          </div>
        </div>
        <div className="rev-grid">
          {[1, 2, 3].map((n) => (
            <figure key={n} className="rev" data-reveal style={{ ["--i" as string]: n }}>
              <span className="rev-q" aria-hidden="true">
                "
              </span>
              <blockquote>
                <p className="ph-text">{r.placeholderQuoteTemplate.replace("{n}", String(n))}</p>
              </blockquote>
              <figcaption>
                <span className="rev-av" aria-hidden="true" />
                <span>
                  <b className="ph-text">{r.placeholderName}</b>
                  <small className="ph-text">{r.placeholderMeta}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}