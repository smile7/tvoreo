"use client";

import { useDictionary } from "@/components/i18n/LocaleProvider";

export function Process() {
  const p = useDictionary().process;

  return (
    <section className="process" id="proces" aria-labelledby="proc-title">
      <div className="wrap proc-grid">
        <div className="proc-head">
          <p className="kicker" data-reveal>
            {p.kicker}
          </p>
          <h2 id="proc-title" className="h2" data-reveal>
            {p.title} <span className="muted">{p.titleMuted}</span>
          </h2>
          <p className="sec-lede" data-reveal>
            {p.lede}
          </p>
        </div>
        <div className="steps" data-steps>
          <div className="steps-line" aria-hidden="true">
            <span />
          </div>
          <ol>
            {p.steps.map((s, i) => (
              <li key={s.t} className="step" data-step>
                <span className="step-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="step-b">
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
                <span className="step-m">{s.m}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}