"use client";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function WhatsAppLink({ label, sub }: { label: string; sub: string }) {
  return (
    <a
      href={`https://wa.me/${site.contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("contact_whatsapp", { location: "contact" })}
      className="group flex items-center justify-between rounded-2xl border border-line bg-[#0f1a12] p-5 transition-colors hover:border-[#25D366]"
    >
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="block text-sm text-white/50" dir="ltr">{sub}</span>
      </span>
      <SocialIcon name="whatsapp" className="h-7 w-7 text-[#25D366]" />
    </a>
  );
}

/** Floating WhatsApp button shown on every page. */
export function WhatsAppFloat({ label }: { label: string }) {
  return (
    <a
      href={`https://wa.me/${site.contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={() => track("contact_whatsapp", { location: "float" })}
      className="fixed bottom-5 end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_rgba(37,211,102,.35)] transition-transform hover:scale-110"
    >
      <SocialIcon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
