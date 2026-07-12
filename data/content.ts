import type { Localized } from "./locales";

export type Technology = {
  name: string;
  description: Localized;
  useWhen: Localized;
};

export type MaintenancePlan = {
  slug: string;
  name: string;
  price: {
    cop: string;
    usd: string;
  };
  description: Localized;
  includes: Localized<string[]>;
  response: Localized;
};

export type FAQ = {
  question: Localized;
  answer: Localized;
};

export const technologies: Technology[] = [
  {
    name: "Next.js",
    description: {
      es: "Base para sitios públicos, SEO, rutas bilingües y apps que necesitan crecer.",
      en: "Foundation for public sites, SEO, bilingual routes and apps that need room to grow.",
    },
    useWhen: {
      es: "Webs serias, portafolios, ecommerce headless o productos con SEO.",
      en: "Serious websites, portfolios, headless ecommerce or SEO-driven products.",
    },
  },
  {
    name: "React + TypeScript",
    description: {
      es: "Componentes reutilizables y datos tipados para reducir duplicación y errores.",
      en: "Reusable components and typed data to reduce duplication and errors.",
    },
    useWhen: {
      es: "Interfaces que necesitan crecer con control.",
      en: "Interfaces that need to grow with control.",
    },
  },
  {
    name: "Tailwind CSS",
    description: {
      es: "Sistema de estilos rápido para prototipar y consolidar componentes.",
      en: "Fast styling system for prototyping and consolidating components.",
    },
    useWhen: {
      es: "Layouts responsive y sistemas visuales iterables.",
      en: "Responsive layouts and iterable visual systems.",
    },
  },
  {
    name: "Supabase",
    description: {
      es: "Base de datos, auth y storage cuando el proyecto realmente necesita backend.",
      en: "Database, auth and storage when the project truly needs backend.",
    },
    useWhen: {
      es: "Portales, herramientas internas y MVPs con usuarios o datos.",
      en: "Portals, internal tools and MVPs with users or data.",
    },
  },
  {
    name: "Vercel",
    description: {
      es: "Deploy rápido para previews, producción y entrega controlada.",
      en: "Fast deployment for previews, production and controlled delivery.",
    },
    useWhen: {
      es: "Sitios y apps Next.js con flujo moderno de publicación.",
      en: "Next.js sites and apps with modern publishing workflow.",
    },
  },
  {
    name: "Shopify",
    description: {
      es: "Infraestructura comercial para vender productos sin crear checkout propio.",
      en: "Commerce infrastructure for selling products without building a custom checkout.",
    },
    useWhen: {
      es: "Tiendas que necesitan vender pronto con sistema probado.",
      en: "Stores that need to sell soon through a proven system.",
    },
  },
];

export const maintenancePlans: MaintenancePlan[] = [
  {
    slug: "infrastructure-lite",
    name: "Infrastructure Lite",
    price: {
      cop: "Desde COP 60.000 / mes",
      usd: "From USD 15 / month",
    },
    description: {
      es: "Revisión básica de disponibilidad, dominio, SSL y estado de despliegue.",
      en: "Basic review of availability, domain, SSL and deployment status.",
    },
    includes: {
      es: ["Disponibilidad", "Dominio y SSL", "Estado de despliegue", "Canal de reporte"],
      en: ["Availability", "Domain and SSL", "Deployment status", "Reporting channel"],
    },
    response: {
      es: "Canal de reporte sin cambios de contenido incluidos.",
      en: "Reporting channel without content changes included.",
    },
  },
  {
    slug: "care",
    name: "Care",
    price: {
      cop: "Desde COP 150.000 / mes",
      usd: "From USD 39 / month",
    },
    description: {
      es: "Soporte ligero para sitios activos con cambios pequeños y revisión de formularios.",
      en: "Light support for active sites with small changes and form checks.",
    },
    includes: {
      es: ["Infrastructure Lite", "Hasta 30 minutos de cambios", "Revisión de formularios", "Soporte por correo"],
      en: ["Infrastructure Lite", "Up to 30 minutes of changes", "Form review", "Email support"],
    },
    response: {
      es: "Respuesta objetivo hasta 5 días hábiles.",
      en: "Target response up to 5 business days.",
    },
  },
  {
    slug: "care-plus",
    name: "Care Plus",
    price: {
      cop: "Desde COP 340.000 / mes",
      usd: "From USD 89 / month",
    },
    description: {
      es: "Cuidado mensual para sitios con ajustes frecuentes y reporte básico.",
      en: "Monthly care for sites with frequent adjustments and a basic report.",
    },
    includes: {
      es: ["Hasta 90 minutos de cambios", "Revisión mensual", "Respaldos si aplica", "Informe básico"],
      en: ["Up to 90 minutes of changes", "Monthly review", "Backups when applicable", "Basic report"],
    },
    response: {
      es: "Respuesta objetivo hasta 3 días hábiles.",
      en: "Target response up to 3 business days.",
    },
  },
  {
    slug: "growth-care",
    name: "Growth Care",
    price: {
      cop: "Desde COP 680.000 / mes",
      usd: "From USD 179 / month",
    },
    description: {
      es: "Evolución menor, recomendaciones y ajustes SEO pequeños para sitios activos.",
      en: "Minor evolution, recommendations and small SEO adjustments for active sites.",
    },
    includes: {
      es: ["Hasta 3 horas", "Revisión de analítica", "Recomendaciones", "Ajustes SEO pequeños"],
      en: ["Up to 3 hours", "Analytics review", "Recommendations", "Small SEO adjustments"],
    },
    response: {
      es: "Respuesta objetivo hasta 2 días hábiles.",
      en: "Target response up to 2 business days.",
    },
  },
  {
    slug: "application-care",
    name: "Application Care",
    price: {
      cop: "Desde COP 950.000 / mes",
      usd: "From USD 250 / month",
    },
    description: {
      es: "Soporte para sistemas con login, datos, integraciones o mayor criticidad.",
      en: "Support for systems with login, data, integrations or higher criticality.",
    },
    includes: {
      es: ["Revisión técnica", "Priorización", "Soporte especializado", "Plan según criticidad"],
      en: ["Technical review", "Prioritization", "Specialized support", "Plan by criticality"],
    },
    response: {
      es: "Se define según sistema y acuerdo.",
      en: "Defined according to system and agreement.",
    },
  },
];

export const faqs: FAQ[] = [
  {
    question: {
      es: "¿Los precios de Colombia se convierten desde USD?",
      en: "Are Colombian prices converted from USD?",
    },
    answer: {
      es: "No. Colombia tiene precios propios en COP. Los precios internacionales usan base USD y las equivalencias a otras monedas son orientativas.",
      en: "No. Colombia has its own COP pricing. International prices use USD base pricing and equivalents in other currencies are indicative.",
    },
  },
  {
    question: {
      es: "¿Lynx crea sitios en WordPress?",
      en: "Does Lynx build WordPress sites?",
    },
    answer: {
      es: "No como oferta principal. El stack preferido es Next.js, React, TypeScript y Vercel; Shopify se usa cuando ecommerce lo justifica.",
      en: "Not as a primary offer. The preferred stack is Next.js, React, TypeScript and Vercel; Shopify is used when ecommerce justifies it.",
    },
  },
  {
    question: {
      es: "¿La IA es el centro del servicio?",
      en: "Is AI the center of the service?",
    },
    answer: {
      es: "No. La IA ayuda en investigación, prototipado, código, QA y documentación, pero la dirección y el criterio son humanos.",
      en: "No. AI supports research, prototyping, code, QA and documentation, but direction and judgment are human-led.",
    },
  },
  {
    question: {
      es: "¿Los demos se presentan como clientes reales?",
      en: "Are demos presented as real clients?",
    },
    answer: {
      es: "No. Demos, conceptos y prototipos se etiquetan como tales. No se inventan métricas ni resultados.",
      en: "No. Demos, concepts and prototypes are labeled as such. Metrics and results are not invented.",
    },
  },
];
