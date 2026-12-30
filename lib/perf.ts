export type PerfSnapshot = {
  visible: number;
  ttfb: number;
  dom: number;
  kb: number;
  requests: number;
  cached: boolean;
};

const openedInBackground = typeof document !== "undefined" && document.visibilityState === "hidden";

function onFirstPaint(cb: (ms: number | null) => void) {
  const supported =
    typeof PerformanceObserver !== "undefined" && PerformanceObserver.supportedEntryTypes?.includes("paint");
  if (openedInBackground || !supported) {
    cb(null);
    return;
  }
  const po = new PerformanceObserver((list) => {
    const fcp = list.getEntriesByName("first-contentful-paint")[0];
    if (!fcp) return;
    po.disconnect();
    cb(fcp.startTime);
  });
  po.observe({ type: "paint", buffered: true });
}

function readPerf(firstPaint: number | null): PerfSnapshot | null {
  if (typeof performance === "undefined") return null;
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (!nav || !nav.loadEventEnd) return null;
  const res = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
  const bytes = (nav.transferSize || 0) + res.reduce((s, r) => s + (r.transferSize || 0), 0);
  const encoded = (nav.encodedBodySize || 0) + res.reduce((s, r) => s + (r.encodedBodySize || 0), 0);
  return {
    visible: Math.max(1, Math.round(firstPaint ?? nav.loadEventEnd - nav.startTime)),
    ttfb: Math.max(0, Math.round(nav.responseStart - nav.startTime)),
    dom: Math.round(nav.domContentLoadedEventEnd - nav.startTime),
    kb: Math.round((bytes || encoded) / 1024),
    requests: res.length + 1,
    cached: bytes === 0,
  };
}

/* Показва милисекунди като секунди с един знак: 1234 → "1.2". */
export function toSeconds(ms: number): string {
  const s = ms / 1000;
  const one = s.toFixed(1);
  return one === "0.0" ? s.toFixed(2) : one;
}

export function onPerf(cb: (p: PerfSnapshot | null) => void) {
  const run = () => setTimeout(() => onFirstPaint((ms) => cb(readPerf(ms))), 0);
  if (document.readyState === "complete") run();
  else window.addEventListener("load", run, { once: true });
}
