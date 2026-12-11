import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { pageMeta } from "@/lib/seo";
import { Arrow } from "@/components/ui/Bits";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale);
  return pageMeta(locale, "/insights", d.insights.title, d.insights.lead);
}

export default async function Insights({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale);
  return (
    <section className="relative flex min-h-[85svh] items-end overflow-hidden pb-24 pt-40">
      <div aria-hidden className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <p className="fade-up inline-flex items-center gap-2 rounded-full border border-red px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-red">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red" />{d.insights.soon}
        </p>
        <h1 className="font-display display-tight mt-8 text-[clamp(3.5rem,12vw,12rem)] font-extrabold">
          <span className="line-mask"><span>{d.insights.title}<span className="text-red">.</span></span></span>
        </h1>
        <p className="fade-up mt-6 max-w-xl text-lg text-white/65" style={{ ["--d" as string]: "0.3s" }}>{d.insights.lead}</p>
        <Link href={`/${locale}#contact`} className="fade-up mt-10 inline-flex items-center gap-3 rounded-full bg-red px-7 py-4 font-semibold transition-colors hover:bg-white hover:text-black" style={{ ["--d" as string]: "0.5s" }}>
          {d.insights.cta}<Arrow />
        </Link>
      </div>
    </section>
  );
}
