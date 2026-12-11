import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Marquee } from "@/components/ui/Bits";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const base = `/${locale}`;
  const nav = [
    { href: base, label: dict.nav.home },
    { href: `${base}#about`, label: dict.nav.about },
    { href: `${base}#services`, label: dict.nav.services },
    { href: `${base}/work`, label: dict.nav.work },
    { href: `${base}/insights`, label: dict.nav.insights },
    { href: `${base}#contact`, label: dict.nav.contact },
  ];
  const socials = Object.entries(site.social).filter(([, u]) => u);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-black pt-20">
      <Link href={`${base}#contact`} className="group block" aria-label={dict.nav.talk}>
        <Marquee
          items={[dict.contact.title, dict.nav.talk]}
          speed={28}
          className="font-display py-6 text-[clamp(2.5rem,7vw,6.5rem)] font-extrabold text-white/90 transition-colors group-hover:text-red"
        />
      </Link>

      <div className="mx-auto mt-16 grid max-w-[1440px] gap-12 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo className="h-9 w-auto" />
          <p className="mt-5 max-w-xs text-white/55">{dict.footer.tagline}</p>
          <p className="mt-2 text-sm text-white/40">{site.contact.city[locale]}</p>
        </div>
        <nav aria-label={dict.footer.nav} className="lg:col-span-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{dict.footer.nav}</p>
          <ul className="mt-5 space-y-3">
            {nav.map((l) => <li key={l.href}><Link href={l.href} className="text-white/70 transition-colors hover:text-white">{l.label}</Link></li>)}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{dict.nav.services}</p>
          <ul className="mt-5 space-y-3">
            {services.slice(0, 6).map((s) => <li key={s.id}><Link href={`${base}#services`} className="text-white/70 transition-colors hover:text-white">{s.title[locale]}</Link></li>)}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{dict.footer.contact}</p>
          <ul className="mt-5 space-y-3 text-white/70">
            <li><a href={`mailto:${site.contact.email}`} className="hover:text-white" dir="ltr">{site.contact.email}</a></li>
            <li><a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-white" dir="ltr">{site.contact.phoneDisplay}</a></li>
          </ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-3" aria-label={dict.footer.social}>
              {socials.map(([k, u]) => (
                <li key={k}><a href={u} target="_blank" rel="noopener noreferrer" aria-label={k} className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-white/60 transition-colors hover:border-red hover:text-white"><SocialIcon name={k} className="h-4 w-4" /></a></li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="relative mx-auto mt-20 max-w-[1440px] px-5 md:px-10">
        <p aria-hidden className="font-display text-outline select-none text-center text-[clamp(5rem,24vw,22rem)] font-black leading-[0.8]">TAFRA</p>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 border-t border-line px-5 py-8 pe-24 text-sm text-white/40 md:flex-row md:items-center md:justify-between md:px-10 md:pe-28">
        <p>© {year} {site.legalName}. {dict.footer.rights}</p>
        <a href="#main" className="hover:text-white">{dict.footer.top} ↑</a>
      </div>
    </footer>
  );
}
