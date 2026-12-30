import { NextResponse } from "next/server";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import type { EstimatorOpt } from "@/lib/i18n/types";

// Приема запитвания от оценителя и кратката форма.
// Доставка (нужна е настройка в Vercel → Environment Variables):
//   RESEND_API_KEY + LEAD_TO (+ LEAD_FROM)  → имейл до екипа през Resend
//   LEAD_WEBHOOK_URL                         → JSON към webhook (Slack, Make, Zapier, CRM)
// Без настройка: на production връщаме грешка, за да не се губят запитвания; другаде отговорът е delivered: false.

const DELIVERY_TIMEOUT_MS = 10_000;

type Body = Record<string, unknown>;
const s = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Вътрешен етикет само за екипа, не се показва на клиента.
function tag(b: Body) {
  const budget = s(b.budget);
  const when = s(b.when);
  if (["b3", "b4"].includes(budget) || (budget === "b2" && ["asap", "q"].includes(when))) return "hot";
  if (budget === "unknown" || when === "flex") return "early";
  return "warm";
}

type Lead = {
  source: string;
  tag: string;
  locale: Locale;
  name: string;
  contact: string;
  type: string;
  size: string;
  feats: string[];
  when: string;
  budget: string;
  site: string;
  note: string;
  at: string;
};

// Непознат код се показва както е дошъл, за да не се губи информация.
const label = (list: EstimatorOpt[], v: string) => list.find((o) => o.v === v)?.l ?? v;

// Текст за екипа: винаги на български, без празните полета.
function leadText(lead: Lead) {
  const e = getDictionary("bg").estimator;
  const rows: [string, string][] = [
    ["Име", lead.name],
    ["Контакт", lead.contact],
    ["Тип", label(e.types, lead.type)],
    ["Размер", label(e.sizes, lead.size)],
    ["Функции", lead.feats.map((f) => label(e.features, f)).join(", ")],
    ["Срок", label(e.whens, lead.when)],
    ["Бюджет", label(e.budgets, lead.budget)],
    ["Сайт", lead.site],
    ["Съобщение", lead.note],
    ["Форма", lead.source === "quick" ? "кратка форма" : "оценител"],
    ["Език", lead.locale],
    ["Етикет", lead.tag],
    ["Изпратено", new Date(lead.at).toLocaleString("bg-BG", { timeZone: "Europe/Sofia" })],
  ];
  return rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
}

export async function POST(req: Request) {
  let b: Body;
  try {
    b = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  // Honeypot: ботовете попълват скритото поле. Отговаряме „ок“, без да правим нищо.
  if (s(b.company)) return NextResponse.json({ ok: true, delivered: false });

  const rawLocale = s(b.locale, 2);
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "bg";
  const messages = getDictionary(locale).lead;

  // Името влиза в темата на имейла, затова е на един ред.
  const name = s(b.name, 120).replace(/\s+/g, " ");
  const contact = s(b.contact, 200);
  const isMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const isPhone = (contact.match(/\d/g) || []).length >= 7;
  if (name.length < 2 || (!isMail && !isPhone))
    return NextResponse.json({ ok: false, error: messages.invalidError }, { status: 422 });

  const lead: Lead = {
    source: s(b.source, 20) || "estimator",
    tag: tag(b),
    locale,
    name,
    contact,
    type: s(b.type, 40),
    size: s(b.size, 40),
    feats: Array.isArray(b.feats) ? b.feats.map((f) => s(f, 40)).slice(0, 20) : [],
    when: s(b.when, 40),
    budget: s(b.budget, 40),
    site: s(b.site, 300),
    note: s(b.note, 4000),
    at: new Date().toISOString(),
  };

  const text = leadText(lead);

  let delivered = false;
  try {
    if (process.env.RESEND_API_KEY && process.env.LEAD_TO) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEAD_FROM || "Tvoreo <noreply@tvoreo.com>",
          to: process.env.LEAD_TO.split(","),
          reply_to: isMail ? contact : undefined,
          subject: `[${lead.tag}] Ново запитване от ${name}`,
          text,
        }),
        signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
      });
      if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
      delivered = true;
    } else if (process.env.LEAD_WEBHOOK_URL) {
      const r = await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: `Ново запитване (${lead.tag})\n${text}`, lead }),
        signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
      });
      if (!r.ok) throw new Error(`Webhook ${r.status}`);
      delivered = true;
    } else if (process.env.VERCEL_ENV === "production") {
      throw new Error("Липсва настройка за доставка: RESEND_API_KEY + LEAD_TO или LEAD_WEBHOOK_URL");
    } else {
      console.info("[tvoreo] Запитване (без настроена доставка):\n" + text);
    }
  } catch (e) {
    console.error("[tvoreo] Грешка при доставка на запитване", e);
    return NextResponse.json({ ok: false, error: messages.deliveryError }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered });
}
