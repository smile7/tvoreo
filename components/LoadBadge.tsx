"use client";
import { useEffect, useState } from "react";
import { onPerf, toSeconds, type PerfSnapshot } from "@/lib/perf";
import { useDictionary } from "@/components/i18n/LocaleProvider";

export function LoadBadge() {
  const lb = useDictionary().loadBadge;
  const [p, setP] = useState<PerfSnapshot | null>(null);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    onPerf(setP);
    const targets = ["[data-hero]", "#ocenka", "#kontakt", "footer"].map((s) => document.querySelector(s)).filter(Boolean) as Element[];
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        setHidden(seen.size > 0);
      },
      { threshold: 0.05 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  if (!p) return null;
  return (
    <div className="load-badge" data-open={open} data-hidden={hidden}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="lb-more" data-cursor={lb.cursor}>
        <span className="dot" aria-hidden="true" />
        <span className="lb-txt">
          {lb.loaded} <b>{toSeconds(p.visible)} s</b>
        </span>
      </button>
      <div id="lb-more" className="lb-more" hidden={!open}>
        <dl>
          <div>
            <dt>{lb.firstByte}</dt>
            <dd>{p.ttfb} ms</dd>
          </div>
          <div>
            <dt>{lb.domReady}</dt>
            <dd>{p.dom} ms</dd>
          </div>
          <div>
            <dt>{lb.transferred}</dt>
            <dd>{p.cached ? lb.fromCache : `${p.kb} KB`}</dd>
          </div>
          <div>
            <dt>{lb.requests}</dt>
            <dd>{p.requests}</dd>
          </div>
        </dl>
        <p>{lb.footnote}</p>
      </div>
    </div>
  );
}