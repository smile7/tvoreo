"use client";

import { useDictionary } from "@/components/i18n/LocaleProvider";

function withPh(text: string) {
  return text.split(/(\[[^\]]+\])/).map((p, i) => (p.startsWith("[") ? <span key={i} className="ph-inline">{p}</span> : p));
}

export function Faq() {
  const f = useDictionary().faq;

  return (
    <section className="faq" id="vaprosi" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-head">
          <p className="kicker" data-reveal>
            {f.kicker}
          </p>
          <h2 id="faq-title" className="h2" data-reveal>
            {f.title} <span className="muted">{f.titleMuted}</span>
          </h2>
          <p className="sec-lede" data-reveal>
            {f.lede}
          </p>
        </div>
        <div className="faq-list">
          {f.items.map((item, i) => (
            <details key={item.q} className="qa" name="faq" data-reveal open={i === 0}>
              <summary>
                <span className="qa-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="qa-q">{item.q}</span>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>{withPh(item.a)}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}