import type { Locale } from "@/data/locales";

const routePairs = [
  ["/es", "/en"],
  ["/es/servicios", "/en/services"],
  ["/es/precios", "/en/pricing"],
  ["/es/proyectos", "/en/work"],
  ["/es/nosotros", "/en/about"],
  ["/es/identidad", "/en/identity"],
  ["/es/contacto", "/en/contact"],
] as const;

export function getLocalizedRoute(pathname: string, targetLocale: Locale) {
  const pair = routePairs.find(([es, en]) => pathname === es || pathname === en);

  if (!pair) {
    return `/${targetLocale}`;
  }

  return targetLocale === "es" ? pair[0] : pair[1];
}

export const publicRoutes = routePairs;
