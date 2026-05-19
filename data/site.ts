import type { Locale, Localized } from "./locales";

export const siteUrl = "https://lynxvisualdivision.com";

export const seo: Record<Locale, { title: string; description: string }> = {
  es: {
    title:
      "Lynx Visual Division — Sitios web premium, identidad visual y productos digitales asistidos con IA",
    description:
      "Estudio bilingue de diseño visual y desarrollo web asistido con IA, especializado en sitios web premium, identidad visual, landing pages, catalogos y productos digitales para marcas en crecimiento.",
  },
  en: {
    title:
      "Lynx Visual Division — Premium Websites, Visual Identity and AI-Assisted Digital Products",
    description:
      "A bilingual visual design and AI-assisted web studio creating premium websites, visual identities, landing pages, catalogs, and digital products for growing brands.",
  },
};

export const siteCopy = {
  brand: "Lynx Visual Division",
  eyebrow: {
    es: "Experiencias digitales a medida",
    en: "Custom digital experiences",
  },
  hero: {
    title: {
      es: "Experiencias digitales con identidad visual, interaccion y proposito.",
      en: "Digital experiences built with visual identity, interaction, and purpose.",
    },
    description: {
      es: "Lynx Visual Division ayuda a creadores y marcas en crecimiento a convertir una presencia digital dispersa en sitios web, herramientas interactivas e identidades construidas a la medida.",
      en: "Lynx Visual Division helps creators and growing brands turn scattered digital presence into sharp websites, interactive tools, and identity systems built around what they actually need.",
    },
    primaryCta: {
      es: "Ver proyectos",
      en: "View work",
    },
    secondaryCta: {
      es: "Iniciar un proyecto",
      en: "Start a project",
    },
  },
  sections: {
    work: {
      eyebrow: {
        es: "Trabajo seleccionado",
        en: "Selected work",
      },
      title: {
        es: "Un showroom de capacidades: identidad, producto, utilidad y presencia digital.",
        en: "A capability showroom: identity, product, utility, and digital presence.",
      },
      description: {
        es: "Cada pieza muestra una forma distinta de resolver una necesidad: desde una landing directa hasta una interfaz mas experimental.",
        en: "Each piece shows a different way to solve a need: from a direct landing page to a more experimental interface.",
      },
    },
    services: {
      eyebrow: {
        es: "Servicios",
        en: "Services",
      },
      title: {
        es: "Servicios claros para marcas que no necesitan la misma solucion que todos.",
        en: "Clear services for brands that do not need the same solution as everyone else.",
      },
      description: {
        es: "La complejidad se ajusta al problema: identidad, sitio, herramienta, auditoria o experiencia visual cuando realmente suma.",
        en: "Complexity follows the problem: identity, website, tool, audit, or visual experience when it truly adds value.",
      },
    },
    logos: {
      eyebrow: {
        es: "Sistemas de identidad",
        en: "Identity systems",
      },
      title: {
        es: "Sistemas de logo preparados para interfaz, movimiento y uso real.",
        en: "Logo systems prepared for interface, motion, and real use.",
      },
      description: {
        es: "Icono, wordmark y direccion visual se presentan como piezas de un sistema, no como archivos aislados.",
        en: "Icon, wordmark, and visual direction are presented as parts of a system, not isolated files.",
      },
    },
    process: {
      eyebrow: {
        es: "Proceso",
        en: "Process",
      },
      title: {
        es: "Primero la necesidad. Despues el nivel correcto de experiencia.",
        en: "The need comes first. Then the right level of experience.",
      },
      description: {
        es: "No todo necesita una app compleja. El proceso define que construir, cuanto movimiento usar y donde la IA acelera sin quitar criterio.",
        en: "Not everything needs a complex app. The process defines what to build, how much motion to use, and where AI can accelerate without replacing judgment.",
      },
    },
    about: {
      eyebrow: {
        es: "Acerca de",
        en: "About",
      },
      title: {
        es: "Un estudio visual para marcas que necesitan presencia, criterio y ejecucion digital.",
        en: "A visual studio for brands that need presence, judgment, and digital execution.",
      },
      description: {
        es: "Lynx Visual Division combina direccion visual, UI/UX y frontend para convertir ideas, marcas y productos en experiencias digitales claras. La IA se integra como parte del proceso profesional: investigacion, exploracion, prototipado, QA y documentacion, siempre con criterio humano sobre estrategia, gusto, accesibilidad y rendimiento.",
        en: "Lynx Visual Division combines visual direction, UI/UX, and frontend implementation to turn ideas, brands, and products into clear digital experiences. AI is integrated as part of a professional workflow: research, exploration, prototyping, QA, and documentation, always guided by human judgment across strategy, taste, accessibility, and performance.",
      },
    },
    contact: {
      eyebrow: {
        es: "Contacto",
        en: "Contact",
      },
      title: {
        es: "Cuéntame que necesita moverse.",
        en: "Tell me what needs to move.",
      },
      description: {
        es: "Puede ser una web mas clara, una identidad mas fuerte, una herramienta interna o una auditoria honesta. La primera respuesta ayuda a ordenar alcance, prioridad y siguiente paso.",
        en: "It can be a clearer website, a stronger identity, an internal tool, or an honest audit. The first reply helps organize scope, priority, and the next step.",
      },
    },
  },
  groups: {
    webApps: {
      kicker: {
        es: "Productos interactivos",
        en: "Interactive products",
      },
      title: {
        es: "Web apps y MVPs SaaS",
        en: "Web apps and SaaS MVPs",
      },
      description: {
        es: "Herramientas, dashboards y prototipos de producto pensados para validar una experiencia clara antes de agregar complejidad innecesaria.",
        en: "Tools, dashboards, and product prototypes designed to validate a clear experience before adding unnecessary complexity.",
      },
    },
    websites: {
      kicker: {
        es: "Presencia digital",
        en: "Digital presence",
      },
      title: {
        es: "Sitios web y experiencias de marca",
        en: "Websites and brand experiences",
      },
      description: {
        es: "Piezas web enfocadas en identidad, claridad comercial y una primera impresion solida para marcas, servicios y conceptos en crecimiento.",
        en: "Web pieces focused on identity, commercial clarity, and a stronger first impression for growing brands, services, and concepts.",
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
        es: "Iniciar un proyecto",
        en: "Start a project",
      },
      {
        es: "Solicitar una auditoria web",
        en: "Request a website audit",
      },
      {
        es: "Preguntar por una renovacion de marca",
        en: "Ask about a brand refresh",
      },
    ] satisfies Localized[],
  },
  footer: {
    es: "Estudio bilingue de experiencias digitales, identidad visual y frontend asistido con IA.",
    en: "Bilingual studio for digital experiences, visual identity, and AI-assisted frontend.",
  },
};

export const processSteps: Array<{
  label: Localized;
  description: Localized;
}> = [
  {
    label: {
      es: "Entender la necesidad",
      en: "Understand the need",
    },
    description: {
      es: "Separar lo urgente, lo util y lo decorativo antes de decidir que construir.",
      en: "Separate what is urgent, useful, and decorative before deciding what to build.",
    },
  },
  {
    label: {
      es: "Definir la experiencia",
      en: "Define the experience",
    },
    description: {
      es: "Elegir si el proyecto necesita claridad, conversion, exploracion o una capa interactiva.",
      en: "Choose whether the project needs clarity, conversion, exploration, or an interactive layer.",
    },
  },
  {
    label: {
      es: "Diseñar el sistema",
      en: "Design the system",
    },
    description: {
      es: "Crear jerarquia, identidad, componentes y ritmo visual con personalidad controlada.",
      en: "Create hierarchy, identity, components, and visual rhythm with controlled personality.",
    },
  },
  {
    label: {
      es: "Construir el producto",
      en: "Build the product",
    },
    description: {
      es: "Implementar frontend responsive, accesible y mantenible con apoyo de IA donde acelera.",
      en: "Implement responsive, accessible, maintainable frontend with AI support where it helps.",
    },
  },
  {
    label: {
      es: "Revisar y refinar",
      en: "Review and refine",
    },
    description: {
      es: "Probar contenido, UX, accesibilidad, rendimiento y coherencia antes de publicar.",
      en: "Test content, UX, accessibility, performance, and coherence before launch.",
    },
  },
  {
    label: {
      es: "Lanzar y evolucionar",
      en: "Launch and evolve",
    },
    description: {
      es: "Publicar con base solida y dejar espacio para iteracion, motion o nuevas capas.",
      en: "Launch on a solid base and leave room for iteration, motion, or new layers.",
    },
  },
];
