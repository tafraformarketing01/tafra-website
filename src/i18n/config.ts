export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/** A bilingual string. Every piece of editable copy uses this shape. */
export type L = { ar: string; en: string };
export const tr = (value: L, locale: Locale) => value[locale];
