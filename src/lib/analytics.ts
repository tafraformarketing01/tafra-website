"use client";
type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

/** Fire a conversion/interaction event to every configured tag (GTM dataLayer, GA4, Meta Pixel). */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as W;
  w.dataLayer?.push({ event, ...params });
  w.gtag?.("event", event, params);
  if (event === "generate_lead") w.fbq?.("track", "Lead", params);
  if (event === "contact_whatsapp") w.fbq?.("track", "Contact", params);
}
