import type { Localized } from "./locales";

export type Service = {
  slug: string;
  title: Localized;
  description: Localized;
  category: Localized;
  details: {
    what: Localized;
    forWhom: Localized;
    includes: Localized<string[]>;
    usefulWhen: Localized;
    deliverables: Localized<string[]>;
  };
  cta: Localized;
};

export const services: Service[] = [
  {
    slug: "brand-identity-visual-design",
    title: {
      es: "Identidad visual y sistemas de logo",
      en: "Brand Identity & Logo Systems",
    },
    description: {
      es: "Direccion visual, logos, variantes digitales y reglas simples para que la marca se vea consistente sin volverse rigida.",
      en: "Visual direction, logos, digital variants, and simple rules so the brand feels consistent without becoming rigid.",
    },
    category: {
      es: "Marca",
      en: "Brand",
    },
    details: {
      what: {
        es: "Un sistema visual compacto para que la marca funcione en web, favicon, avatar, presentaciones y piezas digitales.",
        en: "A compact visual system that works across web, favicon, avatar, presentations, and digital pieces.",
      },
      forWhom: {
        es: "Marcas con logo debil, identidad inconsistente o presencia digital fragmentada.",
        en: "Brands with weak logos, inconsistent identity, or fragmented digital presence.",
      },
      includes: {
        es: ["Direccion visual", "Logo o refinamiento", "Variantes digitales", "Reglas de uso basicas"],
        en: ["Visual direction", "Logo or refinement", "Digital variants", "Basic usage rules"],
      },
      usefulWhen: {
        es: "Cuando la marca necesita verse mas seria antes de invertir en una web compleja.",
        en: "When the brand needs to look sharper before investing in a complex website.",
      },
      deliverables: {
        es: ["Logo principal", "Icono/favicon", "Versiones sociales", "Mini guia digital"],
        en: ["Primary logo", "Icon/favicon", "Social versions", "Mini digital guide"],
      },
    },
    cta: {
      es: "Preguntar por identidad",
      en: "Ask about identity",
    },
  },
  {
    slug: "landing-pages",
    title: {
      es: "Landing pages y sitios de campana",
      en: "Landing Pages & Campaign Sites",
    },
    description: {
      es: "Paginas enfocadas en una accion clara: presentar, explicar, vender, captar interes o lanzar algo sin exceso.",
      en: "Pages focused on one clear action: present, explain, sell, capture interest, or launch without excess.",
    },
    category: {
      es: "Web",
      en: "Web",
    },
    details: {
      what: {
        es: "Una pagina enfocada en una accion concreta, con mensaje, jerarquia y CTA sin distracciones.",
        en: "A page focused on one concrete action, with message, hierarchy, and CTA without distractions.",
      },
      forWhom: {
        es: "Servicios, lanzamientos, campanas, creadores o negocios que necesitan validar una oferta.",
        en: "Services, launches, campaigns, creators, or businesses that need to validate an offer.",
      },
      includes: {
        es: ["Estructura de conversion", "Copy base", "Diseño responsive", "SEO basico"],
        en: ["Conversion structure", "Base copy", "Responsive design", "Basic SEO"],
      },
      usefulWhen: {
        es: "Cuando una sola pagina puede vender mejor que un sitio completo.",
        en: "When a single page can sell better than a full site.",
      },
      deliverables: {
        es: ["Landing responsive", "Secciones clave", "CTAs", "Preparacion para Vercel"],
        en: ["Responsive landing page", "Key sections", "CTAs", "Vercel readiness"],
      },
    },
    cta: {
      es: "Crear una landing",
      en: "Build a landing page",
    },
  },
  {
    slug: "business-websites",
    title: {
      es: "Sitios web para negocios",
      en: "Business Websites",
    },
    description: {
      es: "Sitios profesionales para negocios que necesitan confianza, estructura, buena lectura movil y una presencia digital mas seria.",
      en: "Professional sites for businesses that need trust, structure, good mobile reading, and a sharper digital presence.",
    },
    category: {
      es: "Web",
      en: "Web",
    },
    details: {
      what: {
        es: "Un sitio claro para explicar servicios, generar confianza y facilitar contacto desde movil.",
        en: "A clear site to explain services, build trust, and make mobile contact easy.",
      },
      forWhom: {
        es: "Negocios locales, estudios, consultores y marcas en crecimiento.",
        en: "Local businesses, studios, consultants, and growing brands.",
      },
      includes: {
        es: ["Arquitectura de contenido", "Paginas o secciones", "Contacto claro", "Base SEO"],
        en: ["Content architecture", "Pages or sections", "Clear contact", "SEO foundation"],
      },
      usefulWhen: {
        es: "Cuando el negocio necesita parecer confiable y facil de entender rapidamente.",
        en: "When the business needs to look trustworthy and easy to understand quickly.",
      },
      deliverables: {
        es: ["Sitio responsive", "Header/footer", "Servicios", "Contacto email/WhatsApp"],
        en: ["Responsive site", "Header/footer", "Services", "Email/WhatsApp contact"],
      },
    },
    cta: {
      es: "Mejorar una web",
      en: "Improve a website",
    },
  },
  {
    slug: "interactive-catalogs",
    title: {
      es: "Catalogos interactivos",
      en: "Interactive Catalogs",
    },
    description: {
      es: "Catalogos visuales para productos, servicios o colecciones que necesitan exploracion mobile-first y mejor narrativa.",
      en: "Visual catalogs for products, services, or collections that need mobile-first browsing and stronger storytelling.",
    },
    category: {
      es: "Catalogos",
      en: "Catalogs",
    },
    details: {
      what: {
        es: "Una experiencia visual para explorar productos, colecciones o servicios con mas ritmo que una lista.",
        en: "A visual experience for browsing products, collections, or services with more rhythm than a list.",
      },
      forWhom: {
        es: "Marcas de producto, moda, food, servicios visuales o catálogos pequeños.",
        en: "Product brands, fashion, food, visual services, or small catalogs.",
      },
      includes: {
        es: ["Categorias", "Tarjetas de producto", "Narrativa visual", "CTA de consulta"],
        en: ["Categories", "Product cards", "Visual storytelling", "Inquiry CTA"],
      },
      usefulWhen: {
        es: "Cuando mostrar el producto tambien debe construir marca.",
        en: "When showing the product should also build the brand.",
      },
      deliverables: {
        es: ["Catalogo mobile-first", "Sistema de tarjetas", "Filtros simples si aportan", "CTA directo"],
        en: ["Mobile-first catalog", "Card system", "Simple filters if useful", "Direct CTA"],
      },
    },
    cta: {
      es: "Planear un catalogo",
      en: "Plan a catalog",
    },
  },
  {
    slug: "creator-portfolios",
    title: {
      es: "Portafolios para creadores",
      en: "Creator Portfolios",
    },
    description: {
      es: "Portafolios y casos de estudio que convierten proyectos, servicios y experiencia en prueba visual clara.",
      en: "Portfolios and case studies that turn projects, services, and experience into clear visual proof.",
    },
    category: {
      es: "Portafolio",
      en: "Portfolio",
    },
    details: {
      what: {
        es: "Una estructura para presentar trabajo, servicios y prueba visual sin sonar generico.",
        en: "A structure for presenting work, services, and visual proof without sounding generic.",
      },
      forWhom: {
        es: "Creadores, freelancers, artistas, consultores y marcas personales.",
        en: "Creators, freelancers, artists, consultants, and personal brands.",
      },
      includes: {
        es: ["Narrativa de trabajo", "Secciones de prueba", "Servicios", "Contacto directo"],
        en: ["Work narrative", "Proof sections", "Services", "Direct contact"],
      },
      usefulWhen: {
        es: "Cuando el trabajo existe, pero no esta organizado para vender confianza.",
        en: "When the work exists but is not organized to sell trust.",
      },
      deliverables: {
        es: ["Portfolio responsive", "Casos breves", "Sistema visual", "CTA de contacto"],
        en: ["Responsive portfolio", "Short cases", "Visual system", "Contact CTA"],
      },
    },
    cta: {
      es: "Crear un portafolio",
      en: "Create a portfolio",
    },
  },
  {
    slug: "lightweight-web-apps",
    title: {
      es: "Web apps y herramientas digitales",
      en: "Web Apps & Digital Tools",
    },
    description: {
      es: "Generadores, dashboards, calculadoras, utilidades y herramientas interactivas construidas alrededor de un flujo util.",
      en: "Generators, dashboards, calculators, utilities, and interactive tools built around one useful flow.",
    },
    category: {
      es: "Producto",
      en: "Product",
    },
    details: {
      what: {
        es: "Herramientas web enfocadas en una tarea util: generar, calcular, organizar, exportar o visualizar.",
        en: "Web tools focused on one useful task: generate, calculate, organize, export, or visualize.",
      },
      forWhom: {
        es: "Negocios, creadores o equipos que necesitan una utilidad simple sin crear una plataforma enorme.",
        en: "Businesses, creators, or teams that need a simple utility without building a huge platform.",
      },
      includes: {
        es: ["Flujo principal", "UI funcional", "Estados basicos", "Export o persistencia si aplica"],
        en: ["Primary flow", "Functional UI", "Basic states", "Export or persistence when useful"],
      },
      usefulWhen: {
        es: "Cuando una herramienta pequeña resuelve mejor que una pagina estatica.",
        en: "When a small tool solves the need better than a static page.",
      },
      deliverables: {
        es: ["Web app ligera", "Componentes UI", "Flujo probado", "Deploy listo"],
        en: ["Lightweight web app", "UI components", "Tested flow", "Deploy-ready build"],
      },
    },
    cta: {
      es: "Crear una herramienta",
      en: "Create a tool",
    },
  },
  {
    slug: "saas-style-mvps",
    title: {
      es: "MVPs estilo SaaS",
      en: "SaaS-style MVPs",
    },
    description: {
      es: "Prototipos acotados para validar una idea de producto, ordenar flujos y mostrar valor sin sobreconstruir.",
      en: "Scoped prototypes to validate a product idea, organize flows, and show value without overbuilding.",
    },
    category: {
      es: "Producto",
      en: "Product",
    },
    details: {
      what: {
        es: "Un prototipo de producto acotado para mostrar el valor central antes de sobreconstruir.",
        en: "A scoped product prototype that shows the core value before overbuilding.",
      },
      forWhom: {
        es: "Fundadores, creadores o equipos con una idea que necesita verse y probarse.",
        en: "Founders, creators, or teams with an idea that needs to be seen and tested.",
      },
      includes: {
        es: ["Alcance MVP", "Flujos clave", "UI tipo producto", "Base frontend"],
        en: ["MVP scope", "Key flows", "Product-style UI", "Frontend base"],
      },
      usefulWhen: {
        es: "Cuando necesitas validar el concepto antes de sumar backend, pagos o automatizaciones.",
        en: "When you need to validate the concept before adding backend, payments, or automations.",
      },
      deliverables: {
        es: ["Prototipo navegable", "Flujo principal", "Estados clave", "Lista de siguientes fases"],
        en: ["Navigable prototype", "Primary flow", "Key states", "Next-phase list"],
      },
    },
    cta: {
      es: "Definir un MVP",
      en: "Define an MVP",
    },
  },
  {
    slug: "website-audits",
    title: {
      es: "Auditorias y optimizacion web",
      en: "Website Audits & Optimization",
    },
    description: {
      es: "Lectura practica de UX, SEO, diseño visual, velocidad, contenido y conversion para mejorar lo que ya existe.",
      en: "Practical review of UX, SEO, visual design, speed, content, and conversion to improve what already exists.",
    },
    category: {
      es: "Auditoria",
      en: "Audit",
    },
    details: {
      what: {
        es: "Una revision practica para detectar que frena claridad, confianza, conversion o rendimiento.",
        en: "A practical review to identify what blocks clarity, trust, conversion, or performance.",
      },
      forWhom: {
        es: "Sitios existentes que se ven desactualizados, confusos o poco efectivos.",
        en: "Existing sites that feel outdated, confusing, or underperforming.",
      },
      includes: {
        es: ["UX", "Copy y estructura", "SEO basico", "Performance y accesibilidad"],
        en: ["UX", "Copy and structure", "Basic SEO", "Performance and accessibility"],
      },
      usefulWhen: {
        es: "Cuando no esta claro si conviene rediseñar todo o mejorar por partes.",
        en: "When it is unclear whether to redesign everything or improve in parts.",
      },
      deliverables: {
        es: ["Informe breve", "Prioridades", "Quick wins", "Ruta de mejora"],
        en: ["Short report", "Priorities", "Quick wins", "Improvement path"],
      },
    },
    cta: {
      es: "Solicitar auditoria",
      en: "Request an audit",
    },
  },
  {
    slug: "maintenance-growth-support",
    title: {
      es: "Soporte de mantenimiento y crecimiento",
      en: "Maintenance & Growth Support",
    },
    description: {
      es: "Actualizaciones, ajustes de contenido, mejoras visuales y soporte mensual para que el sitio siga vivo.",
      en: "Updates, content adjustments, visual improvements, and monthly support so the site keeps moving.",
    },
    category: {
      es: "Crecimiento",
      en: "Growth",
    },
    details: {
      what: {
        es: "Soporte continuo para que el sitio no quede congelado despues del lanzamiento.",
        en: "Ongoing support so the site does not freeze after launch.",
      },
      forWhom: {
        es: "Marcas que necesitan cambios frecuentes, mejoras pequeñas y cuidado tecnico.",
        en: "Brands that need frequent changes, small improvements, and technical care.",
      },
      includes: {
        es: ["Actualizaciones", "Ajustes visuales", "Contenido", "Revision tecnica"],
        en: ["Updates", "Visual adjustments", "Content", "Technical review"],
      },
      usefulWhen: {
        es: "Cuando la web ya funciona, pero necesita evolucionar sin rehacerse cada vez.",
        en: "When the site already works but needs to evolve without being rebuilt every time.",
      },
      deliverables: {
        es: ["Cambios mensuales", "Mejoras priorizadas", "Soporte puntual", "Reporte simple"],
        en: ["Monthly changes", "Prioritized improvements", "Focused support", "Simple report"],
      },
    },
    cta: {
      es: "Planear soporte",
      en: "Plan support",
    },
  },
];
