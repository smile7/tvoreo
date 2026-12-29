"use client";
import { useEffect, useState } from "react";
import { onPerf, toSeconds, type PerfSnapshot } from "@/lib/perf";

/* Показва една реална стойност от измерването на тази страница. */
export function PerfValue({
  field,
  fallback = "…",
  seconds = false,
}: {
  field: keyof PerfSnapshot;
  fallback?: string;
  seconds?: boolean;
}) {
  const [v, setV] = useState<string>(fallback);
  useEffect(
    () =>
      onPerf((p) => {
        if (!p) return;
        const n = p[field];
        setV(seconds && typeof n === "number" ? toSeconds(n) : String(n));
      }),
    [field, seconds],
  );
  return <span className="perf-v">{v}</span>;
}
