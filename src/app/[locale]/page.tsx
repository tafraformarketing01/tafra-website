import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { services } from "@/content/services";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Why } from "@/components/sections/Why";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { Process } from "@/components/sections/Process";
import { Metrics } from "@/components/sections/Metrics";
import { Clients } from "@/components/sections/Clients";
import { Contact } from "@/components/sections/Contact";
import { Arrow, Marquee, SectionHead } from "@/components/ui/Bits";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  return (
    <>
      <Hero locale={locale} dict={dict} />
      <div className="border-y border-line bg-red py-5">
        <Marquee items={services.map((s) => s.title[locale])} speed={60} className="font-display text-lg font-semibold md:text-2xl" />
      </div>
      <About locale={locale} dict={dict} />
      <Services locale={locale} dict={dict} />
      <Why locale={locale} dict={dict} />
      <section id="work" className="relative border-t border-line py-28 md:py-40" aria-labelledby="work-title">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHead index={dict.work.index} label={dict.work.label} title={<span id="work-title">{dict.work.title}</span>} />
            <Link href={`/${locale}/work`} className="group inline-flex shrink-0 items-center gap-3 border-b border-white/30 pb-1 font-semibold transition-colors hover:border-red hover:text-red">
              {dict.work.all}<Arrow />
            </Link>
          </div>
          <WorkGrid locale={locale} dict={dict} limit={6} />
        </div>
      </section>
      <Process locale={locale} dict={dict} />
      <Metrics locale={locale} dict={dict} />
      <Clients locale={locale} dict={dict} />
      <Contact locale={locale} dict={dict} />
    </>
  );
}
