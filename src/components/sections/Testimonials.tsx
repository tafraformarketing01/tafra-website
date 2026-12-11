"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { testimonials } from "@/content/work";
import { Arrow, SampleBadge } from "@/components/ui/Bits";

export function Testimonials({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => go(1), 7000);
    return () => clearInterval(id);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  const t = testimonials[i];
  return (
    <div
      className="relative rounded-3xl border border-line bg-ink p-8 md:p-14"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}
      role="region" aria-roledescription="carousel" aria-label={dict.clients.label}
    >
      <span aria-hidden className="font-display absolute -top-10 start-8 text-[10rem] leading-none text-red">&ldquo;</span>
      <div className="relative min-h-[220px]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure
            key={t.id}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <SampleBadge show={t.placeholder} dict={dict} />
            <blockquote className="mt-6 text-[clamp(1.25rem,2.4vw,2rem)] font-medium leading-snug">{t.quote[locale]}</blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-black font-display font-bold text-red">{t.name[locale].charAt(0)}</span>
              <span>
                <span className="block font-semibold">{t.name[locale]}</span>
                <span className="block text-sm text-white/50">{t.role[locale]}</span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-10 flex items-center justify-between">
        <div className="flex gap-2">
          {testimonials.map((x, k) => (
            <button key={x.id} type="button" onClick={() => setI(k)} aria-label={`${k + 1} / ${n}`} aria-current={k === i} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-red" : "w-4 bg-white/20 hover:bg-white/40"}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label={dict.clients.prev} className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-red hover:bg-red"><Arrow className="h-4 w-4 rotate-180" /></button>
          <button type="button" onClick={() => go(1)} aria-label={dict.clients.next} className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-red hover:bg-red"><Arrow /></button>
        </div>
      </div>
    </div>
  );
}
