import type { Locale, Localized } from "./locales";

export const siteUrl = "https://lynxvisualdivision.com";

export const brand = {
  name: "Lynx Division",
  descriptor: {
    es: "Estudio web y de software",
    en: "Web & Software Studio",
  },
  tagline: {
    es: "Visión enfocada. Soluciones precisas.",
    en: "Focused vision. Precise solutions.",
  },
  pillars: ["Design", "Code", "Impact"],
  logos: {
    full: "/assets/logos/Lynx/LYNX%20FINAL-completo.svg",
    icon: "/assets/logos/Lynx/LYNX%20FINAL-icon.svg",
    wordmark: "/assets/logos/Lynx/LYNX%20FINAL-woodmark.svg",
  },
};

export const seo: Record<Locale, { title: string; description: string }> = {
  es: {
    title: "Lynx Division - Páginas web, tiendas online y herramientas digitales",
    description:
      "Lynx Division es un estudio web y de software que diseña y desarrolla páginas web, tiendas online, portafolios, herramientas digitales y MVPs para negocios en Colombia e internacional.",
  },
  en: {
    title: "Lynx Division - Websites, Online Stores and Digital Tools",
    description:
      "Lynx Division is a web and software studio designing and building websites, online stores, portfolios, digital tools and SaaS MVPs for Colombian and international businesses.",
  },
};

export const siteCopy = {
  brand: brand.name,
  eyebrow: {
    es: brand.descriptor.es,
    en: brand.descriptor.en,
  },
  hero: {
    title: {
      es: "Páginas web y productos digitales construidos para funcionar.",
      en: "Websites and digital products built to work.",
    },
    description: {
      es: "Diseñamos y desarrollamos sitios, tiendas y aplicaciones adaptadas a la forma en que su negocio vende, trabaja y crece.",
      en: "We design and build websites, stores and applications around the way your business sells, operates and grows.",
    },
    primaryCta: {
      es: "Explorar proyectos",
      en: "View our work",
    },
    secondaryCta: {
      es: "Solicitar una propuesta",
      en: "Request a proposal",
    },
  },
  sections: {
    work: {
      eyebrow: {
        es: "Trabajo seleccionado",
        en: "Selected work",
      },
      title: {
        es: "Proyectos reales, productos propios y conceptos de industria.",
        en: "Real projects, studio products and industry concepts.",
      },
      description: {
        es: "Cada caso explica qué es, a quién sirve y qué capacidades demuestra. Los demos se identifican con claridad.",
        en: "Each case explains what it is, who it serves and what it demonstrates. Demos are clearly identified.",
      },
    },
    services: {
      eyebrow: {
        es: "Servicios",
        en: "Services",
      },
      title: {
        es: "Websites, ecommerce, aplicaciones web y productos digitales.",
        en: "Websites, ecommerce, web applications and digital products.",
      },
      description: {
        es: "Se parte de una solución base y se agregan las funciones que el proyecto necesita.",
        en: "Each project starts with a base solution and adds the features it needs.",
      },
    },
    pricing: {
      eyebrow: {
        es: "Precios",
        en: "Pricing",
      },
      title: {
        es: "Dos mercados, dos estructuras: Colombia en COP e internacional en USD.",
        en: "Two markets, two structures: Colombia in COP and international in USD.",
      },
      description: {
        es: "Los precios son valores desde. Colombia no se calcula como conversión automática desde USD; las equivalencias internacionales son orientativas.",
        en: "Prices are starting points. Colombia is not calculated as an automatic USD conversion; international equivalents are indicative.",
      },
    },
    logos: {
      eyebrow: {
        es: "Identidad",
        en: "Identity",
      },
      title: {
        es: "Sistemas de marca preparados para web, favicon, producto y uso digital real.",
        en: "Brand systems prepared for websites, favicons, products and real digital use.",
      },
      description: {
        es: "Los logos se muestran como assets reales y sistemas aplicables, no como decoración recreada en CSS.",
        en: "Logos are shown as real assets and applicable systems, not as CSS-recreated decoration.",
      },
    },
    process: {
      eyebrow: {
        es: "Proceso",
        en: "Process",
      },
      title: {
        es: "Una metodología por fases para definir, construir, probar, lanzar y evolucionar.",
        en: "A phased method to define, build, test, launch and evolve.",
      },
      description: {
        es: "El alcance se define antes de construir. La IA acelera partes del flujo, pero la dirección, el criterio y la calidad final siguen siendo humanos.",
        en: "Scope is defined before building. AI accelerates parts of the workflow, but direction, judgment and final quality remain human-led.",
      },
    },
    technology: {
      eyebrow: {
        es: "Tecnología",
        en: "Technology",
      },
      title: {
        es: "Tecnología explicada sin jerga y elegida según el alcance real.",
        en: "Technology explained without jargon and chosen around the real scope.",
      },
      description: {
        es: "Lynx usa stacks modernos cuando aportan valor, sin agregar backend, auth o bases de datos si el proyecto no lo necesita.",
        en: "Lynx uses modern stacks when they add value, without adding backend, auth or databases when the project does not need them.",
      },
    },
    about: {
      eyebrow: {
        es: "El estudio",
        en: "The studio",
      },
      title: {
        es: "Trabajo directo, alcance claro y decisiones con criterio.",
        en: "Direct collaboration, clear scope and considered decisions.",
      },
      description: {
        es: "Lynx Division integra estrategia, dirección visual y desarrollo en un proceso único, con comunicación clara y entregables definidos desde el inicio.",
        en: "Lynx Division brings strategy, visual direction and development into one process, with clear communication and defined deliverables from the start.",
      },
    },
    contact: {
      eyebrow: {
        es: "Contacto",
        en: "Contact",
      },
      title: {
        es: "Cuente qué necesita construir o mejorar.",
        en: "Tell us what you need to build or improve.",
      },
      description: {
        es: "Puede ser una web más clara, una tienda online, un portafolio, una herramienta interna o una auditoría honesta. La primera respuesta ayuda a ordenar alcance, prioridad y siguiente paso.",
        en: "It can be a clearer website, an online store, a portfolio, an internal tool or an honest audit. The first reply helps organize scope, priority and next step.",
      },
    },
  },
  groups: {
    webApps: {
      kicker: {
        es: "Productos y herramientas",
        en: "Products and tools",
      },
      title: {
        es: "Web apps, MVPs y sistemas interactivos",
        en: "Web apps, MVPs and interactive systems",
      },
      description: {
        es: "Herramientas, dashboards y prototipos pensados para validar una experiencia clara antes de agregar complejidad innecesaria.",
        en: "Tools, dashboards and prototypes designed to validate a clear experience before adding unnecessary complexity.",
      },
    },
    websites: {
      kicker: {
        es: "Presencia digital",
        en: "Digital presence",
      },
      title: {
        es: "Websites, portafolios, ecommerce y catálogos",
        en: "Websites, portfolios, ecommerce and catalogs",
      },
      description: {
        es: "Piezas web enfocadas en claridad comercial, identidad, responsive real y una primera impresión confiable.",
        en: "Web pieces focused on commercial clarity, identity, real responsiveness and a trustworthy first impression.",
      },
    },
  },
  contact: {
    email: "contact@lynxvisualdivision.com",
    whatsapp: {
      label: "+57 305 408 7778",
      href: "https://wa.me/573054087778",
    },
    options: [
      {
        es: "Iniciar un proyecto web",
        en: "Start a web project",
      },
      {
        es: "Solicitar una auditoría",
        en: "Request an audit",
      },
      {
        es: "Preguntar por una herramienta o MVP",
        en: "Ask about a tool or MVP",
      },
    ] satisfies Localized[],
  },
  footer: {
    es: "Lynx Division - Estudio web y de software para sitios, tiendas, herramientas digitales y MVPs.",
    en: "Lynx Division - Web and software studio for websites, stores, digital tools and MVPs.",
  },
};

export const processSteps: Array<{
  label: Localized;
  description: Localized;
}> = [
  {
    label: {
      es: "Descubrir",
      en: "Discover",
    },
    description: {
      es: "Entender negocio, audiencia, objetivo, presupuesto, materiales y restricciones.",
      en: "Understand business, audience, objective, budget, materials and constraints.",
    },
  },
  {
    label: {
      es: "Definir",
      en: "Define",
    },
    description: {
      es: "Definir alcance, páginas, funciones, datos, idiomas, exclusiones y entregables.",
      en: "Define scope, pages, features, data, languages, exclusions and deliverables.",
    },
  },
  {
    label: {
      es: "Diseñar",
      en: "Design",
    },
    description: {
      es: "Crear dirección visual, jerarquía, UI, responsive y prototipos cuando aporten valor.",
      en: "Create visual direction, hierarchy, UI, responsive behavior and prototypes when useful.",
    },
  },
  {
    label: {
      es: "Construir",
      en: "Build",
    },
    description: {
      es: "Desarrollar frontend, datos, integraciones, componentes y estados necesarios.",
      en: "Build frontend, data, integrations, components and required states.",
    },
  },
  {
    label: {
      es: "Probar",
      en: "Test",
    },
    description: {
      es: "Validar responsive, links, formularios, rendimiento, accesibilidad y SEO tecnico.",
      en: "Validate responsive behavior, links, forms, performance, accessibility and technical SEO.",
    },
  },
  {
    label: {
      es: "Lanzar",
      en: "Launch",
    },
    description: {
      es: "Publicar, configurar dominio, revisar analitica, entregar y documentar.",
      en: "Publish, configure domain, review analytics, hand off and document.",
    },
  },
  {
    label: {
      es: "Evolucionar",
      en: "Grow",
    },
    description: {
      es: "Evolucionar con mantenimiento, contenido, SEO, automatizaciones o nuevas fases.",
      en: "Evolve through maintenance, content, SEO, automations or new phases.",
    },
  },
];
