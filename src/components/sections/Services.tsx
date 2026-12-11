"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { services } from "@/content/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Arrow, SectionHead } from "@/components/ui/Bits";

/** Pre-selects a service in the contact form and scrolls to it. */
export function selectService(id: string) {
  window.dispatchEvent(new CustomEvent("tafra:service", { detail: id }));
}

export function Services({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [active, setActive] = useState(0);
  const s = services[active];
  const ease = [0.16, 1, 0.3, 1] as const;

  const Cta = ({ id }: { id: string }) => (
    <a
      href="#contact"
      onClick={() => selectService(id)}
      className="group/cta mt-8 inline-flex items-center gap-3 rounded-full border border-red px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red"
    >
      {dict.services.cta}
      <span className="transition-transform duration-500 group-hover/cta:translate-x-1 rtl:group-hover/cta:-translate-x-1"><Arrow /></span>
    </a>
  );

  return (
    <section id="services" className="relative border-t border-line py-28 md:py-40" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHead index={dict.services.index} label={dict.services.label} title={<span id="services-title">{dict.services.title}</span>} />

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          {/* Index list */}
          <ol className="lg:col-span-7" role="list">
            {services.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.id} className="border-b border-line first:border-t">
                  <button
                    type="button"
                    onMouseEnter={() => matchMedia("(min-width: 1024px)").matches && setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(on && !matchMedia("(min-width: 1024px)").matches ? -1 : i)}
                    aria-expanded={on}
                    aria-controls={`svc-${item.id}`}
                    className="group relative flex w-full items-center gap-5 overflow-hidden py-6 text-start md:gap-8 md:py-7"
                  >
                    <span className={`absolute inset-0 origin-bottom bg-gradient-to-r from-red/15 to-transparent transition-transform duration-500 rtl:bg-gradient-to-l ${on ? "scale-y-100" : "scale-y-0"}`} />
                    <span className={`relative font-mono text-xs transition-colors ${on ? "text-red" : "text-white/35"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={`font-display relative flex-1 text-[clamp(1.2rem,2.4vw,2.1rem)] font-semibold leading-tight transition-all duration-500 ${on ? "translate-x-2 text-white rtl:-translate-x-2" : "text-white/55"}`}>
                      {item.title[locale]}
                    </span>
                    {item.tags && (
                      <span className="relative hidden gap-1.5 xl:flex" dir="ltr">
                        {item.tags.map((t) => (
                          <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-white/50">{t}</span>
                        ))}
                      </span>
                    )}
                    <span className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${on ? "rotate-0 border-red bg-red" : "-rotate-45 border-line rtl:rotate-45"}`}>
                      <Arrow className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  {/* Mobile accordion body */}
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        id={`svc-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="group pb-8 ps-10">
                          <ServiceIcon kind={item.icon} className="h-12 w-12 text-white" />
                          <p className="mt-4 leading-relaxed text-white/70">{item.summary[locale]}</p>
                          <ul className="mt-4 space-y-1.5 text-sm text-white/60">
                            {item.deliverables.map((d) => <li key={d.en} className="flex gap-2"><span className="text-red">+</span>{d[locale]}</li>)}
                          </ul>
                          <Cta id={item.id} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          {/* Desktop detail panel */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-line bg-ink">
              <div aria-hidden className="absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
              <AnimatePresence mode="wait">
                {s && (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.45, ease }}
                    className="group relative p-10"
                    id={`svc-${s.id}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-line bg-black text-white">
                        <ServiceIcon kind={s.icon} className="h-14 w-14" />
                      </div>
                      <span className="font-display text-outline text-7xl font-black leading-none">{String(active + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="font-display mt-10 text-3xl font-bold">{s.title[locale]}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-white/70">{s.summary[locale]}</p>
                    <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{dict.services.deliverables}</p>
                    <ul className="mt-3 divide-y divide-line border-y border-line">
                      {s.deliverables.map((d) => (
                        <li key={d.en} className="flex items-center gap-3 py-3 text-white/80"><span className="h-1.5 w-1.5 rotate-45 bg-red" />{d[locale]}</li>
                      ))}
                    </ul>
                    <Cta id={s.id} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
