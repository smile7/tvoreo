"use client";

import { createContext, useContext } from "react";
import type { Dictionary } from "@/lib/i18n";

const LocaleContext = createContext<Dictionary | null>(null);

export function LocaleProvider({ dict, children }: { dict: Dictionary; children: React.ReactNode }) {
  return <LocaleContext.Provider value={dict}>{children}</LocaleContext.Provider>;
}

export function useDictionary(): Dictionary {
  const dict = useContext(LocaleContext);
  if (!dict) throw new Error("useDictionary must be used within LocaleProvider");
  return dict;
}