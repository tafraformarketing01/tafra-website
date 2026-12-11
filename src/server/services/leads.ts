import { createHmac } from "node:crypto";
import type { LeadInput } from "@/lib/validation";
import { services } from "@/content/services";

export type Lead = Omit<LeadInput, "website" | "startedAt"> & { receivedAt: string; ip?: string; userAgent?: string };

export class LeadDeliveryError extends Error {}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function toWebhook(lead: Lead, url: string, secret?: string) {
  const body = JSON.stringify({ type: "lead.created", source: "tafra-website", lead });
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (secret) headers["x-tafra-signature"] = createHmac("sha256", secret).update(body).digest("hex");
  const res = await fetch(url, { method: "POST", headers, body, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new LeadDeliveryError(`Webhook responded ${res.status}`);
}

async function toEmail(lead: Lead, apiKey: string, to: string, from: string) {
  const serviceName = services.find((s) => s.id === lead.service)?.title.en ?? lead.service;
  const rows = Object.entries({ ...lead, service: serviceName, utm: lead.utm ? JSON.stringify(lead.utm) : "" })
    .map(([k, v]) => `<tr><td style="padding:4px 12px;color:#888">${k}</td><td style="padding:4px 12px">${escapeHtml(String(v ?? ""))}</td></tr>`)
    .join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      from, to: to.split(",").map((s) => s.trim()), reply_to: lead.email,
      subject: `New lead: ${lead.name}${lead.company ? ` — ${lead.company}` : ""} (${serviceName})`,
      html: `<h2>New website inquiry</h2><table>${rows}</table>`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new LeadDeliveryError(`Resend responded ${res.status}`);
}

/**
 * Delivers a lead to every configured channel. Succeeds if at least one channel accepts it.
 * Hook your CRM (HubSpot, Zoho, Odoo, Supabase, TAFRA OS …) through LEAD_WEBHOOK_URL.
 */
export async function deliverLead(lead: Lead) {
  const { LEAD_WEBHOOK_URL, LEAD_WEBHOOK_SECRET, RESEND_API_KEY, LEAD_EMAIL_TO, LEAD_EMAIL_FROM } = process.env;
  const jobs: Promise<void>[] = [];
  if (LEAD_WEBHOOK_URL) jobs.push(toWebhook(lead, LEAD_WEBHOOK_URL, LEAD_WEBHOOK_SECRET));
  if (RESEND_API_KEY && LEAD_EMAIL_TO) jobs.push(toEmail(lead, RESEND_API_KEY, LEAD_EMAIL_TO, LEAD_EMAIL_FROM || "TAFRA Website <onboarding@resend.dev>"));

  if (jobs.length === 0) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[lead] no delivery channel configured (dev) — lead:", lead);
      return { delivered: 0 };
    }
    throw new LeadDeliveryError("No lead delivery channel configured");
  }
  const results = await Promise.allSettled(jobs);
  const ok = results.filter((r) => r.status === "fulfilled").length;
  results.forEach((r) => r.status === "rejected" && console.error("[lead] channel failed:", r.reason));
  if (ok === 0) throw new LeadDeliveryError("All lead channels failed");
  return { delivered: ok };
}
