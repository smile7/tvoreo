"use client";

import Image from "next/image";
import { useDictionary } from "@/components/i18n/LocaleProvider";

export function Team() {
  const t = useDictionary().team;

  return (
    <section className="team" id="ekip" aria-labelledby="team-title">
      <div className="wrap team-grid">
        <figure className="portrait" data-reveal>
          <div className="portrait-frame">
            <Image
              src="/team/silvena-miteva.jpg"
              alt={t.name}
              fill
              sizes="(min-width: 960px) 38vw, min(440px, 92vw)"
            />
          </div>
          <figcaption>
            <b>{t.name}</b>
            <span>{t.role}</span>
          </figcaption>
        </figure>
        <div className="team-copy">
          <p className="kicker" data-reveal>
            {t.kicker}
          </p>
          <h2 id="team-title" className="h2" data-reveal>
            {t.title} <span className="muted">{t.titleMuted}</span>
          </h2>
          <p className="team-text" data-reveal>
            {t.bio1}
          </p>
          <p className="team-text" data-reveal>
            &ldquo;{t.quote}&rdquo;
          </p>
          <ul className="team-links" data-reveal>
            <li>
              <a href="https://github.com/smile7/" target="_blank" rel="noopener" className="link-arrow">
                <span className="ph-inline">Github</span>
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/silvena-miteva-588284106/" target="_blank" rel="noopener" className="link-arrow">
                <span className="ph-inline">Linkedin</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
