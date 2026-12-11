"use client";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { processSteps } from "@/content/positioning";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { SectionHead } from "@/components/ui/Bits";

/** Scroll-driven journey: the red line draws as you scroll and each stage lights up. */
export function Process({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const wrap = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.fromTo(line.current, { scaleY: 0 }, {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top 60%", end: "bottom 60%", scrub: true },
        });
      } else if (line.current) line.current.style.transform = "scaleY(1)";
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 60%", end: "bottom 60%", onToggle: (st) => st.isActive && setActive(i) });
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="relative border-t border-line py-28 md:py-40" aria-labelledby="process-title">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHead index={dict.process.index} label={dict.process.label} title={<span id="process-title">{dict.process.title}</span>} />
            {/* compact progress map */}
            <div className="mt-12 hidden items-center gap-2 lg:flex" aria-hidden>
              {processSteps.map((s, i) => (
                <span key={s.id} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-red" : "bg-white/10"}`} />
              ))}
            </div>
            <p className="font-display mt-6 hidden text-7xl font-black lg:block" aria-hidden>
              <span className="text-red">{String(active + 1).padStart(2, "0")}</span>
              <span className="text-white/20"> / 06</span>
            </p>
          </div>
        </div>

        <ol ref={wrap} className="relative lg:col-span-7">
          <span aria-hidden className="absolute bottom-0 start-[19px] top-0 w-px bg-white/10" />
          <span ref={line} aria-hidden className="absolute bottom-0 start-[19px] top-0 w-px origin-top bg-red" />
          {processSteps.map((s, i) => {
            const on = i <= active;
            return (
              <li key={s.id} data-step className="relative grid grid-cols-[40px_1fr] gap-6 pb-16 last:pb-0 md:gap-10">
                <span className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs transition-all duration-500 ${on ? "border-red bg-red text-white shadow-[0_0_30px_rgba(227,6,19,.6)]" : "border-line bg-black text-white/50"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className={`transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-50"}`}>
                  <h3 className="font-display text-2xl font-bold md:text-4xl">{s.title[locale]}</h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/65">{s.body[locale]}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-white/35">{dict.process.outputs}:</span>
                    {s.outputs.map((o) => <span key={o.en} className="rounded-full border border-line px-3 py-1 text-xs text-white/70">{o[locale]}</span>)}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
