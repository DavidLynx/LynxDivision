import { defaultLocale, locales, type Locale } from "@/data/locales";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getOppositeLocale(locale: Locale): Locale {
  return locale === "es" ? "en" : "es";
}

export function getSafeLocale(value?: string): Locale {
  return value && isLocale(value) ? value : defaultLocale;
}
