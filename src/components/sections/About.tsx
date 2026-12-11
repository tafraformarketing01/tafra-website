import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { aboutFacts } from "@/content/positioning";
import { Counter } from "@/components/ui/Counter";
import { SectionHead, Words } from "@/components/ui/Bits";

export function About({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const a = dict.about;
  return (
    <section id="about" className="relative border-t border-line py-28 md:py-40" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHead index={a.index} label={a.label} />
            <div className="relative mt-14 hidden h-64 items-center justify-center [perspective:800px] lg:flex" aria-hidden>
              <div className="cube"><i /><i /><i /><i /><i /><i /></div>
              <span className="font-display text-outline pointer-events-none absolute text-[9rem] font-black leading-none opacity-60" data-parallax="0.15">
                {locale === "ar" ? "طفرة" : "LEAP"}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <h2 id="about-title" data-reveal className="font-display display-tight text-[clamp(2.2rem,5.2vw,4.8rem)] font-bold">
            {a.title}
          </h2>
          <p className="mt-10 text-[clamp(1.25rem,2.3vw,2rem)] font-medium leading-snug text-white">
            <Words text={a.lead} />
          </p>

          <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {a.pillars.map((p, i) => (
              <article key={p.title} data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }} className="group relative bg-black p-8 transition-colors duration-500 hover:bg-ink md:p-10">
                <span className="absolute inset-x-0 top-0 h-0.5 origin-[var(--o)] scale-x-0 bg-red transition-transform duration-700 group-hover:scale-x-100 [--o:left] rtl:[--o:right]" />
                <p className="font-mono text-xs text-red">/0{i + 1}</p>
                <h3 className="font-display mt-6 text-2xl font-bold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{p.body}</p>
              </article>
            ))}
          </div>

          <dl className="mt-20 grid grid-cols-2 gap-y-12 md:grid-cols-4">
            {aboutFacts.map((f) => (
              <div key={f.id} data-reveal className="border-s border-line ps-5">
                <dt className="sr-only">{f.label[locale]}</dt>
                <dd className="font-display text-5xl font-bold md:text-6xl">
                  <Counter value={f.value} prefix={f.prefix} suffix={f.suffix} locale={locale} />
                </dd>
                <dd className="mt-2 text-sm text-white/55">{f.label[locale]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
