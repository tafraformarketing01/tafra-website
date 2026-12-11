import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { metrics } from "@/content/positioning";
import { Counter } from "@/components/ui/Counter";
import { SampleBadge, SectionHead } from "@/components/ui/Bits";

export function Metrics({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="results" className="relative overflow-hidden border-t border-line py-28 md:py-40" aria-labelledby="metrics-title">
      {/* decorative growth curve */}
      <svg aria-hidden viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[60%] w-full rtl:-scale-x-100">
        <defs>
          <linearGradient id="mg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#e30613" stopOpacity=".28" />
            <stop offset="1" stopColor="#e30613" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 360 C 240 350, 380 320, 560 280 S 900 220, 1060 140 S 1320 40, 1440 20 V400 H0 Z" fill="url(#mg)" />
        <path d="M0 360 C 240 350, 380 320, 560 280 S 900 220, 1060 140 S 1320 40, 1440 20" fill="none" stroke="#e30613" strokeWidth="2" />
      </svg>
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHead index={dict.metrics.index} label={dict.metrics.label} title={<span id="metrics-title">{dict.metrics.title}</span>} />
        <dl className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <div key={m.id} data-reveal style={{ ["--d" as string]: `${i * 0.1}s` }} className="relative flex min-h-64 flex-col justify-between bg-black/80 p-8 backdrop-blur md:p-10">
              <SampleBadge show={m.placeholder} dict={dict} className="self-start" />
              <div className="mt-10">
                <dd className="font-display text-[clamp(3rem,5.5vw,5.5rem)] font-extrabold leading-none">
                  <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} locale={locale} />
                </dd>
                <dt className="mt-4 text-white/60">{m.label[locale]}</dt>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
