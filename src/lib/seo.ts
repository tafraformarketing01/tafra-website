import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { site } from "@/content/site";

/** Builds localized metadata with canonical + hreflang alternates. `path` is the part after the locale, e.g. "/work". */
export function pageMeta(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = `${site.url}/${locale}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(locales.map((l) => [l === "ar" ? "ar-EG" : "en", `${site.url}/${l}${path}`])), "x-default": `${site.url}/ar${path}` },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_EG"],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function organizationJsonLd(locale: Locale, description: string) {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "MarketingAgency",
    name: site.legalName,
    alternateName: ["TAFRA", "طفرة"],
    url: `${site.url}/${locale}`,
    logo: `${site.url}/icon.svg`,
    description,
    email: site.contact.email,
    telephone: `+${site.contact.whatsapp}`,
    areaServed: ["EG", "SA", "AE", "KW", "QA", "BH", "OM", "JO"],
    address: { "@type": "PostalAddress", addressLocality: site.contact.city.en, addressCountry: "EG" },
    sameAs,
    knowsLanguage: ["ar", "en"],
  };
}
