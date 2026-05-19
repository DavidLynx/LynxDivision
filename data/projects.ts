import type { Localized, ProjectStatus } from "./locales";

export type ProjectGroup = "web-app" | "website";

export type Project = {
  slug: string;
  title: string;
  group: ProjectGroup;
  category: Localized<string[]>;
  status: ProjectStatus;
  description: Localized;
  impact: Localized;
  story: Localized;
  tags: Localized<string[]>;
  accent: string;
  logoSrc: string | null;
  logoAlt: string | null;
  coverImage: string | null;
  previewImage: string | null;
  galleryImages: string[];
  mobileImage: string | null;
  imageAlt: Localized | null;
  liveUrl: string | null;
  repoUrl: string | null;
  featured: boolean;
  comingSoon: boolean;
  caseStudyReady: boolean;
};

export const projects: Project[] = [
  {
    slug: "life-xp",
    title: "Life XP",
    group: "web-app",
    category: {
      es: ["Web App", "Productividad gamificada", "Habitos / ciclos"],
      en: ["Web App", "Gamified Productivity", "Habit / Cycle Tracking"],
    },
    status: "prototype",
    description: {
      es: "Una app de habitos y ciclos que convierte progreso personal en una experiencia visual, gamificada y facil de leer.",
      en: "A habit and cycle app that turns personal progress into a visual, gamified, easy-to-read experience.",
    },
    impact: {
      es: "Gamified UX, sistemas de habitos, onboarding y logica de dashboard personal.",
      en: "Gamified UX, habit systems, onboarding, and personal dashboard logic.",
    },
    story: {
      es: "Demuestra como progreso, rutina y estado personal pueden convertirse en una interfaz de producto con energia de juego sin perder claridad.",
      en: "Shows how progress, routine, and personal state can become a product interface with game energy without losing clarity.",
    },
    tags: {
      es: ["Producto", "Gamificacion", "UX personal"],
      en: ["Product", "Gamification", "Personal UX"],
    },
    accent: "#b7ff7a",
    logoSrc: "/assets/logos/life-xp/lifexp_app_icon.svg",
    logoAlt: "Life XP app icon",
    coverImage: "/assets/projects/lifexp.png",
    previewImage: "/assets/projects/lifexp.png",
    galleryImages: ["/assets/projects/lifexp.png"],
    mobileImage: null,
    imageAlt: {
      es: "Captura de la interfaz de Life XP con progreso gamificado.",
      en: "Screenshot of the Life XP interface with gamified progress.",
    },
    liveUrl: "https://livexp.vercel.app/",
    repoUrl: "https://github.com/DavidLynx/lifexp",
    featured: true,
    comingSoon: false,
    caseStudyReady: false,
  },
  {
    slug: "neon-dice",
    title: "Neon Dice",
    group: "web-app",
    category: {
      es: ["Web App", "Herramienta RPG", "Utilidad de juego"],
      en: ["Web App", "RPG Tool", "Game Utility"],
    },
    status: "prototype",
    description: {
      es: "Un lanzador de dados RPG con perfil local, historial de tiradas e interacciones pensadas para sesiones de juego.",
      en: "An RPG dice roller with local profiles, roll history, and interaction patterns designed for game sessions.",
    },
    impact: {
      es: "Utilidad interactiva, UI enfocada en juego, estado local y experiencia ludica.",
      en: "Interactive utility, game-focused UI, local state, and playful product experience.",
    },
    story: {
      es: "Prueba una utilidad con logica de sesion, almacenamiento local e interacciones pensadas para una mesa de juego.",
      en: "Proves a utility with session logic, local storage, and interactions designed around a game table.",
    },
    tags: {
      es: ["RPG", "Interaccion", "Local UI"],
      en: ["RPG", "Interaction", "Local UI"],
    },
    accent: "#8b5cf6",
    logoSrc: "/assets/logos/neon-dice/neon-dice-icon-clean.svg",
    logoAlt: "Neon Dice icon",
    coverImage: "/assets/projects/neon-dice.png",
    previewImage: "/assets/projects/neon-dice.png",
    galleryImages: ["/assets/projects/neon-dice.png"],
    mobileImage: null,
    imageAlt: {
      es: "Captura de Neon Dice con interfaz para tiradas de dados RPG.",
      en: "Screenshot of Neon Dice with an RPG dice rolling interface.",
    },
    liveUrl: "https://neon-dice-rpg.vercel.app/",
    repoUrl: "https://github.com/DavidLynx/neon-dice",
    featured: true,
    comingSoon: false,
    caseStudyReady: false,
  },
  {
    slug: "qr-studio-generator",
    title: "QR Studio Generator",
    group: "web-app",
    category: {
      es: ["Web App", "Herramienta utilitaria", "Herramienta de negocio"],
      en: ["Web App", "Utility Tool", "Business Tool"],
    },
    status: "prototype",
    description: {
      es: "Una herramienta QR para crear, personalizar y exportar piezas simples que sirven en contextos de negocio y marca.",
      en: "A QR tool for creating, customizing, and exporting simple assets that work for business and brand contexts.",
    },
    impact: {
      es: "Herramienta utilitaria, flujo de exportacion e interaccion lista para negocio.",
      en: "Utility tool, export flow, and business-ready interaction.",
    },
    story: {
      es: "Convierte una tarea simple en un flujo claro para crear, ajustar y compartir activos digitales utiles.",
      en: "Turns a simple task into a clear flow for creating, adjusting, and sharing useful digital assets.",
    },
    tags: {
      es: ["QR", "Exportacion", "Negocios"],
      en: ["QR", "Export", "Business"],
    },
    accent: "#67e8f9",
    logoSrc: "/assets/logos/qr-studio/icon.svg",
    logoAlt: "QR Studio mark",
    coverImage: "/assets/projects/QR.png",
    previewImage: "/assets/projects/QR.png",
    galleryImages: ["/assets/projects/QR.png"],
    mobileImage: null,
    imageAlt: {
      es: "Captura de QR Studio Generator con una herramienta de generacion QR.",
      en: "Screenshot of QR Studio Generator with a QR generation tool.",
    },
    liveUrl: "https://qrstudio-generator.vercel.app/",
    repoUrl: null,
    featured: true,
    comingSoon: false,
    caseStudyReady: false,
  },
  {
    slug: "commentra",
    title: "Commentra",
    group: "web-app",
    category: {
      es: ["Web App", "Herramienta para creadores", "Contenido social"],
      en: ["Web App", "Creator Tool", "Social Content Utility"],
    },
    status: "prototype",
    description: {
      es: "Una utilidad de comentarios y contenido social para producir respuestas mas rapidas, claras y listas para publicar.",
      en: "A social comment and content utility for producing faster, clearer, platform-ready responses.",
    },
    impact: {
      es: "Workflow de contenido, apoyo IA y utilidad social para creadores.",
      en: "Content workflow, AI support, and social utility for creators.",
    },
    story: {
      es: "Enfoca la produccion social como un sistema de respuestas claras, rapidas y adaptadas al contexto del creador.",
      en: "Frames social production as a system for clear, fast responses adapted to a creator's context.",
    },
    tags: {
      es: ["Creadores", "Contenido", "IA asistida"],
      en: ["Creators", "Content", "AI-assisted"],
    },
    accent: "#f9a8d4",
    logoSrc: "/assets/logos/commentra/icon.svg",
    logoAlt: "Commentra logo",
    coverImage: "/assets/projects/commentra.png",
    previewImage: "/assets/projects/commentra.png",
    galleryImages: ["/assets/projects/commentra.png"],
    mobileImage: null,
    imageAlt: {
      es: "Captura de Commentra con una interfaz de generacion de comentarios.",
      en: "Screenshot of Commentra with a comment generation interface.",
    },
    liveUrl: "https://comentra.vercel.app/es",
    repoUrl: null,
    featured: false,
    comingSoon: false,
    caseStudyReady: false,
  },
  {
    slug: "sales-radar",
    title: "Sales Radar",
    group: "website",
    category: {
      es: ["Web App", "Herramienta comercial", "Concepto de prospeccion"],
      en: ["Web App", "Business Tool", "Prospecting Concept"],
    },
    status: "concept",
    description: {
      es: "Un concepto de herramienta comercial para leer oportunidades, organizar auditorias y priorizar señales de prospeccion.",
      en: "A sales workflow concept for reading opportunities, organizing audits, and prioritizing prospecting signals.",
    },
    impact: {
      es: "Dashboard comercial, prospeccion, lectura rapida y señales de oportunidad.",
      en: "Business dashboard, prospecting, fast reading, and opportunity signals.",
    },
    story: {
      es: "Explora como una herramienta comercial puede ordenar señales, auditorias y oportunidades sin fingir ser un CRM completo.",
      en: "Explores how a business tool can organize signals, audits, and opportunities without pretending to be a full CRM.",
    },
    tags: {
      es: ["Ventas", "Auditorias", "Workflow"],
      en: ["Sales", "Audits", "Workflow"],
    },
    accent: "#facc15",
    logoSrc: "/assets/logos/sales-radar/sales-radar-icon-transparent.svg",
    logoAlt: "Sales Radar icon",
    coverImage: "/assets/projects/sales-radar.png",
    previewImage: "/assets/projects/sales-radar.png",
    galleryImages: ["/assets/projects/sales-radar.png"],
    mobileImage: null,
    imageAlt: {
      es: "Captura de Sales Radar con un dashboard comercial conceptual.",
      en: "Screenshot of Sales Radar with a conceptual business dashboard.",
    },
    liveUrl: "https://sales-radars.vercel.app/",
    repoUrl: null,
    featured: false,
    comingSoon: false,
    caseStudyReady: false,
  },
  {
    slug: "dark-wallet",
    title: "Dark Wallet",
    group: "web-app",
    category: {
      es: ["Experimento visual", "Interfaz ficticia", "UI tipo juego"],
      en: ["Visual Experiment", "Fictional Product UI", "Game-like Interface"],
    },
    status: "concept",
    description: {
      es: "Un experimento de interfaz ficticia que explora atmosfera, UI modular y lenguaje visual inspirado en productos digitales de ficcion.",
      en: "A fictional interface experiment exploring atmosphere, modular UI, and the visual language of imagined digital products.",
    },
    impact: {
      es: "Interfaz ficticia, UI atmosferica, worldbuilding visual y producto conceptual.",
      en: "Fictional interface, atmospheric UI, visual worldbuilding, and concept product.",
    },
    story: {
      es: "Un laboratorio visual para probar atmosfera, jerarquia y lenguaje de producto ficticio sin presentarlo como servicio financiero real.",
      en: "A visual lab for testing atmosphere, hierarchy, and fictional product language without presenting it as a real financial service.",
    },
    tags: {
      es: ["Ficticio", "Atmosfera", "UI modular"],
      en: ["Fictional", "Atmosphere", "Modular UI"],
    },
    accent: "#38bdf8",
    logoSrc: "/assets/logos/dark-wallet/dark-wallet-favicon.svg",
    logoAlt: "Dark Wallet fictional interface mark",
    coverImage: "/assets/projects/dark-wallet.png",
    previewImage: "/assets/projects/dark-wallet.png",
    galleryImages: ["/assets/projects/dark-wallet.png"],
    mobileImage: null,
    imageAlt: {
      es: "Captura de Dark Wallet como experimento visual de interfaz ficticia.",
      en: "Screenshot of Dark Wallet as a fictional interface visual experiment.",
    },
    liveUrl: "https://darkwallet.vercel.app/",
    repoUrl: null,
    featured: false,
    comingSoon: false,
    caseStudyReady: false,
  },
  {
    slug: "nido-canino",
    title: "Nido Canino",
    group: "website",
    category: {
      es: ["Sitio web", "Cuidado canino", "Confianza local"],
      en: ["Business Website", "Pet Care", "Local Business Trust"],
    },
    status: "needs-polish",
    description: {
      es: "Un sitio de cuidado canino enfocado en confianza, servicios claros, estructura local y una experiencia tranquila para decidir.",
      en: "A pet care website focused on trust, clear services, local structure, and a calm decision-making experience.",
    },
    impact: {
      es: "Sitio de negocio, confianza, claridad de servicios y posicionamiento local.",
      en: "Business website, trust-building, service clarity, and local brand positioning.",
    },
    story: {
      es: "Muestra como una marca local puede ganar estructura con servicios claros, tono confiable y navegacion tranquila.",
      en: "Shows how a local brand can gain structure through clear services, a trusted tone, and calm navigation.",
    },
    tags: {
      es: ["Negocio local", "Servicios", "Bienestar"],
      en: ["Local business", "Services", "Wellbeing"],
    },
    accent: "#f0c27b",
    logoSrc: "/assets/logos/nido-canino/logo-icon.png",
    logoAlt: "Nido Canino logo icon",
    coverImage: "/assets/projects/nido-canino.png",
    previewImage: "/assets/projects/nido-canino.png",
    galleryImages: ["/assets/projects/nido-canino.png"],
    mobileImage: null,
    imageAlt: {
      es: "Captura del sitio Nido Canino con una presentacion de servicios de cuidado.",
      en: "Screenshot of the Nido Canino site with pet care service presentation.",
    },
    liveUrl: "https://nido-canino.vercel.app/",
    repoUrl: null,
    featured: false,
    comingSoon: false,
    caseStudyReady: false,
  },
  {
    slug: "tasarasas",
    title: "Tasarasas",
    group: "website",
    category: {
      es: ["Sitio web", "Marca", "Proyecto de negocio"],
      en: ["Website", "Brand", "Business Website"],
    },
    status: "in-progress",
    description: {
      es: "Una identidad textil y sitio de marca en revision, con potencial para un lenguaje modular, editorial y adaptable.",
      en: "A textile identity and brand site in review, with potential for a modular, editorial, adaptable language.",
    },
    impact: {
      es: "Identidad textil, simbolo adaptable, direccion editorial y sistema modular de marca.",
      en: "Textile identity, adaptable symbol, editorial direction, and modular brand system.",
    },
    story: {
      es: "Apunta a una presencia de marca con textura editorial, simbolo adaptable y lenguaje flexible para producto.",
      en: "Points toward a brand presence with editorial texture, an adaptable symbol, and flexible product language.",
    },
    tags: {
      es: ["Marca", "Web", "Revision"],
      en: ["Brand", "Web", "Review"],
    },
    accent: "#fb7185",
    logoSrc: "/assets/logos/tasarasas/favicon.ico",
    logoAlt: "Tasarasas textile symbol",
    coverImage: "/assets/projects/tasara.png",
    previewImage: "/assets/projects/tasara.png",
    galleryImages: ["/assets/projects/tasara.png"],
    mobileImage: null,
    imageAlt: {
      es: "Captura de Tasarasas con una direccion visual textil y editorial.",
      en: "Screenshot of Tasarasas with textile and editorial visual direction.",
    },
    liveUrl: "https://tasarasas.vercel.app/",
    repoUrl: null,
    featured: false,
    comingSoon: false,
    caseStudyReady: false,
  },
  {
    slug: "divinitas",
    title: "Divinitas",
    group: "website",
    category: {
      es: ["Catalogo interactivo", "Moda", "Storytelling de producto"],
      en: ["Interactive Catalog", "Fashion", "Product Storytelling"],
    },
    status: "coming-soon",
    description: {
      es: "Un futuro catalogo interactivo para moda, zapatos y narrativa de producto conectada con historias de rescate animal.",
      en: "A future interactive catalog for fashion, shoes, and product storytelling connected to pet rescue narratives.",
    },
    impact: {
      es: "Plantea catalogo, moda y narrativa como una experiencia de exploracion.",
      en: "Frames catalog, fashion, and storytelling as an exploratory experience.",
    },
    story: {
      es: "Reservado para convertir catalogo, moda y narrativa de producto en una experiencia mas interactiva cuando el material este listo.",
      en: "Reserved for turning catalog, fashion, and product storytelling into a more interactive experience once the material is ready.",
    },
    tags: {
      es: ["Catalogo", "Moda", "Narrativa"],
      en: ["Catalog", "Fashion", "Storytelling"],
    },
    accent: "#f5d0fe",
    logoSrc: null,
    logoAlt: null,
    coverImage: null,
    previewImage: null,
    galleryImages: [],
    mobileImage: null,
    imageAlt: null,
    liveUrl: null,
    repoUrl: null,
    featured: false,
    comingSoon: true,
    caseStudyReady: false,
  },
  {
    slug: "heliox-xp",
    title: "Heliox XP",
    group: "web-app",
    category: {
      es: ["Web App", "Idle game", "Proximamente"],
      en: ["Web App", "Idle Game Concept", "Coming Soon"],
    },
    status: "coming-soon",
    description: {
      es: "Un futuro concepto de idle game y aplicacion interactiva centrada en progresion, construccion visual de mundo e interfaz con logica de juego.",
      en: "A future idle game and interactive app concept exploring progression systems, visual worldbuilding, and game-like product UI.",
    },
    impact: {
      es: "Prepara terreno para sistemas de progresion y UI experimental.",
      en: "Prepares ground for progression systems and experimental UI.",
    },
    story: {
      es: "Un espacio futuro para explorar loops de progresion, mundo visual y producto interactivo con logica de juego.",
      en: "A future space for exploring progression loops, visual worldbuilding, and interactive products with game logic.",
    },
    tags: {
      es: ["Progresion", "Concepto", "Interaccion"],
      en: ["Progression", "Concept", "Interaction"],
    },
    accent: "#fdba74",
    logoSrc: null,
    logoAlt: null,
    coverImage: null,
    previewImage: null,
    galleryImages: [],
    mobileImage: null,
    imageAlt: null,
    liveUrl: null,
    repoUrl: null,
    featured: false,
    comingSoon: true,
    caseStudyReady: false,
  },
  {
    slug: "my-astrology-app",
    title: "My Astrology App",
    group: "web-app",
    category: {
      es: ["API App", "Lifestyle", "Proximamente"],
      en: ["API App", "Lifestyle Tool", "Coming Soon"],
    },
    status: "coming-soon",
    description: {
      es: "Un futuro concepto de aplicacion de astrologia y estilo de vida basada en APIs, pensada como experiencia reflexiva y de entretenimiento.",
      en: "A future API-based astrology and lifestyle app concept designed as a reflective and entertainment experience.",
    },
    impact: {
      es: "Concepto basado en API, experiencia lifestyle personalizada y UI reflexiva.",
      en: "API-based concept, personalized lifestyle experience, and reflective UI.",
    },
    story: {
      es: "Plantea una experiencia personalizada de entretenimiento y reflexion, con cuidado de no prometer decisiones deterministas.",
      en: "Frames a personalized entertainment and reflection experience while avoiding deterministic claims.",
    },
    tags: {
      es: ["Lifestyle", "API", "Reflexion"],
      en: ["Lifestyle", "API", "Reflection"],
    },
    accent: "#c4b5fd",
    logoSrc: "/assets/logos/my-astrology-app/logo.svg",
    logoAlt: "My Astrology App logo",
    coverImage: "/assets/projects/astrology.png",
    previewImage: "/assets/projects/astrology.png",
    galleryImages: ["/assets/projects/astrology.png"],
    mobileImage: null,
    imageAlt: {
      es: "Captura de My Astrology App con una interfaz de astrologia y estilo de vida.",
      en: "Screenshot of My Astrology App with an astrology and lifestyle interface.",
    },
    liveUrl: "https://my-astrology-app.vercel.app/",
    repoUrl: null,
    featured: false,
    comingSoon: true,
    caseStudyReady: false,
  },
  {
    slug: "placeholder-website-1",
    title: "Placeholder Website 1",
    group: "website",
    category: {
      es: ["Concepto", "Sitio demostrativo", "Proximamente"],
      en: ["Concept", "Demo Website", "Coming Soon"],
    },
    status: "coming-soon",
    description: {
      es: "Un futuro concepto de sitio demostrativo para representar una categoria de servicio aun no cubierta por proyectos reales.",
      en: "A future demo website concept for representing a service category not yet covered by real projects.",
    },
    impact: {
      es: "Espacio reservado para mostrar otra necesidad web sin inventar resultados.",
      en: "Reserved space to show another web need without inventing results.",
    },
    story: {
      es: "Marcador temporal para futuras piezas reales, manteniendo el portafolio honesto mientras crece.",
      en: "A temporary marker for future real pieces, keeping the portfolio honest while it grows.",
    },
    tags: {
      es: ["Demo", "Servicio", "Futuro"],
      en: ["Demo", "Service", "Future"],
    },
    accent: "#d6d3d1",
    logoSrc: null,
    logoAlt: null,
    coverImage: null,
    previewImage: null,
    galleryImages: [],
    mobileImage: null,
    imageAlt: null,
    liveUrl: null,
    repoUrl: null,
    featured: false,
    comingSoon: true,
    caseStudyReady: false,
  },
  {
    slug: "placeholder-website-2",
    title: "Placeholder Website 2",
    group: "website",
    category: {
      es: ["Concepto", "Sitio demostrativo", "Proximamente"],
      en: ["Concept", "Demo Website", "Coming Soon"],
    },
    status: "coming-soon",
    description: {
      es: "Un segundo concepto de sitio demostrativo para ampliar el rango visual y comercial del portafolio.",
      en: "A second demo website concept for expanding the visual and commercial range of the portfolio.",
    },
    impact: {
      es: "Mantiene abierto el rango comercial para futuras piezas reales.",
      en: "Keeps commercial range open for future real work.",
    },
    story: {
      es: "Reservado para ampliar el rango comercial con un proyecto verificable en una fase posterior.",
      en: "Reserved to expand the commercial range with a verifiable project in a later phase.",
    },
    tags: {
      es: ["Demo", "Portafolio", "Futuro"],
      en: ["Demo", "Portfolio", "Future"],
    },
    accent: "#a3e635",
    logoSrc: null,
    logoAlt: null,
    coverImage: null,
    previewImage: null,
    galleryImages: [],
    mobileImage: null,
    imageAlt: null,
    liveUrl: null,
    repoUrl: null,
    featured: false,
    comingSoon: true,
    caseStudyReady: false,
  },
];
