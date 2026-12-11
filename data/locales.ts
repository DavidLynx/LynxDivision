export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export type Localized<T = string> = Record<Locale, T>;

export const defaultLocale: Locale = "es";

export const localeNames: Localized = {
  es: "Español",
  en: "English",
};

export const statusLabels = {
  "in-review": { es: "Propuesta en revisión", en: "Proposal under review" },
  live: {
    es: "En vivo",
    en: "Live",
  },
  prototype: {
    es: "Prototipo",
    en: "Prototype",
  },
  "in-progress": {
    es: "En proceso",
    en: "In progress",
  },
  "studio-product": {
    es: "Producto propio · Plataforma operativa",
    en: "Studio product · Operations platform",
  },
  "coming-soon": {
    es: "Próximamente",
    en: "Coming soon",
  },
  concept: {
    es: "Proyecto conceptual",
    en: "Concept project",
  },
  "brand-project": {
    es: "Proyecto de marca",
    en: "Brand project",
  },
  "needs-polish": {
    es: "Necesita mejora",
    en: "Needs polish",
  },
} as const;

export type ProjectStatus = keyof typeof statusLabels;
