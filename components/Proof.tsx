"use client";

import { useDictionary } from "@/components/i18n/LocaleProvider";

export function Proof() {
  const p = useDictionary().proof;

  return (
    <section className="proof" aria-label={p.aria}>
      <div className="marquee" data-cursor="">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1 ? true : undefined}>
              {p.marquee.map((m) => (
                <li key={m}>
                  <svg viewBox="-90 -60 180 120" width="22" height="15" aria-hidden="true">
                    <path d="M-36 -50 L-86 0 L-36 50 M36 -50 L86 0 L36 50" fill="none" stroke="currentColor" strokeWidth="14" />
                  </svg>
                  {m}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="wrap stats">
        {p.stats.map((s) => (
          <div key={s.l} className="stat" data-reveal>
            <p className="stat-v">{s.v}</p>
            <p className="stat-l">{s.l}</p>
            {s.tag && <span className="stat-tag">{s.tag}</span>}
          </div>
        ))}
      </div>
    </section>
  );
}