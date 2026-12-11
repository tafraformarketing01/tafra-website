import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { alexandria, jetbrains, manrope, unbounded } from "@/lib/fonts";
import { dirOf, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { site } from "@/content/site";
import { pageMeta, organizationJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@/components/layout/Analytics";
import { SmoothScroll } from "@/components/fx/SmoothScroll";
import { Cursor } from "@/components/fx/Cursor";
import { WhatsAppFloat } from "@/components/sections/WhatsAppLink";

export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const dynamicParams = false;

export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    ...pageMeta(locale, "", d.meta.title, d.meta.description),
    title: { default: d.meta.title, template: `%s | ${locale === "ar" ? "طفرة" : "TAFRA"}` },
    applicationName: "TAFRA",
    keywords: ["TAFRA", "طفرة", "marketing agency Egypt", "وكالة تسويق", "digital marketing", "advertising agency", "social media", "paid ads", "branding", "SEO"],
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${alexandria.variable} ${unbounded.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <body className="grain min-h-screen bg-black text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(locale, dict.meta.description)) }}
        />
        <Header locale={locale} dict={dict} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer locale={locale} dict={dict} />
        <WhatsAppFloat label={dict.contact.whatsapp} />
        <SmoothScroll />
        <Cursor />
        <Analytics />
      </body>
    </html>
  );
}
