import type { Locale } from "@/lib/i18n";

export type LeadPayload = {
  source: "estimator" | "quick";
  name: string;
  contact: string;
  locale?: Locale;
  type?: string;
  size?: string;
  feats?: string[];
  when?: string;
  budget?: string;
  tier?: string;
  site?: string;
  note?: string;
  company?: string; // honeypot: истински хора не го виждат
};

export type LeadMessages = {
  networkError: string;
  genericError: string;
};

export type LeadResult = { ok: boolean; delivered?: boolean; error?: string };

const defaultMsgs: LeadMessages = {
  networkError: "Няма връзка. Провери интернета и опитай пак.",
  genericError: "Нещо се обърка. Опитай пак.",
};

export async function sendLead(p: LeadPayload, msgs: LeadMessages = defaultMsgs): Promise<LeadResult> {
  try {
    const r = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(p),
    });
    const j = (await r.json().catch(() => ({}))) as LeadResult;
    if (!r.ok) return { ok: false, error: j.error || msgs.genericError };
    return j;
  } catch {
    return { ok: false, error: msgs.networkError };
  }
}