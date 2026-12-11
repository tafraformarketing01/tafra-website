import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { pageMeta } from "@/lib/seo";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { Contact } from "@/components/sections/Contact";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale);
  return pageMeta(locale, "/work", d.work.pageTitle, d.work.pageLead);
}

export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-40 md:pt-52">
        <div aria-hidden className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
          <p className="fade-up font-mono text-xs uppercase tracking-[0.25em] text-red">{dict.work.label}</p>
          <h1 className="font-display display-tight mt-6 text-[clamp(3rem,10vw,10rem)] font-extrabold">
            <span className="line-mask"><span>{dict.work.pageTitle}<span className="text-red">.</span></span></span>
          </h1>
          <p className="fade-up mt-8 max-w-2xl text-lg text-white/65" style={{ ["--d" as string]: "0.3s" }}>{dict.work.pageLead}</p>
        </div>
      </section>
      <section className="pb-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <WorkGrid locale={locale} dict={dict} />
        </div>
      </section>
      <Contact locale={locale} dict={dict} />
    </>
  );
}
