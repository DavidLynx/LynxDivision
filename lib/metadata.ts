import type { Metadata } from "next";
import type { Locale } from "@/data/locales";
import { brand, siteUrl } from "@/data/site";

export type MetadataPage = keyof typeof pages;

const pages = {
  privacy: {
    path: { es: "/es/privacidad", en: "/en/privacy" },
    title: { es: "Privacidad y cookies", en: "Privacy and cookies" },
    description: { es: "Cómo funciona el formulario, qué se almacena y cómo ejercer tus derechos.", en: "How enquiries work, what is stored and how to exercise your rights." },
  },
  terms: {
    path: { es: "/es/terminos", en: "/en/terms" },
    title: { es: "Términos de uso", en: "Terms of use" },
    description: { es: "Uso del portafolio, materiales, demos y propuestas de Lynx Division.", en: "Using the portfolio, materials, demos and proposals from Lynx Division." },
  },
  accessibility: {
    path: { es: "/es/accesibilidad", en: "/en/accessibility" },
    title: { es: "Accesibilidad", en: "Accessibility" },
    description: { es: "Criterios de diseño accesible, navegación y reporte de barreras.", en: "Accessible design, navigation and reporting barriers." },
  },
  home: {
    path: { es: "/es", en: "/en" },
    title: { es: "Lynx Division | Diseño web, tiendas y software para negocios", en: "Lynx Division | Web Design, Ecommerce & Business Software" },
    description: { es: "Estudio de Juan David Suárez. Diseñamos sitios web, tiendas y sistemas para negocios. Explora los proyectos, compara servicios y solicita una propuesta.", en: "Juan David Suárez’s studio builds websites, ecommerce and business systems. Explore the projects, compare services and request a proposal." },
  },
  services: {
    path: { es: "/es/servicios", en: "/en/services" },
    title: { es: "Servicios web y de software", en: "Web and software services" },
    description: { es: "Websites, ecommerce, aplicaciones web y productos digitales con alcances claros y módulos adaptados al proyecto.", en: "Websites, ecommerce, web applications and digital products with clear scopes and project-specific modules." },
  },
  pricing: {
    path: { es: "/es/precios", en: "/en/pricing" },
    title: { es: "Precios para websites, ecommerce y apps", en: "Pricing for websites, ecommerce and apps" },
    description: { es: "Precios de referencia en COP para Colombia y en USD para proyectos internacionales, con alcances y mantenimiento definidos.", en: "Starting prices in COP for Colombia and USD for international projects, with defined scopes and maintenance." },
  },
  work: {
    path: { es: "/es/proyectos", en: "/en/work" },
    title: { es: "Portfolio de proyectos web y productos digitales", en: "Web and digital product portfolio" },
    description: { es: "Proyectos publicados, productos propios y conceptos de industria construidos por Lynx Division.", en: "Live projects, studio products and industry concepts built by Lynx Division." },
  },
  games: {
    path: { es: "/es/juegos", en: "/en/games" },
    title: { es: "Juegos y diseño interactivo", en: "Games and interactive design" },
    description: { es: "Explora prototipos, diseño de personajes, interfaces y automatización de videojuegos de Juan David Suárez.", en: "Explore game prototypes, character design, interfaces and gameplay automation by Juan David Suárez." },
  },
  about: {
    path: { es: "/es/nosotros", en: "/en/about" },
    title: { es: "Juan David Suárez — Perfil y CV", en: "Juan David Suárez — Profile and CV" },
    description: { es: "Perfil de Juan David Suárez, desarrollador web con más de tres años de experiencia en Lynx Division.", en: "Profile of Juan David Suárez, a web developer with more than three years of experience and the portfolio behind Lynx Division." },
  },
  identity: {
    path: { es: "/es/identidad", en: "/en/identity" },
    title: { es: "Identidad de Lynx Division", en: "Lynx Division identity" },
    description: { es: "La historia del nombre Lynx y un sistema visual construido alrededor de visión, precisión y movimiento.", en: "The story behind Lynx and a visual system built around vision, precision and movement." },
  },
  contact: {
    path: { es: "/es/contacto", en: "/en/contact" },
    title: { es: "Contacto y solicitud de propuesta", en: "Contact and project inquiry" },
    description: { es: "Comparta su proyecto con Lynx Division y reciba una primera orientación sobre alcance, tiempos y siguiente paso.", en: "Share your project with Lynx Division and get initial guidance on scope, timing and next steps." },
  },
} as const;

export function buildMetadata(locale: Locale, page: MetadataPage): Metadata {
  const current = pages[page];
  const url = `${siteUrl}${current.path[locale]}`;

  return {
    title:
      page === "home"
        ? { absolute: current.title[locale] }
        : current.title[locale],
    description: current.description[locale],
    alternates: {
      canonical: url,
      languages: {
        "es-CO": `${siteUrl}${current.path.es}`,
        "en-US": `${siteUrl}${current.path.en}`,
        "x-default": `${siteUrl}${current.path.en}`,
      },
    },
    openGraph: {
      title: current.title[locale],
      description: current.description[locale],
      url,
      siteName: brand.name,
      locale: locale === "es" ? "es_CO" : "en_US",
      type: "website",
      images: [{ url: "/assets/logos/Lynx/android-chrome-512x512.png", width: 512, height: 512, alt: "Lynx Division" }],
    },
    twitter: {
      card: "summary_large_image",
      title: current.title[locale],
      description: current.description[locale],
      images: ["/assets/logos/Lynx/android-chrome-512x512.png"],
    },
  };
}
