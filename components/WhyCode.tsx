"use client";
import { useEffect, useState } from "react";
import { onPerf, toSeconds, type PerfSnapshot } from "@/lib/perf";
import { useDictionary } from "@/components/i18n/LocaleProvider";

export function WhyCode() {
  const dict = useDictionary();
  const w = dict.whyCode;
  const [mode, setMode] = useState<"tpl" | "tv">("tv");
  const [p, setP] = useState<PerfSnapshot | null>(null);
  const [cls, setCls] = useState(0);

  useEffect(() => {
    onPerf(setP);
    let total = 0;
    try {
      const po = new PerformanceObserver((list) => {
        for (const e of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
          if (!e.hadRecentInput) total += e.value;
        }
        setCls(total);
      });
      po.observe({ type: "layout-shift", buffered: true });
      return () => po.disconnect();
    } catch {
      /* layout-shift unsupported */
    }
  }, []);

  const metrics = [
    { l: w.metrics.load, v: p ? toSeconds(p.load) : "…", u: "s" },
    { l: w.metrics.ttfb, v: p ? `${p.ttfb}` : "…", u: "ms" },
    { l: w.metrics.transfer, v: p ? (p.cached ? w.metrics.cached : `${p.kb}`) : "…", u: p && !p.cached ? "KB" : "" },
    { l: w.metrics.requests, v: p ? `${p.requests}` : "…", u: "" },
    { l: w.metrics.cls, v: cls.toFixed(3), u: "" },
  ];

  return (
    <section className="why" aria-labelledby="why-title">
      <div className="wrap why-grid">
        <div className="why-l">
          <p className="kicker" data-reveal>
            {w.kicker}
          </p>
          <h2 id="why-title" className="h2" data-reveal>
            {w.title} <span className="muted">{w.titleMuted}</span>
          </h2>
          <p className="sec-lede" data-reveal>
            {w.lede}
          </p>

          <div className="seg" role="radiogroup" aria-label={w.compareAria} data-reveal>
            <button role="radio" aria-checked={mode === "tpl"} onClick={() => setMode("tpl")}>
              {w.modeTemplate}
            </button>
            <button role="radio" aria-checked={mode === "tv"} onClick={() => setMode("tv")}>
              {w.modeTvoreo}
            </button>
            <span className="seg-pill" data-pos={mode} aria-hidden="true" />
          </div>

          <dl className="cmp" data-mode={mode} key={mode} aria-live="polite">
            {w.rows.map((r, i) => (
              <div key={r.k} className="cmp-row" style={{ ["--i" as string]: i }}>
                <dt>{r.k}</dt>
                <dd>
                  <span className="cmp-icon" aria-hidden="true">
                    {mode === "tv" ? "✓" : "—"}
                  </span>
                  {mode === "tv" ? r.tv : r.tpl}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="lab" aria-label={w.labAria} data-reveal>
          <div className="lab-head">
            <span className="live-tag">
              <span className="dot" aria-hidden="true" /> {w.liveTag}
            </span>
            <span className="lab-src">PerformanceNavigationTiming</span>
          </div>
          <p className="lab-title">{w.labTitle}</p>
          <ul className="lab-list">
            {metrics.map((m) => (
              <li key={m.l}>
                <span>{m.l}</span>
                <b>
                  {m.v}
                  {m.u && <small> {m.u}</small>}
                </b>
              </li>
            ))}
          </ul>
          <p className="lab-note">{w.labNote}</p>
        </aside>
      </div>
    </section>
  );
}