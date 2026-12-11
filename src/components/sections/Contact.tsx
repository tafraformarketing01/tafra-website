import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { site } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { SectionHead } from "@/components/ui/Bits";
import { ContactForm } from "./ContactForm";
import { WhatsAppLink } from "./WhatsAppLink";

export function Contact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const c = dict.contact;
  const socials = Object.entries(site.social).filter(([, u]) => u);
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-28 md:py-40" aria-labelledby="contact-title">
      <div aria-hidden className="absolute -bottom-1/3 start-[-10%] h-[50vmax] w-[50vmax] rounded-full bg-red/15 blur-[140px]" />
      <div className="relative mx-auto grid max-w-[1440px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead index={c.index} label={c.label} title={<span id="contact-title">{c.title}</span>} />
          <p data-reveal className="mt-6 max-w-md text-lg text-white/65">{c.lead}</p>

          <div className="mt-12 space-y-4">
            <WhatsAppLink label={c.whatsapp} sub={site.contact.phoneDisplay} />
            <a href={`mailto:${site.contact.email}`} className="group flex items-center justify-between rounded-2xl border border-line p-5 transition-colors hover:border-white/40">
              <span>
                <span className="block font-semibold">{c.email}</span>
                <span className="block text-sm text-white/50" dir="ltr">{site.contact.email}</span>
              </span>
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-white/70" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
            </a>
          </div>

          {socials.length > 0 && (
            <div className="mt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{c.follow}</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {socials.map(([k, u]) => (
                  <li key={k}>
                    <a href={u} target="_blank" rel="noopener noreferrer" aria-label={k} className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-white/70 transition-all hover:-translate-y-1 hover:border-red hover:bg-red hover:text-white">
                      <SocialIcon name={k} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="lg:col-span-7">
          <ContactForm locale={locale} dict={dict} />
        </div>
      </div>
    </section>
  );
}
