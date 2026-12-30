"use client";

import { useDictionary } from "@/components/i18n/LocaleProvider";

function withPh(term: string) {
  const parts = term.split(/(\[[^\]]+\])/);
  return parts.map((p, i) => (p.startsWith("[") ? <span key={i} className="ph-inline">{p}</span> : p));
}

export function Tiers() {
  const t = useDictionary().tiers;

  return (
    <section className="tiers" aria-labelledby="tiers-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            {t.kicker}
          </p>
          <h2 id="tiers-title" className="h2" data-reveal>
            {t.title} <span className="muted">{t.titleMuted}</span>
          </h2>
        </div>
        <div className="tier-grid">
          {t.tiers.map((tier, i) => (
            <article key={tier.id} className={`tier ${tier.featured ? "tier-f" : ""}`} data-reveal data-spot style={{ ["--i" as string]: i }}>
              <header>
                <span className="tier-i" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{tier.n}</h3>
                {tier.featured && tier.featuredLabel && <span className="pill">{tier.featuredLabel}</span>}
              </header>
              <p className="tier-lead">{tier.lead}</p>
              <p className="tier-who">{tier.who}</p>
              <ul>
                {tier.gets.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              <p className="tier-term">{withPh(tier.term)}</p>
              <a className={`btn ${tier.featured ? "btn-light" : "btn-outline"}`} href="#ocenka" data-estimate-tier={tier.id} data-magnetic>
                {tier.cta}
              </a>
            </article>
          ))}
        </div>
        <p className="tiers-note" data-reveal>
          {t.note}
        </p>
      </div>
    </section>
  );
}