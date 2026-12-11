"use client";
import { useEffect, useRef } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { whyTafra } from "@/content/positioning";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { SectionHead } from "@/components/ui/Bits";

/** Pinned horizontal storytelling on desktop; stacked statements on mobile / reduced motion. */
export function Why({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const rtl = locale === "ar";

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => (rtl ? distance() : -distance()),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (st) => { if (bar.current) bar.current.style.transform = `scaleX(${st.progress})`; },
        },
      });
      // panels' inner content slides in as they enter (LTR only: containerAnimation maths assume left-to-right)
      if (rtl) return;
      gsap.utils.toArray<HTMLElement>("[data-why-panel]").forEach((panel) => {
        gsap.from(panel.querySelectorAll("[data-why-in]"), {
          y: 60, opacity: 0, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: panel, containerAnimation: tween, start: rtl ? "right 85%" : "left 85%", end: rtl ? "right 45%" : "left 45%", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, [rtl]);

  return (
    <section ref={section} id="why" className="relative overflow-hidden border-t border-line bg-ink lg:h-screen" aria-labelledby="why-title">
      <div className="flex h-full flex-col py-28 lg:py-0">
        <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:pt-28">
          <SectionHead index={dict.why.index} label={dict.why.label} title={<span id="why-title">{dict.why.title}</span>} />
        </div>

        <div className="relative mt-14 flex-1 lg:mt-0 lg:flex lg:items-center">
          <div ref={track} className="flex flex-col gap-6 px-5 will-change-transform md:px-10 lg:flex-row lg:gap-0 lg:ps-[8vw] lg:pe-[20vw]">
            {whyTafra.map((s, i) => (
              <article
                key={s.id}
                data-why-panel
                className="relative flex shrink-0 flex-col justify-center border-line py-8 lg:w-[62vw] lg:border-s lg:px-[4vw] xl:w-[52vw]"
              >
                <span aria-hidden className="font-display text-outline pointer-events-none absolute -top-6 end-0 text-[8rem] font-black leading-none opacity-40 lg:top-auto lg:text-[16rem]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p data-why-in className="relative flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-red">
                  <span className="h-px w-8 bg-red" />{s.kicker[locale]}
                </p>
                <h3 data-why-in className="font-display display-tight relative mt-6 text-[clamp(2.2rem,5.4vw,5.6rem)] font-extrabold">
                  {s.title[locale]}
                </h3>
                <p data-why-in className="relative mt-6 max-w-xl text-lg leading-relaxed text-white/65">{s.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto hidden w-full max-w-[1440px] px-10 pb-12 lg:block">
          <div className="h-px w-full bg-line">
            <span ref={bar} className="block h-px origin-[var(--o)] scale-x-0 bg-red [--o:left] rtl:[--o:right]" />
          </div>
        </div>
      </div>
    </section>
  );
}
