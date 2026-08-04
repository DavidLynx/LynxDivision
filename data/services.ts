import type { Localized } from "./locales";

export type MarketPricing = {
  cop: string;
  usd: string;
};

export type Service = {
  slug: string;
  title: Localized;
  description: Localized;
  category: Localized;
  idealClient: Localized;
  problemSolved: Localized;
  pricing: MarketPricing;
  timeline: Localized;
  revisions: Localized;
  details: {
    what: Localized;
    forWhom: Localized;
    includes: Localized<string[]>;
    excludes: Localized<string[]>;
    usefulWhen: Localized;
    deliverables: Localized<string[]>;
    optional: Localized<string[]>;
  };
  cta: Localized;
  relatedProjects?: Localized<string[]>;
};

export const pricingNotice: Localized = {
  es: "Precios desde. Colombia usa valores propios en COP. Internacional usa base USD; equivalencias locales son orientativas y se confirman en propuesta.",
  en: "Starting prices. Colombia uses its own COP pricing. International work uses USD base pricing; local equivalents are indicative and confirmed in the proposal.",
};

export const services: Service[] = [
  {
    slug: "lynx-launch",
    title: {
      es: "Lynx Launch",
      en: "Lynx Launch",
    },
    description: {
      es: "Presencia web pequena, rapida y profesional para validar una primera version comercial.",
      en: "A small, fast and professional web presence for validating a first commercial version.",
    },
    category: {
      es: "Entrada",
      en: "Entry offer",
    },
    idealClient: {
      es: "Profesionales o negocios que necesitan verse serios sin construir un sitio completo.",
      en: "Professionals or businesses that need to look credible without building a full site.",
    },
    problemSolved: {
      es: "Reemplaza una presencia dispersa por una pagina clara, responsive y publicable.",
      en: "Replaces scattered presence with a clear, responsive and publishable page.",
    },
    pricing: {
      cop: "Desde COP 590.000",
      usd: "From USD 149",
    },
    timeline: {
      es: "3 a 7 dias habiles despues de recibir materiales.",
      en: "3 to 7 business days after receiving materials.",
    },
    revisions: {
      es: "1 ronda de revision.",
      en: "1 revision round.",
    },
    details: {
      what: {
        es: "Una pagina compacta con hasta cuatro secciones, contacto claro y base SEO esencial.",
        en: "A compact one-page site with up to four sections, clear contact and essential SEO foundation.",
      },
      forWhom: {
        es: "Negocios pequenos, profesionales independientes y ofertas que necesitan salir rapido.",
        en: "Small businesses, independent professionals and offers that need to launch quickly.",
      },
      includes: {
        es: ["Una pagina", "Hasta cuatro secciones", "Diseno responsive", "Formulario simple o WhatsApp", "Metadatos esenciales"],
        en: ["One page", "Up to four sections", "Responsive design", "Simple form or WhatsApp", "Essential metadata"],
      },
      excludes: {
        es: ["Segundo idioma", "CMS", "Pagos", "Login", "Base de datos", "Copy extenso"],
        en: ["Second language", "CMS", "Payments", "Login", "Database", "Extensive copywriting"],
      },
      usefulWhen: {
        es: "Cuando necesitas una base profesional antes de invertir en una web mas grande.",
        en: "When you need a professional base before investing in a larger website.",
      },
      deliverables: {
        es: ["Pagina responsive", "CTA principal", "SEO tecnico esencial", "Publicacion"],
        en: ["Responsive page", "Primary CTA", "Essential technical SEO", "Publishing"],
      },
      optional: {
        es: ["Founding Portfolio Partner desde COP 390.000 para proyectos seleccionados"],
        en: ["Founding Portfolio Partner from USD 99 for selected projects"],
      },
    },
    cta: {
      es: "Lanzar una presencia",
      en: "Launch a presence",
    },
  },
  {
    slug: "custom-landing-page",
    title: {
      es: "Landing personalizada",
      en: "Custom Landing Page",
    },
    description: {
      es: "Pagina enfocada en una accion: explicar, captar leads, vender una oferta o lanzar algo.",
      en: "A page focused on one action: explain, capture leads, sell an offer or launch something.",
    },
    category: {
      es: "Web",
      en: "Web",
    },
    idealClient: {
      es: "Campanas, servicios, eventos, productos o negocios con una oferta concreta.",
      en: "Campaigns, services, events, products or businesses with one concrete offer.",
    },
    problemSolved: {
      es: "Ordena mensaje, confianza, CTA y conversion en una sola experiencia.",
      en: "Organizes message, trust, CTA and conversion into one experience.",
    },
    pricing: {
      cop: "Desde COP 1.200.000",
      usd: "From USD 399",
    },
    timeline: {
      es: "Segun alcance; normalmente 1 a 3 semanas.",
      en: "Scope-dependent; usually 1 to 3 weeks.",
    },
    revisions: {
      es: "2 rondas de revision.",
      en: "2 revision rounds.",
    },
    details: {
      what: {
        es: "Una landing de cinco a ocho secciones con arquitectura de contenido y CTA claro.",
        en: "A five-to-eight section landing page with content architecture and clear CTA.",
      },
      forWhom: {
        es: "Marcas que necesitan una pagina mas persuasiva que una presencia basica.",
        en: "Brands that need a more persuasive page than a basic presence.",
      },
      includes: {
        es: ["Descubrimiento breve", "Estructura de conversion", "Copy asistido", "Formulario o agenda simple", "SEO inicial"],
        en: ["Short discovery", "Conversion structure", "Assisted copy", "Form or simple booking", "Initial SEO"],
      },
      excludes: {
        es: ["CRM avanzado", "Automatizaciones extensas", "Recursos graficos complejos", "Pagos"],
        en: ["Advanced CRM", "Extensive automations", "Complex graphic assets", "Payments"],
      },
      usefulWhen: {
        es: "Cuando el objetivo principal es una accion medible y directa.",
        en: "When the main goal is a measurable and direct action.",
      },
      deliverables: {
        es: ["Landing responsive", "Sistema de CTAs", "FAQ si aplica", "Deploy listo"],
        en: ["Responsive landing", "CTA system", "FAQ if useful", "Deploy-ready build"],
      },
      optional: {
        es: ["Segundo idioma", "Animaciones avanzadas", "Integracion CRM", "Copy especializado"],
        en: ["Second language", "Advanced animation", "CRM integration", "Specialized copy"],
      },
    },
    cta: {
      es: "Crear una landing",
      en: "Build a landing page",
    },
  },
  {
    slug: "professional-portfolio",
    title: {
      es: "Portafolio profesional",
      en: "Professional Portfolio",
    },
    description: {
      es: "Portafolio para presentar trabajo, servicios, experiencia y contacto con confianza.",
      en: "A portfolio for presenting work, services, experience and contact with confidence.",
    },
    category: {
      es: "Portafolio",
      en: "Portfolio",
    },
    idealClient: {
      es: "Consultores, artistas, creadores, abogados, arquitectos, tatuadores y profesionales independientes.",
      en: "Consultants, artists, creators, lawyers, architects, tattoo artists and independent professionals.",
    },
    problemSolved: {
      es: "Convierte experiencia dispersa en prueba visual y narrativa comercial.",
      en: "Turns scattered experience into visual proof and commercial narrative.",
    },
    pricing: {
      cop: "Desde COP 1.800.000",
      usd: "From USD 599",
    },
    timeline: {
      es: "2 a 4 semanas segun contenido y casos.",
      en: "2 to 4 weeks depending on content and cases.",
    },
    revisions: {
      es: "2 rondas de revision.",
      en: "2 revision rounds.",
    },
    details: {
      what: {
        es: "Una estructura de hasta cinco paginas o secciones equivalentes para mostrar autoridad y oferta.",
        en: "A structure of up to five pages or equivalent sections to show authority and offer.",
      },
      forWhom: {
        es: "Profesionales que ya tienen trabajo pero necesitan presentarlo mejor.",
        en: "Professionals who already have work but need to present it better.",
      },
      includes: {
        es: ["Inicio", "Perfil", "Servicios", "Casos o portafolio", "Contacto", "SEO inicial"],
        en: ["Home", "Profile", "Services", "Cases or portfolio", "Contact", "Initial SEO"],
      },
      excludes: {
        es: ["Blog", "CMS", "Newsletter", "Agenda", "Segundo idioma por defecto"],
        en: ["Blog", "CMS", "Newsletter", "Booking", "Second language by default"],
      },
      usefulWhen: {
        es: "Cuando el cliente debe entender rapidamente que haces y por que confiar.",
        en: "When the client must quickly understand what you do and why to trust you.",
      },
      deliverables: {
        es: ["Portafolio responsive", "Casos breves", "CTA de contacto", "Descargable principal si aplica"],
        en: ["Responsive portfolio", "Short cases", "Contact CTA", "Main downloadable if useful"],
      },
      optional: {
        es: ["Blog", "Media kit", "CMS", "Newsletter", "Segundo idioma"],
        en: ["Blog", "Media kit", "CMS", "Newsletter", "Second language"],
      },
    },
    cta: {
      es: "Crear un portafolio",
      en: "Create a portfolio",
    },
  },
  {
    slug: "business-website",
    title: {
      es: "Web corporativa",
      en: "Business Website",
    },
    description: {
      es: "Sitio para empresas con servicios, equipo, casos, confianza y formularios segmentados.",
      en: "A site for companies with services, team, cases, trust and segmented forms.",
    },
    category: {
      es: "Empresa",
      en: "Business",
    },
    idealClient: {
      es: "Empresas con varias lineas de servicio y necesidad de presencia mas solida.",
      en: "Companies with multiple service lines and a need for stronger presence.",
    },
    problemSolved: {
      es: "Da estructura comercial, claridad de oferta y un camino de contacto profesional.",
      en: "Provides commercial structure, offer clarity and a professional contact path.",
    },
    pricing: {
      cop: "Desde COP 2.800.000",
      usd: "From USD 899",
    },
    timeline: {
      es: "3 a 6 semanas segun paginas y materiales.",
      en: "3 to 6 weeks depending on pages and materials.",
    },
    revisions: {
      es: "2 rondas por fase.",
      en: "2 rounds per phase.",
    },
    details: {
      what: {
        es: "Una web de cinco a diez paginas o secciones con arquitectura comercial y SEO tecnico.",
        en: "A five-to-ten page or section website with commercial architecture and technical SEO.",
      },
      forWhom: {
        es: "Negocios que necesitan dejar de depender solo de redes sociales o referencias.",
        en: "Businesses that need to stop depending only on social media or referrals.",
      },
      includes: {
        es: ["Arquitectura comercial", "Diseno personalizado", "Servicios", "Casos", "Formularios", "Analitica"],
        en: ["Commercial architecture", "Custom design", "Services", "Cases", "Forms", "Analytics"],
      },
      excludes: {
        es: ["Fotografia", "Video", "Migracion compleja", "Area privada", "Ecommerce"],
        en: ["Photography", "Video", "Complex migration", "Private area", "Ecommerce"],
      },
      usefulWhen: {
        es: "Cuando la empresa necesita transmitir confianza y ordenar varios servicios.",
        en: "When the company needs to build trust and organize multiple services.",
      },
      deliverables: {
        es: ["Sitio responsive", "Estructura de servicios", "SEO inicial", "Contacto segmentado"],
        en: ["Responsive site", "Service structure", "Initial SEO", "Segmented contact"],
      },
      optional: {
        es: ["Segundo idioma", "CMS", "Migracion", "Integraciones", "SEO ampliado"],
        en: ["Second language", "CMS", "Migration", "Integrations", "Expanded SEO"],
      },
    },
    cta: {
      es: "Planear una web",
      en: "Plan a website",
    },
  },
  {
    slug: "shopify-starter",
    title: {
      es: "Shopify Starter",
      en: "Shopify Starter",
    },
    description: {
      es: "Configuracion inicial de tienda Shopify para marcas que necesitan vender con infraestructura probada.",
      en: "Initial Shopify store setup for brands that need to sell through proven infrastructure.",
    },
    category: {
      es: "Ecommerce",
      en: "Ecommerce",
    },
    idealClient: {
      es: "Marcas con productos listos que necesitan empezar a vender online.",
      en: "Brands with ready products that need to start selling online.",
    },
    problemSolved: {
      es: "Reduce el riesgo tecnico de comercio usando una plataforma ya preparada para vender.",
      en: "Reduces commerce technical risk by using a platform already prepared to sell.",
    },
    pricing: {
      cop: "Desde COP 3.800.000",
      usd: "From USD 1,200",
    },
    timeline: {
      es: "3 a 6 semanas segun productos y configuracion.",
      en: "3 to 6 weeks depending on products and setup.",
    },
    revisions: {
      es: "2 rondas de revision.",
      en: "2 revision rounds.",
    },
    details: {
      what: {
        es: "Configuracion, tema, colecciones, menus y carga inicial acotada en Shopify.",
        en: "Shopify setup, theme, collections, menus and scoped initial product upload.",
      },
      forWhom: {
        es: "Tiendas que prefieren infraestructura comercial estable sobre ecommerce a medida.",
        en: "Stores that prefer stable commerce infrastructure over custom ecommerce.",
      },
      includes: {
        es: ["Tema seleccionado", "Personalizacion visual", "Hasta 20 productos", "Colecciones", "Analitica", "Capacitacion"],
        en: ["Selected theme", "Visual customization", "Up to 20 products", "Collections", "Analytics", "Training"],
      },
      excludes: {
        es: ["Plan Shopify", "Comisiones", "Pasarela", "Apps", "Dominio", "Correo"],
        en: ["Shopify plan", "Fees", "Payment gateway", "Apps", "Domain", "Email"],
      },
      usefulWhen: {
        es: "Cuando vender pronto pesa mas que construir checkout propio.",
        en: "When selling soon matters more than building a custom checkout.",
      },
      deliverables: {
        es: ["Tienda configurada", "Productos iniciales", "Paginas informativas", "Guia basica"],
        en: ["Configured store", "Initial products", "Informational pages", "Basic guide"],
      },
      optional: {
        es: ["Carga adicional", "Copy", "Apps", "SEO ampliado", "Mantenimiento"],
        en: ["Additional upload", "Copy", "Apps", "Expanded SEO", "Maintenance"],
      },
    },
    cta: {
      es: "Configurar Shopify",
      en: "Set up Shopify",
    },
  },
  {
    slug: "custom-ecommerce",
    title: {
      es: "Ecommerce personalizado",
      en: "Custom Ecommerce",
    },
    description: {
      es: "Experiencias de comercio con mayor personalizacion, catalogos especiales o narrativa de producto.",
      en: "Commerce experiences with deeper customization, special catalogs or product storytelling.",
    },
    category: {
      es: "Ecommerce",
      en: "Ecommerce",
    },
    idealClient: {
      es: "Marcas que necesitan mas control visual, editorial o funcional que una tienda base.",
      en: "Brands that need more visual, editorial or functional control than a base store.",
    },
    problemSolved: {
      es: "Conecta marca, catalogo y conversion en una experiencia mas especifica.",
      en: "Connects brand, catalog and conversion into a more specific experience.",
    },
    pricing: {
      cop: "Desde COP 6.500.000",
      usd: "From USD 2,000",
    },
    timeline: {
      es: "Por fases segun catalogo e integraciones.",
      en: "Phased according to catalog and integrations.",
    },
    revisions: {
      es: "Revisiones por hitos definidos.",
      en: "Reviews by defined milestones.",
    },
    details: {
      what: {
        es: "Catalogo, experiencia de producto y flujo de compra ajustados a alcance real.",
        en: "Catalog, product experience and purchase flow adjusted to real scope.",
      },
      forWhom: {
        es: "Tiendas con storytelling, catalogos especiales o integraciones especificas.",
        en: "Stores with storytelling, special catalogs or specific integrations.",
      },
      includes: {
        es: ["Arquitectura de catalogo", "UI de producto", "CTA de compra", "Integraciones definidas", "Responsive"],
        en: ["Catalog architecture", "Product UI", "Purchase CTA", "Defined integrations", "Responsive"],
      },
      excludes: {
        es: ["Inventario empresarial", "ERP", "Checkout complejo sin diagnostico", "Alta disponibilidad"],
        en: ["Enterprise inventory", "ERP", "Complex checkout without diagnosis", "High availability"],
      },
      usefulWhen: {
        es: "Cuando el producto necesita contar una historia y no solo aparecer en una grilla.",
        en: "When the product needs to tell a story and not only appear in a grid.",
      },
      deliverables: {
        es: ["Catalogo o tienda", "Flujo principal", "Estados clave", "Documentacion de alcance"],
        en: ["Catalog or store", "Primary flow", "Key states", "Scope documentation"],
      },
      optional: {
        es: ["Shopify headless si se justifica", "Filtros", "CMS", "Automatizaciones"],
        en: ["Headless Shopify if justified", "Filters", "CMS", "Automations"],
      },
    },
    cta: {
      es: "Definir ecommerce",
      en: "Define ecommerce",
    },
  },
  {
    slug: "user-portal",
    title: {
      es: "Portal con usuarios",
      en: "User Portal",
    },
    description: {
      es: "Portal privado inicial con registro, perfiles, roles basicos y gestion principal.",
      en: "Initial private portal with registration, profiles, basic roles and core management.",
    },
    category: {
      es: "Software",
      en: "Software",
    },
    idealClient: {
      es: "Negocios que necesitan usuarios, perfiles o un dashboard acotado.",
      en: "Businesses that need users, profiles or a scoped dashboard.",
    },
    problemSolved: {
      es: "Organiza acceso, informacion y operaciones simples en una herramienta privada.",
      en: "Organizes access, information and simple operations in a private tool.",
    },
    pricing: {
      cop: "Desde COP 4.800.000",
      usd: "From USD 1,500",
    },
    timeline: {
      es: "Por fases despues de diagnostico.",
      en: "Phased after diagnosis.",
    },
    revisions: {
      es: "Por hitos y criterios de aceptacion.",
      en: "By milestones and acceptance criteria.",
    },
    details: {
      what: {
        es: "Base de portal con login, perfil, dashboard y CRUD principal segun alcance.",
        en: "Portal foundation with login, profile, dashboard and primary CRUD depending on scope.",
      },
      forWhom: {
        es: "Equipos que necesitan una primera capa privada sin sistema empresarial completo.",
        en: "Teams that need a first private layer without a full enterprise system.",
      },
      includes: {
        es: ["Registro", "Login", "Perfil", "Uno o dos roles", "Dashboard", "Base de datos", "Permisos basicos"],
        en: ["Registration", "Login", "Profile", "One or two roles", "Dashboard", "Database", "Basic permissions"],
      },
      excludes: {
        es: ["Muchos roles", "Pagos", "Mensajeria", "Tiempo real", "Datos sensibles sin plan"],
        en: ["Many roles", "Payments", "Messaging", "Realtime", "Sensitive data without a plan"],
      },
      usefulWhen: {
        es: "Cuando una operacion necesita usuarios y datos, pero aun puede lanzarse acotada.",
        en: "When an operation needs users and data, but can still launch with tight scope.",
      },
      deliverables: {
        es: ["Portal inicial", "Modelo de datos base", "Flujo de usuarios", "Dashboard simple"],
        en: ["Initial portal", "Base data model", "User flow", "Simple dashboard"],
      },
      optional: {
        es: ["Roles avanzados", "Archivos", "Reportes", "Notificaciones", "Integraciones"],
        en: ["Advanced roles", "Files", "Reports", "Notifications", "Integrations"],
      },
    },
    cta: {
      es: "Planear un portal",
      en: "Plan a portal",
    },
  },
  {
    slug: "internal-tool",
    title: {
      es: "Herramienta interna",
      en: "Internal Tool",
    },
    description: {
      es: "Aplicacion operativa para inventario, reservas, clientes, procesos o reportes.",
      en: "Operational app for inventory, bookings, clients, processes or reports.",
    },
    category: {
      es: "Software",
      en: "Software",
    },
    idealClient: {
      es: "Equipos que hacen tareas manuales repetidas y necesitan ordenar operacion.",
      en: "Teams doing repeated manual tasks that need to organize operations.",
    },
    problemSolved: {
      es: "Reduce desorden operativo con una herramienta enfocada en el flujo central.",
      en: "Reduces operational disorder with a tool focused on the central flow.",
    },
    pricing: {
      cop: "Desde COP 6.500.000",
      usd: "From USD 2,000",
    },
    timeline: {
      es: "Por fases despues de mapa de proceso.",
      en: "Phased after process mapping.",
    },
    revisions: {
      es: "Por hitos y pruebas del flujo.",
      en: "By milestones and flow testing.",
    },
    details: {
      what: {
        es: "Diagnostico, dashboard, CRUD, filtros, exportacion o reportes segun prioridad.",
        en: "Diagnosis, dashboard, CRUD, filters, export or reports according to priority.",
      },
      forWhom: {
        es: "Negocios con procesos internos que ya no caben bien en chats u hojas sueltas.",
        en: "Businesses with internal processes that no longer fit well in chats or loose sheets.",
      },
      includes: {
        es: ["Mapa de proceso", "Autenticacion si aplica", "Dashboard", "CRUD", "Filtros", "Reportes basicos"],
        en: ["Process map", "Authentication if needed", "Dashboard", "CRUD", "Filters", "Basic reports"],
      },
      excludes: {
        es: ["Sistema empresarial completo", "Soporte 24/7", "Automatizaciones no definidas", "Compliance especializado"],
        en: ["Full enterprise system", "24/7 support", "Undefined automations", "Specialized compliance"],
      },
      usefulWhen: {
        es: "Cuando una herramienta pequena puede ahorrar tiempo antes de construir una plataforma grande.",
        en: "When a small tool can save time before building a large platform.",
      },
      deliverables: {
        es: ["App operativa inicial", "Flujo probado", "Base de datos", "Capacitacion"],
        en: ["Initial operational app", "Tested flow", "Database", "Training"],
      },
      optional: {
        es: ["Alertas", "Historial", "Integraciones", "Importaciones", "Permisos avanzados"],
        en: ["Alerts", "History", "Integrations", "Imports", "Advanced permissions"],
      },
    },
    cta: {
      es: "Mapear una herramienta",
      en: "Map a tool",
    },
  },
  {
    slug: "saas-mvp-base",
    title: {
      es: "SaaS MVP base",
      en: "Base SaaS MVP",
    },
    description: {
      es: "Producto digital acotado, validable y lanzable sin prometer plataforma completa desde el inicio.",
      en: "A scoped, validatable and launchable digital product without promising a full platform from day one.",
    },
    category: {
      es: "Producto",
      en: "Product",
    },
    idealClient: {
      es: "Fundadores o equipos con una idea que necesita probar valor con usuarios reales.",
      en: "Founders or teams with an idea that needs to prove value with real users.",
    },
    problemSolved: {
      es: "Convierte una idea amplia en un primer producto navegable, testeable y documentado.",
      en: "Turns a broad idea into a first navigable, testable and documented product.",
    },
    pricing: {
      cop: "Desde COP 8.500.000",
      usd: "From USD 2,700",
    },
    timeline: {
      es: "Por fases, segun MVP y riesgo tecnico.",
      en: "Phased, depending on MVP and technical risk.",
    },
    revisions: {
      es: "Por hitos con criterios de aceptacion.",
      en: "By milestones with acceptance criteria.",
    },
    details: {
      what: {
        es: "MVP con flujo central, dashboard, datos y estados clave segun alcance.",
        en: "MVP with central flow, dashboard, data and key states according to scope.",
      },
      forWhom: {
        es: "Ideas de producto que necesitan verse, probarse y explicarse antes de escalar.",
        en: "Product ideas that need to be seen, tested and explained before scaling.",
      },
      includes: {
        es: ["Alcance MVP", "Login si aplica", "Dashboard", "Flujo central", "CRUD principal", "Analitica inicial"],
        en: ["MVP scope", "Login if needed", "Dashboard", "Central flow", "Primary CRUD", "Initial analytics"],
      },
      excludes: {
        es: ["Multi-tenant complejo", "Billing", "Marketplace", "Chat", "App movil", "Alta disponibilidad"],
        en: ["Complex multi-tenant", "Billing", "Marketplace", "Chat", "Mobile app", "High availability"],
      },
      usefulWhen: {
        es: "Cuando necesitas validar y demostrar valor antes de sobreconstruir.",
        en: "When you need to validate and demonstrate value before overbuilding.",
      },
      deliverables: {
        es: ["MVP navegable", "Arquitectura inicial", "Estados clave", "Backlog de siguientes fases"],
        en: ["Navigable MVP", "Initial architecture", "Key states", "Next-phase backlog"],
      },
      optional: {
        es: ["Supabase", "APIs", "Pagos cuidadosamente acotados", "Automatizaciones", "Soporte"],
        en: ["Supabase", "APIs", "Carefully scoped payments", "Automations", "Support"],
      },
    },
    cta: {
      es: "Definir un MVP",
      en: "Define an MVP",
    },
  },
  {
    slug: "maintenance-support",
    title: {
      es: "Mantenimiento y soporte",
      en: "Maintenance and Support",
    },
    description: {
      es: "Planes mensuales con limites claros para cuidar, ajustar y evolucionar sitios o apps.",
      en: "Monthly plans with clear boundaries to care for, adjust and evolve sites or apps.",
    },
    category: {
      es: "Soporte",
      en: "Support",
    },
    idealClient: {
      es: "Clientes con una web o app publicada que necesita continuidad realista.",
      en: "Clients with a published website or app that needs realistic continuity.",
    },
    problemSolved: {
      es: "Evita que el sitio quede abandonado despues del lanzamiento.",
      en: "Prevents the site from being abandoned after launch.",
    },
    pricing: {
      cop: "Desde COP 60.000 / mes",
      usd: "From USD 15 / month",
    },
    timeline: {
      es: "Mensual, segun plan.",
      en: "Monthly, depending on plan.",
    },
    revisions: {
      es: "Solicitudes limitadas por plan; no acumulables.",
      en: "Requests limited by plan; not cumulative.",
    },
    details: {
      what: {
        es: "Revisiones, cambios pequenos, reportes y soporte definidos por nivel.",
        en: "Reviews, small changes, reports and support defined by tier.",
      },
      forWhom: {
        es: "Negocios que quieren mantener su presencia activa sin soporte ilimitado.",
        en: "Businesses that want to keep their presence active without unlimited support.",
      },
      includes: {
        es: ["Revision basica", "Cambios pequenos segun plan", "Soporte por correo", "Informe si aplica"],
        en: ["Basic review", "Small changes by plan", "Email support", "Report if included"],
      },
      excludes: {
        es: ["Desarrollo ilimitado", "Emergencias 24/7", "Cambios de alcance", "Problemas de terceros no cubiertos"],
        en: ["Unlimited development", "24/7 emergencies", "Scope changes", "Uncovered third-party issues"],
      },
      usefulWhen: {
        es: "Cuando publicar no es el final, sino el inicio de cuidado y evolucion.",
        en: "When publishing is not the end, but the start of care and evolution.",
      },
      deliverables: {
        es: ["Plan mensual", "Canal de soporte", "Prioridades", "Reporte segun nivel"],
        en: ["Monthly plan", "Support channel", "Priorities", "Report by tier"],
      },
      optional: {
        es: ["Care", "Care Plus", "Growth Care", "Application Care"],
        en: ["Care", "Care Plus", "Growth Care", "Application Care"],
      },
    },
    cta: {
      es: "Planear soporte",
      en: "Plan support",
    },
  },
];

export const serviceCategories: Service[] = [
  {
    slug: "websites",
    title: { es: "Websites", en: "Websites" },
    description: {
      es: "Una web clara para dejar de perder confianza y oportunidades cuando alguien busca, compara o intenta contactar su negocio.",
      en: "A clear website for avoiding lost trust and opportunities when people search, compare or try to contact your business.",
    },
    category: { es: "Sitios web", en: "Websites" },
    idealClient: {
      es: "Negocios, profesionales, marcas personales y equipos que necesitan explicar bien lo que ofrecen.",
      en: "Businesses, professionals, personal brands and teams that need to explain their offer clearly.",
    },
    problemSolved: {
      es: "Organiza oferta, confianza y contacto en una experiencia clara y responsive.",
      en: "Organizes the offer, trust signals and contact paths in a clear responsive experience.",
    },
    pricing: { cop: "Desde COP 590.000", usd: "From USD 149" },
    timeline: { es: "Desde 3 días hábiles, según alcance y contenido.", en: "From 3 business days, depending on scope and content." },
    revisions: { es: "Entre 1 y 2 rondas según la solución contratada.", en: "Between 1 and 2 rounds depending on the selected solution." },
    details: {
      what: { es: "Desde Lynx Launch hasta portafolios, webs corporativas y sitios para profesionales.", en: "From Lynx Launch to portfolios, business websites and sites for professionals." },
      forWhom: { es: "Profesionales, negocios locales, marcas personales y empresas de servicios.", en: "Professionals, local businesses, personal brands and service companies." },
      includes: { es: ["Arquitectura de contenido", "Diseño responsive", "CTA y contacto", "SEO técnico esencial", "Publicación"], en: ["Content architecture", "Responsive design", "CTA and contact", "Essential technical SEO", "Publishing"] },
      excludes: { es: ["Costos de dominio y correo", "Fotografía o video", "Integraciones no definidas"], en: ["Domain and email costs", "Photography or video", "Undefined integrations"] },
      usefulWhen: { es: "Cuando su negocio necesita una web propia para explicar, demostrar y convertir.", en: "When your business needs an owned website to explain, prove and convert." },
      deliverables: { es: ["Sitio publicado", "Componentes responsive", "Metadata", "Guía básica de uso"], en: ["Published website", "Responsive components", "Metadata", "Basic usage guide"] },
      optional: { es: ["Segundo idioma", "CMS o blog", "Agenda", "Analítica", "Copy especializado", "Mantenimiento"], en: ["Second language", "CMS or blog", "Booking", "Analytics", "Specialized copy", "Maintenance"] },
    },
    cta: { es: "Planear un website", en: "Plan a website" },
    relatedProjects: { es: ["Nido Canino", "Áureo Asesoría"], en: ["Nido Canino", "Áureo Asesoría"] },
  },
  {
    slug: "ecommerce",
    title: { es: "Ecommerce", en: "Ecommerce" },
    description: { es: "Una tienda que ayuda a encontrar, entender y comprar sus productos sin fricción innecesaria.", en: "A store that helps people find, understand and buy your products without unnecessary friction." },
    category: { es: "Comercio digital", en: "Digital commerce" },
    idealClient: { es: "Marcas con productos listos para vender o catálogos que necesitan una mejor experiencia.", en: "Brands with products ready to sell or catalogs that need a better experience." },
    problemSolved: { es: "Conecta producto, contenido y compra sin separar la identidad de la operación comercial.", en: "Connects product, content and purchase without separating brand identity from commerce." },
    pricing: { cop: "Desde COP 3.800.000", usd: "From USD 1,200" },
    timeline: { es: "Desde 3 semanas, según catálogo e integraciones.", en: "From 3 weeks, depending on catalog and integrations." },
    revisions: { es: "2 rondas o revisiones por hitos en proyectos personalizados.", en: "2 rounds or milestone reviews for custom projects." },
    details: {
      what: { es: "Shopify Starter, tiendas online, catálogos editoriales y ecommerce personalizado.", en: "Shopify Starter, online stores, editorial catalogs and custom ecommerce." },
      forWhom: { es: "Marcas de producto, comercios y negocios con inventario listo para publicar.", en: "Product brands, retailers and businesses with inventory ready to publish." },
      includes: { es: ["Catálogo y colecciones", "Experiencia de producto", "Carrito y pagos", "Responsive", "Analítica inicial"], en: ["Catalog and collections", "Product experience", "Cart and payments", "Responsive design", "Initial analytics"] },
      excludes: { es: ["Plan Shopify y comisiones", "ERP", "Inventario empresarial", "Integraciones no diagnosticadas"], en: ["Shopify plan and fees", "ERP", "Enterprise inventory", "Undiagnosed integrations"] },
      usefulWhen: { es: "Cuando vender y contar bien el valor del producto deben ocurrir en el mismo sitio.", en: "When selling and communicating product value need to happen in the same place." },
      deliverables: { es: ["Tienda o catálogo", "Carga inicial acordada", "Flujo de compra", "Capacitación básica"], en: ["Store or catalog", "Agreed initial upload", "Purchase flow", "Basic training"] },
      optional: { es: ["Contenido editorial", "Filtros", "Donaciones", "Newsletter", "Automatizaciones", "Shopify headless"], en: ["Editorial content", "Filters", "Donations", "Newsletter", "Automations", "Headless Shopify"] },
    },
    cta: { es: "Definir una tienda", en: "Define a store" },
    relatedProjects: { es: ["Tasara", "Luna Vera"], en: ["Tasara", "Luna Vera"] },
  },
  {
    slug: "business-systems",
    title: { es: "Business Systems", en: "Business Systems" },
    description: { es: "Conecte su web con clientes, empleados, CRM, agenda, ventas y procesos para dejar de operar entre herramientas aisladas.", en: "Connect your website with clients, employees, CRM, schedules, sales and processes instead of operating across isolated tools." },
    category: { es: "Operación digital", en: "Digital operations" },
    idealClient: { es: "Negocios que ya venden o prestan servicios, pero operan entre hojas, chats y herramientas desconectadas.", en: "Businesses already selling products or services while operating across sheets, chats and disconnected tools." },
    problemSolved: { es: "Convierte procesos dispersos en un entorno modular con visibilidad, responsables y seguimiento.", en: "Turns scattered processes into a modular environment with visibility, ownership and follow-up." },
    pricing: { cop: "Por alcance y fases", usd: "Phased custom scope" },
    timeline: { es: "Por fases, después de mapear operación, riesgos y prioridades.", en: "Phased, after mapping operations, risks and priorities." },
    revisions: { es: "Por hitos y criterios de aceptación.", en: "By milestones and acceptance criteria." },
    details: {
      what: { es: "Una capa operativa que puede funcionar por separado o integrarse en la web del negocio con portales, CRM, roles, agenda, ventas y flujos internos.", en: "An operations layer that can run separately or integrate into the business website through portals, CRM, roles, scheduling, sales and internal workflows." },
      forWhom: { es: "Equipos que necesitan ordenar la operación sin adoptar de entrada una plataforma empresarial sobredimensionada.", en: "Teams that need to organize operations without adopting an oversized enterprise platform from day one." },
      includes: { es: ["Mapa operativo", "Arquitectura modular", "Roles si aplican", "Panel central", "Flujos prioritarios"], en: ["Operations map", "Modular architecture", "Roles when needed", "Central dashboard", "Priority workflows"] },
      excludes: { es: ["ERP completo", "Compliance especializado", "Soporte 24/7", "Funciones no validadas"], en: ["Full ERP", "Specialized compliance", "24/7 support", "Unvalidated features"] },
      usefulWhen: { es: "Cuando la web ya no debe ser solo informativa y necesita ofrecer servicios a clientes o empleados mientras conecta la operación interna.", en: "When the website needs to do more than inform and should offer services to clients or employees while connecting internal operations." },
      deliverables: { es: ["Prototipo operativo", "Módulos acordados", "Modelo de datos si aplica", "Backlog por fases"], en: ["Operational prototype", "Agreed modules", "Data model when needed", "Phased backlog"] },
      optional: { es: ["Automatizaciones", "Integraciones", "Importación", "Alertas", "Analítica"], en: ["Automations", "Integrations", "Imports", "Alerts", "Analytics"] },
    },
    cta: { es: "Mapear la operación", en: "Map the operation" },
    relatedProjects: { es: ["Lynx Business OS", "BrewFlow", "PulseDesk"], en: ["Lynx Business OS", "BrewFlow", "PulseDesk"] },
  },
  {
    slug: "web-apps",
    title: { es: "Web Apps", en: "Web Apps" },
    description: { es: "Convierta una tarea repetitiva o confusa en una herramienta enfocada que ahorre tiempo y facilite decisiones.", en: "Turn a repetitive or confusing task into a focused tool that saves time and supports decisions." },
    category: { es: "Aplicaciones web", en: "Web applications" },
    idealClient: { es: "Equipos que manejan procesos repetidos entre hojas, chats y herramientas desconectadas.", en: "Teams running repeatable processes across sheets, chats and disconnected tools." },
    problemSolved: { es: "Reúne el flujo operativo central en una herramienta enfocada y fácil de consultar.", en: "Brings the core operational workflow into one focused, easy-to-read tool." },
    pricing: { cop: "Desde COP 4.800.000", usd: "From USD 1,500" },
    timeline: { es: "Por fases, después de mapear el proceso principal.", en: "Phased, after mapping the primary process." },
    revisions: { es: "Por hitos y criterios de aceptación.", en: "By milestones and acceptance criteria." },
    details: {
      what: { es: "Portales, dashboards, inventarios, reservas y sistemas de gestión interna.", en: "Portals, dashboards, inventory, booking and internal management systems." },
      forWhom: { es: "Negocios que necesitan usuarios, datos y una operación más ordenada.", en: "Businesses that need users, data and a more organized operation." },
      includes: { es: ["Mapa del proceso", "Login si aplica", "Dashboard", "Gestión de datos", "Filtros y reportes básicos"], en: ["Process map", "Login when needed", "Dashboard", "Data management", "Filters and basic reports"] },
      excludes: { es: ["Sistema empresarial completo", "Soporte 24/7", "Compliance especializado", "Automatizaciones no definidas"], en: ["Full enterprise system", "24/7 support", "Specialized compliance", "Undefined automations"] },
      usefulWhen: { es: "Cuando una herramienta enfocada puede reducir tareas manuales y mejorar visibilidad.", en: "When a focused tool can reduce manual work and improve visibility." },
      deliverables: { es: ["App operativa", "Modelo de datos", "Flujo probado", "Documentación y capacitación"], en: ["Operational app", "Data model", "Tested flow", "Documentation and training"] },
      optional: { es: ["Roles", "Archivos", "Alertas", "API", "Importaciones", "Automatizaciones"], en: ["Roles", "Files", "Alerts", "API", "Imports", "Automations"] },
    },
    cta: { es: "Mapear una aplicacion", en: "Map an application" },
    relatedProjects: { es: ["Life XP", "Commentra", "QR Studio"], en: ["Life XP", "Commentra", "QR Studio"] },
  },
  {
    slug: "digital-products",
    title: { es: "Productos digitales", en: "Digital Products" },
    description: { es: "Lleve una idea amplia a una primera versión útil que pueda probarse antes de invertir en una plataforma completa.", en: "Take a broad idea into a useful first version that can be tested before investing in a complete platform." },
    category: { es: "Producto", en: "Product" },
    idealClient: { es: "Fundadores y equipos que necesitan convertir una idea amplia en una primera versión útil.", en: "Founders and teams that need to turn a broad idea into a useful first version." },
    problemSolved: { es: "Define y construye el núcleo del producto antes de invertir en una plataforma completa.", en: "Defines and builds the product core before investing in a complete platform." },
    pricing: { cop: "Desde COP 8.500.000", usd: "From USD 2,700" },
    timeline: { es: "Por fases, según el MVP y el riesgo técnico.", en: "Phased, depending on MVP scope and technical risk." },
    revisions: { es: "Por hitos con criterios de aceptación.", en: "By milestones with acceptance criteria." },
    details: {
      what: { es: "SaaS MVP, plataformas de suscripción, sistemas personalizados y experiencias digitales complejas.", en: "SaaS MVPs, subscription platforms, custom systems and complex digital experiences." },
      forWhom: { es: "Ideas de producto que necesitan verse, probarse y explicarse antes de escalar.", en: "Product ideas that need to be seen, tested and explained before scaling." },
      includes: { es: ["Alcance MVP", "Arquitectura inicial", "Usuarios si aplica", "Flujo central", "Datos y estados clave"], en: ["MVP scope", "Initial architecture", "Users when needed", "Core flow", "Data and key states"] },
      excludes: { es: ["Plataforma completa desde el inicio", "Alta disponibilidad", "App móvil nativa", "Funciones fuera del MVP"], en: ["Full platform from day one", "High availability", "Native mobile app", "Features outside the MVP"] },
      usefulWhen: { es: "Cuando el objetivo es validar valor y operación con una versión inicial seria.", en: "When the goal is to validate value and operation with a serious first version." },
      deliverables: { es: ["MVP navegable", "Estados principales", "Base de datos si aplica", "Backlog de siguientes fases"], en: ["Navigable MVP", "Primary states", "Database when needed", "Backlog for later phases"] },
      optional: { es: ["Pagos", "Suscripciones", "APIs", "Automatizaciones", "Analítica", "Soporte y evolución"], en: ["Payments", "Subscriptions", "APIs", "Automations", "Analytics", "Support and growth"] },
    },
    cta: { es: "Definir un producto", en: "Define a product" },
    relatedProjects: { es: ["ASTROPUNK", "Lynx Business OS"], en: ["ASTROPUNK", "Lynx Business OS"] },
  },
  {
    slug: "gaming-experiences",
    title: { es: "Gaming e interfaces interactivas", en: "Gaming & Interactive Interfaces" },
    description: { es: "Transforme mecánicas, progreso y estados complejos en una experiencia de juego clara, responsive y con personalidad.", en: "Turn mechanics, progression and complex states into a clear, responsive game experience with personality." },
    category: { es: "Experiencias interactivas", en: "Interactive experiences" },
    idealClient: { es: "Equipos creativos, productos de entretenimiento y experiencias digitales que necesitan una UI con personalidad.", en: "Creative teams, entertainment products and digital experiences needing a distinctive UI." },
    problemSolved: { es: "Organiza sistemas, progreso e interacción sin sacrificar legibilidad ni respuesta.", en: "Organizes systems, progression and interaction without sacrificing legibility or feedback." },
    pricing: { cop: "Por propuesta", usd: "Custom proposal" },
    timeline: { es: "Según mecánicas, contenido y complejidad técnica.", en: "Based on mechanics, content and technical complexity." },
    revisions: { es: "Por hitos y pruebas de interacción.", en: "By milestones and interaction testing." },
    details: {
      what: { es: "Interfaces de juego, herramientas RPG, sistemas de progresión y experiencias web interactivas.", en: "Game interfaces, RPG tools, progression systems and interactive web experiences." },
      forWhom: { es: "Productos que necesitan unir dirección visual, estado, respuesta y comportamiento responsive.", en: "Products that need to unite visual direction, state, feedback and responsive behavior." },
      includes: { es: ["Arquitectura de interacción", "UI responsive", "Estados y feedback", "Prototipo navegable", "Pruebas de controles"], en: ["Interaction architecture", "Responsive UI", "States and feedback", "Navigable prototype", "Control testing"] },
      excludes: { es: ["Producción AAA", "Arte 3D completo", "Servidores masivos", "Economías no definidas"], en: ["AAA production", "Full 3D art", "Massive servers", "Undefined economies"] },
      usefulWhen: { es: "Cuando el comportamiento es parte central del producto y no un efecto decorativo.", en: "When behavior is central to the product rather than a decorative effect." },
      deliverables: { es: ["Sistema de UI", "Flujo interactivo", "Estados clave", "Responsive", "Documentación"], en: ["UI system", "Interactive flow", "Key states", "Responsive behavior", "Documentation"] },
      optional: { es: ["Persistencia", "Perfiles", "Cloud save", "Audio", "Animación avanzada"], en: ["Persistence", "Profiles", "Cloud save", "Audio", "Advanced animation"] },
    },
    cta: { es: "Definir la experiencia", en: "Define the experience" },
    relatedProjects: { es: ["ASTROPUNK", "Neon Dice", "Nebula Forge"], en: ["ASTROPUNK", "Neon Dice", "Nebula Forge"] },
  },
];

export const serviceModules: Localized<string[]> = {
  es: ["Segundo idioma", "CMS", "Blog", "Agenda", "Pagos", "Usuarios", "Roles", "Dashboard", "API", "Automatizaciones", "Email", "Analítica", "SEO", "Mantenimiento"],
  en: ["Second language", "CMS", "Blog", "Booking", "Payments", "Users", "Roles", "Dashboard", "API", "Automations", "Email", "Analytics", "SEO", "Maintenance"],
};
