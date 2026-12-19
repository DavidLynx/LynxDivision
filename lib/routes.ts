import type { Locale } from "@/data/locales";

const routePairs = [
  ["/es", "/en"],
  ["/es/servicios", "/en/services"],
  ["/es/precios", "/en/pricing"],
  ["/es/proyectos", "/en/work"],
  ["/es/juegos", "/en/games"],
  ["/es/nosotros", "/en/about"],
  ["/es/identidad", "/en/identity"],
  ["/es/contacto", "/en/contact"],
  ["/es/privacidad", "/en/privacy"],
  ["/es/terminos", "/en/terms"],
  ["/es/accesibilidad", "/en/accessibility"],
] as const;

export function getLocalizedRoute(pathname: string, targetLocale: Locale) {
  const caseMatch = /^\/(?:es\/proyectos|en\/work)\/([a-z0-9-]+)\/?$/.exec(pathname);
  if (caseMatch) return projectPath(targetLocale, caseMatch[1]);
  const pair = routePairs.find(([es, en]) => pathname === es || pathname === en);

  if (!pair) {
    return `/${targetLocale}`;
  }

  return targetLocale === "es" ? pair[0] : pair[1];
}

export const publicRoutes = routePairs;

export function workPath(locale: Locale) {
  return locale === "es" ? "/es/proyectos" : "/en/work";
}

export function gamesPath(locale: Locale) {
  return locale === "es" ? "/es/juegos" : "/en/games";
}

export function projectPath(locale: Locale, slug: string) {
  return `${workPath(locale)}/${slug}`;
}
