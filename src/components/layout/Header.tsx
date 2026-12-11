"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Logo } from "@/components/ui/Logo";
import { Magnetic } from "@/components/fx/Magnetic";
import { site } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  const base = `/${locale}`;
  const links = [
    { href: `${base}`, label: dict.nav.home },
    { href: `${base}#about`, label: dict.nav.about },
    { href: `${base}#services`, label: dict.nav.services },
    { href: `${base}/work`, label: dict.nav.work },
    { href: `${base}/insights`, label: dict.nav.insights },
    { href: `${base}#contact`, label: dict.nav.contact },
  ];
  const other: Locale = locale === "ar" ? "en" : "ar";
  const switchHref = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${other}`) || `/${other}`;

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 30);
      setHidden((h) => (y < 80 ? false : y > 400 && y > last + 4 ? true : y < last - 4 ? false : h));
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
  }, [open]);

  const setLangCookie = () => { document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`; };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:rounded focus:bg-red focus:px-4 focus:py-2">
        {dict.nav.skip}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)]
        ${hidden && !open ? "-translate-y-full" : "translate-y-0"}
        ${scrolled && !open ? "border-b border-line bg-black/70 backdrop-blur-xl" : "border-b border-transparent"}`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
          <Link href={base} aria-label="TAFRA — home" className="relative z-10 text-white">
            <Logo className="h-7 w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group relative block px-3.5 py-2 text-sm text-white/75 transition-colors hover:text-white">
                    {l.label}
                    <span className="absolute inset-x-3.5 bottom-1 h-px origin-[var(--o)] scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100 [--o:left] rtl:[--o:right]" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-3">
            <Link
              href={switchHref}
              onClick={setLangCookie}
              hrefLang={other}
              lang={other}
              className="rounded-full border border-line px-3.5 py-2 font-mono text-xs tracking-wider text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              {other === "ar" ? "ع" : "EN"}
              <span className="sr-only"> — {dict.nav.switchTo}</span>
            </Link>
            <span className="hidden sm:block"><Magnetic>
              <Link href={`${base}#contact`} className="inline-flex items-center gap-2 rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black">
                <span className="relative flex h-2 w-2"><span className="ping-soft absolute inset-0 rounded-full bg-white" /><span className="relative h-2 w-2 rounded-full bg-white" /></span>
                {dict.nav.talk}
              </Link>
            </Magnetic></span>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? dict.nav.close : dict.nav.menu}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
            >
              <span className={`absolute h-px w-5 bg-white transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-5 bg-white transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-black bg-grid px-6 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {links.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={l.href} onClick={() => setOpen(false)} className="font-display flex items-baseline gap-4 py-2 text-4xl font-bold">
                      <span className="font-mono text-xs text-red">0{i + 1}</span>
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-5">
              <Link href={`${base}#contact`} onClick={() => setOpen(false)} className="block rounded-full bg-red py-4 text-center font-semibold">{dict.nav.talk}</Link>
              <div className="flex items-center justify-between text-white/60">
                <a href={`mailto:${site.contact.email}`} className="text-sm">{site.contact.email}</a>
                <div className="flex gap-4">
                  {Object.entries(site.social).filter(([, u]) => u).slice(0, 4).map(([k, u]) => (
                    <a key={k} href={u} target="_blank" rel="noopener noreferrer" aria-label={k}><SocialIcon name={k} className="h-5 w-5" /></a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
