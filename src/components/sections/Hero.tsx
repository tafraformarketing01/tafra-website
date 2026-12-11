import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { HeroVisual } from "@/components/fx/HeroVisual";
import { Magnetic } from "@/components/fx/Magnetic";
import { Arrow } from "@/components/ui/Bits";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.hero;
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      {/* layers */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div aria-hidden className="absolute -z-20 h-[60vmax] w-[60vmax] rounded-full bg-red/20 blur-[140px] top-[10%] end-[-20%]" />
      <div className="absolute inset-0 -z-10 opacity-45 md:opacity-100"><HeroVisual rtl={locale === "ar"} /></div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black to-transparent" />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-10 pt-32 md:px-10 md:pb-14">
        <p className="fade-up mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white/60 md:text-xs" style={{ ["--d" as string]: "0.2s" }}>
          <span className="h-2 w-2 rounded-full bg-red" />
          {h.eyebrow}
        </p>

        <h1 id="hero-title" className="hero-title font-display display-tight max-w-[16ch] text-[clamp(2.9rem,9.2vw,9.6rem)] font-extrabold">
          <span className="line-mask"><span style={{ ["--d" as string]: "0.25s" }}>{h.line1}</span></span>
          <span className="line-mask">
            <span style={{ ["--d" as string]: "0.4s" }}>
              {h.line2} <em className="not-italic text-red">{h.accent}</em>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid items-end gap-8 md:mt-14 md:grid-cols-[1fr_auto]">
          <div className="fade-up max-w-xl" style={{ ["--d" as string]: "0.8s" }}>
            <p className="text-base leading-relaxed text-white/70 md:text-lg">{h.value}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link href={`/${locale}#contact`} data-cursor={locale === "ar" ? "ابدأ" : "Start"} className="group inline-flex items-center gap-3 rounded-full bg-red py-4 pe-4 ps-7 font-semibold text-white transition-colors hover:bg-white hover:text-black">
                  {h.ctaPrimary}
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/20 transition-transform duration-500 group-hover:rotate-[-45deg] rtl:group-hover:rotate-45"><Arrow /></span>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href={`/${locale}/work`} className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 font-semibold text-white transition-colors hover:border-white hover:bg-white/5">
                  {h.ctaSecondary}
                </Link>
              </Magnetic>
            </div>
          </div>

          <a href="#about" className="fade-up hidden items-center gap-4 self-end md:flex" style={{ ["--d" as string]: "1.1s" }} aria-label={h.scroll}>
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">{h.scroll}</span>
            <span className="relative h-16 w-px overflow-hidden bg-white/15">
              <span className="scroll-dot absolute inset-x-0 top-0 h-1/3 bg-red" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
