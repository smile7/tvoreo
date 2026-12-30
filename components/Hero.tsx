"use client";

import { DesignCode } from "./DesignCode";
import { Mark, MarkBlueprint } from "./Mark";
import { CodeLines } from "@/lib/highlight";
import { PHONE_TEL } from "@/lib/contact";
import { PerfValue } from "./PerfValue";
import { useDictionary } from "@/components/i18n/LocaleProvider";

export function Hero() {
  const dict = useDictionary();
  const h = dict.hero;

  const design = (
    <div className="hero-inner">
      <div className="eyebrow">
        <p>{h.studio}</p>
        <p className="live-pill">
          <span className="dot" aria-hidden="true" /> {h.loadPrefix} <PerfValue field="visible" seconds /> {h.loadSuffix}
        </p>
      </div>
      <h1 id="hero-title" className="hero-title">
        <span className="w" style={{ ["--i" as string]: 0 }}>
          {h.titleWords[0]}
        </span>{" "}
        <span className="w" style={{ ["--i" as string]: 1 }}>
          {h.titleWords[1]}
        </span>{" "}
        <span className="w accent" style={{ ["--i" as string]: 2 }}>
          {h.titleWords[2].replace(/\.$/, "")}
          <span className="caret" aria-hidden="true">
            .
          </span>
        </span>
      </h1>
      <div className="hero-copy">
        <p className="lede">{h.lede}</p>
        <p className="sub">{h.sub}</p>
        <div className="cta-row">
          <a className="btn btn-primary" href="#ocenka" data-magnetic data-estimate="">
            <span>{h.ctaPrimary}</span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </a>
          <a className="btn btn-ghost" href="#proekti" data-magnetic>
            {h.ctaSecondary}
          </a>
        </div>
        <p className="hero-call">
          {h.callLead} <a href={`tel:${PHONE_TEL}`}>{h.callLink}</a>
        </p>
      </div>
      <div className="hero-stage" aria-hidden="true">
        <div className="hero-glow" />
        <Mark />
      </div>
    </div>
  );

  const code = (
    <div className="hero-code">
      <div className="ed-tabs">
        <span className="on">hero.tsx</span>
        <span>hero.css</span>
        <span>mark.svg</span>
      </div>
      <div className="ed-a">
        <CodeLines code={h.codeSnippet} />
      </div>
      <div className="hero-stage">
        <MarkBlueprint />
      </div>
      <div className="ed-term">
        <span className="c-com">$</span> performance.getEntries()
        <br />
        <span className="ok">✓</span> visible: <PerfValue field="visible" seconds /> s · TTFB <PerfValue field="ttfb" /> ms
      </div>
    </div>
  );

  return (
    <section className="hero" data-hero aria-labelledby="hero-title">
      <DesignCode design={design} code={code} />
    </section>
  );
}