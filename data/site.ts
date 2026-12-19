import type { Locale, Localized } from "./locales";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://lynx-division.vercel.app";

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
  pillars: [
    {
      label: { es: "Presencia", en: "Presence" },
      description: { es: "Genere confianza y oportunidades", en: "Build trust and opportunities" },
    },
    {
      label: { es: "Operación", en: "Operations" },
      description: { es: "Conecte equipo y procesos", en: "Connect teams and processes" },
    },
    {
      label: { es: "Producto", en: "Product" },
      description: { es: "Convierta ideas en herramientas", en: "Turn ideas into useful tools" },
    },
  ],
  logos: {
    full: "/assets/logos/Lynx/LYNX%20FINAL-completo.svg",
    icon: "/assets/logos/Lynx/LYNX%20FINAL-icon.svg",
    wordmark: "/assets/logos/Lynx/LYNX%20FINAL-woodmark.svg",
  },
};

export const seo: Record<Locale, { title: string; description: string }> = {
  es: {
    title: "Lynx Division - Websites y sistemas digitales para negocios",
    description:
      "Lynx Division diseña websites, ecommerce, aplicaciones y sistemas operativos que ayudan a negocios a vender, organizar procesos y crecer con una base digital propia.",
  },
  en: {
    title: "Lynx Division - Websites and Digital Systems for Business",
    description:
      "Lynx Division designs websites, ecommerce, applications and operations systems that help businesses sell, organize processes and grow on a digital foundation they own.",
  },
};

export const siteCopy = {
  brand: brand.name,
  eyebrow: {
    es: "Soluciones web para negocios que quieren avanzar",
    en: "Web solutions for businesses ready to move forward",
  },
  hero: {
    title: {
      es: "Convierta lo que hoy frena su negocio en una solución digital que venda, organice y crezca con usted.",
      en: "Turn what is holding your business back into a digital solution that sells, organizes and grows with you.",
    },
    description: {
      es: "Desde una web que genere confianza y nuevos contactos hasta un sistema que conecte clientes, empleados, agenda y seguimiento. Diseñamos la solución alrededor de su necesidad real.",
      en: "From a website that builds trust and generates inquiries to a system connecting clients, employees, schedules and follow-up. We design around your real need.",
    },
    primaryCta: {
      es: "Ver soluciones en acción",
      en: "See solutions in action",
    },
    secondaryCta: {
      es: "Hablar de mi necesidad",
      en: "Discuss my needs",
    },
  },
  sections: {
    work: {
      eyebrow: {
        es: "Problemas convertidos en soluciones",
        en: "Problems turned into solutions",
      },
      title: {
        es: "Vea cómo una necesidad se convierte en una solución digital clara.",
        en: "See how a real need becomes a clear digital solution.",
      },
      description: {
        es: "Cada caso parte de un reto distinto: vender mejor, generar confianza, ordenar la operación o convertir una idea en producto.",
        en: "Each case starts with a different challenge: selling better, building trust, organizing operations or turning an idea into a product.",
      },
    },
    services: {
      eyebrow: {
        es: "Soluciones",
        en: "Solutions",
      },
      title: {
        es: "Empiece por el problema, no por la tecnología.",
        en: "Start with the problem, not the technology.",
      },
      description: {
        es: "Podemos resolver una necesidad puntual hoy y dejar una base preparada para integrar ventas, clientes, empleados, automatización y operación mañana.",
        en: "We can solve one focused need today and leave a foundation ready for sales, clients, employees, automation and operations tomorrow.",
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
        es: "Un equipo pequeño que conecta su reto de negocio con diseño y desarrollo.",
        en: "A small team connecting your business challenge with design and development.",
      },
      description: {
        es: "La conversación no se pierde entre capas. Entendemos la necesidad, definimos qué vale la pena construir y mantenemos el alcance visible desde el inicio.",
        en: "The conversation does not get lost between layers. We understand the need, define what is worth building and keep scope visible from the start.",
      },
    },
    contact: {
      eyebrow: {
        es: "Contacto",
        en: "Contact",
      },
      title: {
        es: "¿Qué necesita vender, ordenar o mejorar en su negocio?",
        en: "What does your business need to sell, organize or improve?",
      },
      description: {
        es: "Cuéntenos dónde se está perdiendo tiempo, confianza u oportunidades. Le ayudamos a traducir esa necesidad en un alcance claro y un siguiente paso realista.",
        en: "Tell us where time, trust or opportunities are being lost. We will help translate that need into a clear scope and a realistic next step.",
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
    es: "Lynx Division — Websites, ecommerce y sistemas digitales diseñados alrededor de necesidades reales de negocio.",
    en: "Lynx Division — Websites, ecommerce and digital systems designed around real business needs.",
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
