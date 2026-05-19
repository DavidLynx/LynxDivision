import type { Localized } from "./locales";

export type NavigationItem = {
  href: string;
  label: Localized;
};

export const navigationItems: NavigationItem[] = [
  {
    href: "#work",
    label: {
      es: "Proyectos",
      en: "Work",
    },
  },
  {
    href: "#logos",
    label: {
      es: "Identidad",
      en: "Identity",
    },
  },
  {
    href: "#services",
    label: {
      es: "Servicios",
      en: "Services",
    },
  },
  {
    href: "#process",
    label: {
      es: "Proceso",
      en: "Process",
    },
  },
  {
    href: "#about",
    label: {
      es: "Acerca de",
      en: "About",
    },
  },
  {
    href: "#contact",
    label: {
      es: "Contacto",
      en: "Contact",
    },
  },
];
