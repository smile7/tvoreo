"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { sendLead } from "@/lib/lead";
import { useDictionary } from "@/components/i18n/LocaleProvider";
import type { EstimatorOpt } from "@/lib/i18n/types";

const label = (list: EstimatorOpt[], v: string) => list.find((o) => o.v === v)?.l ?? "";

export function Estimator() {
  const dict = useDictionary();
  const e = dict.estimator;

  const [step, setStep] = useState(0);
  const [type, setType] = useState("");
  const [size, setSize] = useState("");
  const [feats, setFeats] = useState<string[]>([]);
  const [when, setWhen] = useState("");
  const [budget, setBudget] = useState("");
  const [tier, setTier] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [site, setSite] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [delivered, setDelivered] = useState(true);
  const [sendErr, setSendErr] = useState("");
  const [hp, setHp] = useState("");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const on = (ev: Event) => {
      const d = (ev as CustomEvent<{ type?: string; tier?: string }>).detail || {};
      if (status === "done") return;
      if (d.tier) {
        setTier(d.tier);
        setSize(d.tier === "start" ? "s" : d.tier === "business" ? "m" : "l");
        if (d.tier === "business") setType((t) => t || "site");
        if (d.tier === "product") setType((t) => t || "webapp");
        setStep(d.tier === "start" ? 0 : 2);
      } else if (d.type) {
        setType(d.type);
        setStep(1);
      }
    };
    window.addEventListener("tvoreo:estimate", on);
    return () => window.removeEventListener("tvoreo:estimate", on);
  }, [status]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    titleRef.current?.focus({ preventScroll: true });
  }, [step, status]);

  const next = () => setStep((s) => Math.min(5, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));
  const pick = (setter: (v: string) => void) => (v: string) => {
    setter(v);
    window.setTimeout(next, 260);
  };
  const toggleFeat = (v: string) =>
    setFeats((f) =>
      v === "unsure" ? (f.includes("unsure") ? [] : ["unsure"]) : f.includes(v) ? f.filter((x) => x !== v) : [...f.filter((x) => x !== "unsure"), v],
    );

  const canNext = [!!type, !!size, true, !!when, !!budget, true][step];

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    const err: Record<string, string> = {};
    if (name.trim().length < 2) err.name = e.errors.name;
    const c = contact.trim();
    const isMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c);
    const isPhone = (c.match(/\d/g) || []).length >= 7;
    if (!isMail && !isPhone) err.contact = e.errors.contact;
    if (!consent) err.consent = e.errors.consent;
    setErrors(err);
    if (Object.keys(err).length) return;
    setStatus("sending");
    setSendErr("");
    const r = await sendLead(
      { source: "estimator", type, size, feats, when, budget, tier, name, contact, site, note, company: hp, locale: dict.locale },
      dict.lead,
    );
    if (!r.ok) {
      setStatus("idle");
      setSendErr(r.error || e.sendError);
      return;
    }
    setDelivered(r.delivered !== false);
    setStatus("done");
  };

  const reset = () => {
    setStep(0);
    setType("");
    setSize("");
    setFeats([]);
    setWhen("");
    setBudget("");
    setTier("");
    setName("");
    setContact("");
    setSite("");
    setNote("");
    setConsent(false);
    setErrors({});
    setSendErr("");
    setStatus("idle");
  };

  const summary = [
    label(e.types, type),
    label(e.sizes, size),
    feats.length ? feats.map((f) => label(e.features, f)).join(", ") : step > 2 ? e.summaryNoExtras : "",
    label(e.whens, when),
    label(e.budgets, budget),
    name ? name : "",
  ];

  const Radio = ({
    list,
    value,
    onPick,
    name: n,
    cols = 2,
    big = false,
  }: {
    list: EstimatorOpt[];
    value: string;
    onPick: (v: string) => void;
    name: string;
    cols?: number;
    big?: boolean;
  }) => (
    <div className={`opts opts-${cols} ${big ? "opts-big" : ""}`}>
      {list.map((o) => (
        <label key={o.v} className="opt" data-on={value === o.v}>
          <input type="radio" name={n} value={o.v} checked={value === o.v} onChange={() => onPick(o.v)} />
          {o.i && (
            <svg className="opt-i" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path d={o.i} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            </svg>
          )}
          <span className="opt-l">{o.l}</span>
          {o.d && <span className="opt-d">{o.d}</span>}
          <span className="opt-check" aria-hidden="true" />
        </label>
      ))}
    </div>
  );

  return (
    <section className="est" id="ocenka" aria-labelledby="est-title">
      <div className="wrap est-grid">
        <div className="est-l">
          <p className="kicker kicker-d" data-reveal>
            {e.kicker}
          </p>
          <h2 id="est-title" className="h2" data-reveal>
            {e.title} <span className="accent-d">{e.titleAccent}</span>
          </h2>
          <p className="sec-lede" data-reveal>
            {e.lede}
          </p>
          <div className="est-sum" aria-live="polite" data-reveal>
            <p className="est-sum-h">{e.summaryTitle}</p>
            <ol>
              {e.shortLabels.map((s, i) => (
                <li key={s} data-done={!!summary[i] || status === "done"} data-cur={status !== "done" && step === i}>
                  <span className="es-k">{s}</span>
                  <span className="es-v">{summary[i] || e.summaryNone}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="est-card" data-reveal>
          {status === "done" ? (
            <div className="est-done" role="status">
              <svg className="done-mark" viewBox="-124 -124 248 248" aria-hidden="true">
                <path className="dm-l" d="M-36.12 -49.88 L-86 0 L-36.12 49.88" />
                <path className="dm-r" d="M36.12 -49.88 L86 0 L36.12 49.88" />
                <path className="dm-c" d="M-30 2 L-8 24 L34 -22" pathLength="1" />
              </svg>
              <h3 ref={titleRef} tabIndex={-1}>
                {e.doneTitle}
              </h3>
              <p>{e.doneText}</p>
              <div className="cta-row">
                <a className="btn btn-primary" href="#kontakt" data-magnetic>
                  {e.doneCta}
                </a>
                <button className="btn btn-ghost-d" onClick={reset}>
                  {e.doneReset}
                </button>
              </div>
              {!delivered && <p className="proto-note">{e.demoNote}</p>}
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="est-top">
                <p className="est-count">
                  {e.stepOf} <b>{step + 1}</b> / 6
                </p>
                <div className="est-bar" aria-hidden="true">
                  {e.shortLabels.map((s, i) => (
                    <span key={s} data-on={i <= step} />
                  ))}
                </div>
              </div>

              <fieldset className="est-step" key={step}>
                <legend className="sr-only">{e.stepTitles[step]}</legend>
                <h3 className="est-q" ref={titleRef} tabIndex={-1}>
                  {e.stepTitles[step]}
                </h3>

                {step === 0 && Radio({ list: e.types, value: type, onPick: pick(setType), name: "type", big: true })}
                {step === 1 && Radio({ list: e.sizes, value: size, onPick: pick(setSize), name: "size", cols: 1 })}
                {step === 2 && (
                  <div className="chips">
                    {e.features.map((f) => (
                      <label key={f.v} className="chip" data-on={feats.includes(f.v)}>
                        <input type="checkbox" checked={feats.includes(f.v)} onChange={() => toggleFeat(f.v)} />
                        <span className="chip-box" aria-hidden="true" />
                        {f.l}
                      </label>
                    ))}
                  </div>
                )}
                {step === 3 && Radio({ list: e.whens, value: when, onPick: pick(setWhen), name: "when" })}
                {step === 4 && (
                  <>
                    {Radio({ list: e.budgets, value: budget, onPick: pick(setBudget), name: "budget" })}
                    <p className="est-hint">{e.budgetHint}</p>
                  </>
                )}
                {step === 5 && (
                  <div className="fields">
                    <div className="field">
                      <label htmlFor="f-name">{e.fields.name}</label>
                      <input
                        id="f-name"
                        autoComplete="name"
                        value={name}
                        onChange={(ev) => setName(ev.target.value)}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "e-name" : undefined}
                      />
                      {errors.name && (
                        <p className="err" id="e-name">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="field">
                      <label htmlFor="f-contact">{e.fields.contact}</label>
                      <input
                        id="f-contact"
                        autoComplete="email"
                        value={contact}
                        onChange={(ev) => setContact(ev.target.value)}
                        aria-invalid={!!errors.contact}
                        aria-describedby={errors.contact ? "e-contact" : undefined}
                      />
                      {errors.contact && (
                        <p className="err" id="e-contact">
                          {errors.contact}
                        </p>
                      )}
                    </div>
                    <div className="field field-w">
                      <label htmlFor="f-site">
                        {e.fields.site} <span className="opt-mark">{e.fields.siteOptional}</span>
                      </label>
                      <input id="f-site" type="url" inputMode="url" placeholder="https://" value={site} onChange={(ev) => setSite(ev.target.value)} />
                    </div>
                    <div className="field field-w">
                      <label htmlFor="f-note">
                        {e.fields.note} <span className="opt-mark">{e.fields.noteOptional}</span>
                      </label>
                      <textarea id="f-note" rows={3} value={note} onChange={(ev) => setNote(ev.target.value)} />
                    </div>
                    <label className="consent field-w" data-on={consent}>
                      <input type="checkbox" checked={consent} onChange={(ev) => setConsent(ev.target.checked)} aria-invalid={!!errors.consent} />
                      <span className="chip-box" aria-hidden="true" />
                      <span>{e.fields.consent}</span>
                    </label>
                    {errors.consent && <p className="err field-w">{errors.consent}</p>}
                    <div className="hp" aria-hidden="true">
                      <label htmlFor="f-company">{e.fields.companyHp}</label>
                      <input id="f-company" tabIndex={-1} autoComplete="off" value={hp} onChange={(ev) => setHp(ev.target.value)} />
                    </div>
                    {sendErr && (
                      <p className="err field-w" role="alert">
                        {sendErr}
                      </p>
                    )}
                  </div>
                )}
              </fieldset>

              <div className="est-nav">
                <button type="button" className="btn-text" onClick={back} disabled={step === 0}>
                  {e.navBack}
                </button>
                {step < 5 ? (
                  <button type="button" className="btn btn-primary" onClick={next} disabled={!canNext}>
                    {step === 2 && feats.length === 0 ? e.navSkip : e.navNext} →
                  </button>
                ) : (
                  <button type="submit" className="btn btn-primary" disabled={status === "sending"} data-magnetic>
                    {status === "sending" ? <span className="spin" aria-label={e.navSending} /> : e.navSubmit}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}