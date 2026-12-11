"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { services } from "@/content/services";
import { budgetCodes, leadSchema, marketCodes, type LeadField } from "@/lib/validation";
import { track } from "@/lib/analytics";
import { site } from "@/content/site";
import { Arrow } from "@/components/ui/Bits";

type Status = "idle" | "sending" | "success" | "error";
const fieldKeys: LeadField[] = ["name", "email", "phone", "service", "budget", "market", "message"];

export function ContactForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.contact.form;
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<LeadField, string>>>({});
  const [service, setService] = useState("");
  const startedAt = useRef(Date.now());

  // Pre-select service from ?service= or from a "Discuss this service" click
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("service");
    if (q && services.some((s) => s.id === q)) setService(q);
    const on = (e: Event) => setService((e as CustomEvent<string>).detail);
    addEventListener("tafra:service", on);
    return () => removeEventListener("tafra:service", on);
  }, []);

  const collect = () => {
    const fd = new FormData(formRef.current!);
    const params = new URLSearchParams(location.search);
    const utm: Record<string, string> = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"].forEach((k) => {
      const v = params.get(k);
      if (v) utm[k] = v.slice(0, 200);
    });
    return {
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      service: String(fd.get("service") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      market: String(fd.get("market") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
      locale,
      startedAt: startedAt.current,
      utm: Object.keys(utm).length ? utm : undefined,
      page: location.pathname,
    };
  };

  const mapErrors = (fields: Record<string, string>) => {
    const out: Partial<Record<LeadField, string>> = {};
    for (const k of fieldKeys) if (fields[k]) out[k] = dict.contact.errors[k];
    return out;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = collect();
    const parsed = leadSchema.safeParse(data);
    if (!parsed.success) {
      const fields: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { fields[String(i.path[0])] ??= i.message; });
      const errs = mapErrors(fields);
      setErrors(errs);
      const first = fieldKeys.find((k) => errs[k]);
      if (first) (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    // Static hosting (GitHub Pages) has no API: use an external form endpoint if configured, else WhatsApp.
    const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || (process.env.NEXT_PUBLIC_STATIC ? "" : "/api/contact");
    if (!endpoint) {
      const svc = services.find((s) => s.id === data.service)?.title[locale] ?? data.service;
      const lines = [
        locale === "ar" ? "طلب مشروع جديد من موقع طفرة" : "New project inquiry — TAFRA website",
        `${f.name}: ${data.name}`, data.company && `${f.company}: ${data.company}`, `${f.email}: ${data.email}`, `${f.phone}: ${data.phone}`,
        `${f.service}: ${svc}`, `${f.budget}: ${dict.contact.budgets[budgetCodes.indexOf(data.budget as (typeof budgetCodes)[number])]}`,
        `${f.market}: ${dict.contact.markets[marketCodes.indexOf(data.market as (typeof marketCodes)[number])]}`, `${f.message}: ${data.message}`,
      ].filter(Boolean).join("\n");
      window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
      track("generate_lead", { service: data.service, budget: data.budget, market: data.market, channel: "whatsapp" });
      setStatus("success");
      formRef.current?.reset();
      setService("");
      return;
    }
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "content-type": "application/json", accept: "application/json" }, body: JSON.stringify(data) });
      if (res.status === 422) {
        const body = await res.json();
        setErrors(mapErrors(body?.error?.fields ?? {}));
        setStatus("idle");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", { service: data.service, budget: data.budget, market: data.market });
      setStatus("success");
      formRef.current?.reset();
      setService("");
    } catch {
      setStatus("error");
    }
  };

  const err = (k: LeadField) =>
    errors[k] ? <p id={`${k}-error`} className="mt-2 text-sm text-red" role="alert">{errors[k]}</p> : null;
  const aria = (k: LeadField) => ({ "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });
  const label = "block font-mono text-[11px] uppercase tracking-[0.18em] text-white/45";

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex min-h-[520px] flex-col items-start justify-center rounded-3xl border border-line bg-ink p-10" role="status">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12l5 5L20 7" /></svg>
            </span>
            <h3 className="font-display mt-8 text-3xl font-bold">{f.successTitle}</h3>
            <p className="mt-3 max-w-md text-white/65">{f.successBody}</p>
            <button type="button" onClick={() => { setStatus("idle"); startedAt.current = Date.now(); }} className="mt-8 text-sm font-semibold text-red underline-offset-4 hover:underline">{f.again}</button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={formRef} onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-3xl border border-line bg-ink p-6 md:p-10" aria-describedby="form-consent">
            <div className="grid gap-x-8 gap-y-7 md:grid-cols-2">
              <div>
                <label htmlFor="name" className={label}>{f.name} *</label>
                <input id="name" name="name" autoComplete="name" required className="field" {...aria("name")} />
                {err("name")}
              </div>
              <div>
                <label htmlFor="company" className={label}>{f.company}</label>
                <input id="company" name="company" autoComplete="organization" className="field" />
              </div>
              <div>
                <label htmlFor="email" className={label}>{f.email} *</label>
                <input id="email" name="email" type="email" autoComplete="email" required dir="ltr" className="field text-start" {...aria("email")} />
                {err("email")}
              </div>
              <div>
                <label htmlFor="phone" className={label}>{f.phone} *</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" required dir="ltr" placeholder="+20 1xx xxx xxxx" className="field text-start" {...aria("phone")} />
                {err("phone")}
              </div>
              <div>
                <label htmlFor="service" className={label}>{f.service} *</label>
                <select id="service" name="service" required value={service} onChange={(e) => setService(e.target.value)} className="field" {...aria("service")}>
                  <option value="" disabled>{f.choose}</option>
                  {services.map((s) => <option key={s.id} value={s.id}>{s.title[locale]}</option>)}
                  <option value="other">{locale === "ar" ? "أخرى / أكثر من خدمة" : "Other / multiple"}</option>
                </select>
                {err("service")}
              </div>
              <div>
                <label htmlFor="budget" className={label}>{f.budget} *</label>
                <select id="budget" name="budget" required defaultValue="" className="field" {...aria("budget")}>
                  <option value="" disabled>{f.choose}</option>
                  {budgetCodes.map((c, i) => <option key={c} value={c}>{dict.contact.budgets[i]}</option>)}
                </select>
                {err("budget")}
              </div>
              <div className="md:col-span-2">
                <label htmlFor="market" className={label}>{f.market} *</label>
                <select id="market" name="market" required defaultValue="" className="field" {...aria("market")}>
                  <option value="" disabled>{f.choose}</option>
                  {marketCodes.map((c, i) => <option key={c} value={c}>{dict.contact.markets[i]}</option>)}
                </select>
                {err("market")}
              </div>
              <div className="md:col-span-2">
                <label htmlFor="message" className={label}>{f.message} *</label>
                <textarea id="message" name="message" rows={4} required className="field resize-y" {...aria("message")} />
                {err("message")}
              </div>
              {/* honeypot */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
            </div>

            {status === "error" && (
              <p className="mt-6 rounded-xl border border-red/50 bg-red/10 p-4 text-sm" role="alert">
                {f.error}{" "}
                <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="font-semibold underline">WhatsApp</a>
              </p>
            )}

            <div className="mt-10 flex flex-col-reverse items-start gap-5 md:flex-row md:items-center md:justify-between">
              <p id="form-consent" className="max-w-xs text-xs text-white/40">{f.consent}</p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex items-center gap-3 rounded-full bg-red py-4 pe-4 ps-8 font-semibold transition-colors hover:bg-white hover:text-black disabled:cursor-wait disabled:opacity-70"
              >
                {status === "sending" ? f.sending : f.submit}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/20">
                  {status === "sending" ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> : <Arrow />}
                </span>
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
