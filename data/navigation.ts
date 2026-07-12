import type { Localized } from "./locales";

export type NavigationItem = {
  key: string;
  href: Localized;
  label: Localized;
};

export const navigationItems: NavigationItem[] = [
  {
    key: "home",
    href: { es: "/es", en: "/en" },
    label: {
      es: "Inicio",
      en: "Home",
    },
  },
  {
    key: "services",
    href: { es: "/es/servicios", en: "/en/services" },
    label: {
      es: "Servicios",
      en: "Services",
    },
  },
  {
    key: "pricing",
    href: { es: "/es/precios", en: "/en/pricing" },
    label: {
      es: "Precios",
      en: "Pricing",
    },
  },
  {
    key: "work",
    href: { es: "/es/proyectos", en: "/en/work" },
    label: {
      es: "Proyectos",
      en: "Work",
    },
  },
  {
    key: "about",
    href: { es: "/es/nosotros", en: "/en/about" },
    label: {
      es: "Nosotros",
      en: "About",
    },
  },
  {
    key: "contact",
    href: { es: "/es/contacto", en: "/en/contact" },
    label: {
      es: "Contacto",
      en: "Contact",
    },
  },
];

export const identityLink: NavigationItem = {
  key: "identity",
  href: { es: "/es/identidad", en: "/en/identity" },
  label: { es: "Identidad", en: "Identity" },
};
