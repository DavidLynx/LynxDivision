import type { Localized, ProjectStatus } from "./locales";

export type LogoSystem = {
  slug: string;
  name: string;
  concept: Localized;
  usage: Localized;
  relation: Localized;
  motionPotential: Localized;
  type: Localized;
  category: Localized;
  status: ProjectStatus;
  mark: string;
  logoSrc: string | null;
  markSrc: string | null;
  wordmarkSrc: string | null;
  assetAlt: string | null;
  accent: string;
  animationReady: boolean;
  // 3D logo previews are disabled until optimized GLB assets are available.
  has3d: boolean;
  model3dPath: string | null;
};

export const logoSystems: LogoSystem[] = [
  {
    slug: "lynx-division",
    name: "Lynx Division",
    concept: {
      es: "Marca de estudio web y software: vision precisa, geometria ascendente y sistema preparado para uso digital.",
      en: "Web and software studio identity: precise vision, ascending geometry and a system prepared for digital use.",
    },
    usage: {
      es: "Marca madre para sitio, propuestas, favicon, documentos y futuras piezas de estudio.",
      en: "Parent identity for site, proposals, favicon, documents and future studio pieces.",
    },
    relation: {
      es: "El isotipo combina ojo felino, Y oculta, geometria ascendente y forma central asociada a nariz felina.",
      en: "The mark combines a feline eye, hidden Y, ascending geometry and a central shape tied to a feline nose.",
    },
    motionPotential: {
      es: "Puede crecer hacia construccion tipografica y cortes editoriales.",
      en: "Can evolve into typographic construction and editorial cuts.",
    },
    type: {
      es: "Sistema de estudio",
      en: "Studio system",
    },
    category: {
      es: "Identidad editorial",
      en: "Editorial identity",
    },
    status: "in-progress",
    mark: "LV",
    logoSrc: "/assets/logos/Lynx/LYNX%20FINAL-completo.svg",
    markSrc: "/assets/logos/Lynx/LYNX%20FINAL-icon.svg",
    wordmarkSrc: "/assets/logos/Lynx/LYNX%20FINAL-woodmark.svg",
    assetAlt: "Lynx Division logo system",
    accent: "#e7d7b8",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "dark-wallet",
    name: "Dark Wallet",
    concept: {
      es: "Identidad ficticia para una interfaz experimental: simbolo cyberpunk, sistema modular y atmosfera digital controlada.",
      en: "Fictional identity for an experimental interface: cyberpunk-inspired symbol, modular system, and controlled digital atmosphere.",
    },
    usage: {
      es: "Para pantallas de producto ficticio, sellos de interfaz, iconografia y visual worldbuilding.",
      en: "For fictional product screens, interface seals, iconography, and visual worldbuilding.",
    },
    relation: {
      es: "El icono concentra la marca; el logo completo funciona como sello de interfaz.",
      en: "The icon concentrates the mark; the complete logo works as an interface seal.",
    },
    motionPotential: {
      es: "Futuro ideal para glitches breves, escaneo y revelado de simbolo.",
      en: "A good future fit for brief glitches, scanning, and symbol reveals.",
    },
    type: {
      es: "Experimento visual",
      en: "Visual experiment",
    },
    category: {
      es: "Interfaz ficticia",
      en: "Fictional interface",
    },
    status: "concept",
    mark: "DW",
    logoSrc: "/assets/logos/dark-wallet/dark-wallet-logo.svg",
    markSrc: "/assets/logos/dark-wallet/dark-wallet-favicon.svg",
    wordmarkSrc: null,
    assetAlt: "Dark Wallet fictional interface logo",
    accent: "#38bdf8",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "qr-studio-generator",
    name: "QR Studio Generator",
    concept: {
      es: "Identidad utilitaria y digital-first: mark reconocible, lectura rapida y logica de cuadricula.",
      en: "Utility-focused, digital-first identity: recognizable mark, fast reading, and grid logic.",
    },
    usage: {
      es: "Para herramienta web, favicon, exportaciones y modulos donde el simbolo debe escalar limpio.",
      en: "For web tool, favicon, exports, and modules where the symbol must scale cleanly.",
    },
    relation: {
      es: "El mark funciona arriba como icono; el wordmark sostiene lectura y contexto abajo.",
      en: "The mark works above as icon; the wordmark anchors reading and context below.",
    },
    motionPotential: {
      es: "Puede evolucionar con construccion por cuadricula y microinteracciones QR.",
      en: "Can evolve with grid construction and QR microinteractions.",
    },
    type: {
      es: "Marca de herramienta",
      en: "Tool identity",
    },
    category: {
      es: "Utilidad web",
      en: "Web utility",
    },
    status: "prototype",
    mark: "QR",
    logoSrc: "/assets/logos/qr-studio/logo.svg",
    markSrc: "/assets/logos/qr-studio/icon.svg",
    wordmarkSrc: "/assets/logos/qr-studio/wordmark.svg",
    assetAlt: "QR Studio Generator logo system",
    accent: "#67e8f9",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "commentra",
    name: "Commentra",
    concept: {
      es: "Identidad para creadores basada en conversacion, respuesta rapida y lenguaje visual de comentario digital.",
      en: "Creator-focused identity based on conversation, quick response, and digital comment language.",
    },
    usage: {
      es: "Para UI social, estados de contenido, favicon y piezas donde la comunicacion es el centro.",
      en: "For social UI, content states, favicon, and pieces where communication is central.",
    },
    relation: {
      es: "El icono va primero; el wordmark completa el sistema sin dominar la interfaz.",
      en: "The icon comes first; the wordmark completes the system without dominating the interface.",
    },
    motionPotential: {
      es: "Puede crecer con burbujas, escritura y revelados de comentario.",
      en: "Can grow through bubbles, typing, and comment reveal behavior.",
    },
    type: {
      es: "Herramienta social",
      en: "Social tool",
    },
    category: {
      es: "Contenido social",
      en: "Social content",
    },
    status: "prototype",
    mark: "CO",
    logoSrc: null,
    markSrc: "/assets/logos/commentra/icon.svg",
    wordmarkSrc: "/assets/logos/commentra/wordmark.svg",
    assetAlt: "Commentra logo system",
    accent: "#f9a8d4",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "sales-radar",
    name: "Sales Radar",
    concept: {
      es: "Direccion visual para senales comerciales, oportunidades y lectura rapida de prospectos.",
      en: "Visual direction for sales signals, opportunities, and fast prospect reading.",
    },
    usage: {
      es: "Identidad para dashboard comercial, senales, filtros y reportes ligeros.",
      en: "Identity for commercial dashboard, signals, filters, and lightweight reports.",
    },
    relation: {
      es: "Icono y wordmark trabajan separados para modularidad tipo producto.",
      en: "Icon and wordmark work separately for product-like modularity.",
    },
    motionPotential: {
      es: "Futuro apto para barridos, radar sutil y estados de alerta.",
      en: "Future-ready for sweeps, subtle radar behavior, and alert states.",
    },
    type: {
      es: "Concepto SaaS",
      en: "SaaS concept",
    },
    category: {
      es: "Prospeccion",
      en: "Prospecting",
    },
    status: "concept",
    mark: "SR",
    logoSrc: null,
    markSrc: "/assets/logos/sales-radar/sales-radar-icon-transparent.svg",
    wordmarkSrc: "/assets/logos/sales-radar/sales-radar-wordmark-transparent.svg",
    assetAlt: "Sales Radar logo system",
    accent: "#facc15",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "neon-dice",
    name: "Neon Dice",
    concept: {
      es: "Marca de utilidad RPG con energia neon controlada y lectura clara en interfaz.",
      en: "RPG utility identity with controlled neon energy and clear interface readability.",
    },
    usage: {
      es: "Marca para herramienta de juego, perfiles, tiradas y estados locales.",
      en: "Brand for game utility, profiles, rolls, and local states.",
    },
    relation: {
      es: "El icono sostiene el gesto ludico; el wordmark da presencia en pantallas amplias.",
      en: "The icon carries the play gesture; the wordmark gives presence on wider screens.",
    },
    motionPotential: {
      es: "Puede evolucionar con tiradas, brillos controlados y respuesta tactil.",
      en: "Can evolve with rolls, controlled glow, and tactile response.",
    },
    type: {
      es: "Herramienta de juego",
      en: "Game utility",
    },
    category: {
      es: "RPG tool",
      en: "RPG tool",
    },
    status: "prototype",
    mark: "ND",
    logoSrc: null,
    markSrc: "/assets/logos/neon-dice/neon-dice-icon-clean.svg",
    wordmarkSrc: "/assets/logos/neon-dice/neon-dice-wordmark-clean.svg",
    assetAlt: "Neon Dice logo system",
    accent: "#8b5cf6",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "life-xp",
    name: "Life XP",
    concept: {
      es: "Identidad gamificada y de progreso: neon controlado, energia de sistema y lectura funcional.",
      en: "Gamified progression identity: controlled neon, system energy, and functional readability.",
    },
    usage: {
      es: "Para app instalable, dashboard, barras de progreso, niveles y modulos de comportamiento.",
      en: "For installable app, dashboard, progress bars, levels, and behavior modules.",
    },
    relation: {
      es: "Icono, wordmark y logo completo cubren distintos niveles de densidad.",
      en: "Icon, wordmark, and complete logo cover different density levels.",
    },
    motionPotential: {
      es: "Lista para XP bars, niveles, desbloqueos y progresion visual.",
      en: "Ready for XP bars, levels, unlocks, and visual progression.",
    },
    type: {
      es: "Producto personal",
      en: "Personal product",
    },
    category: {
      es: "Productividad",
      en: "Productivity",
    },
    status: "prototype",
    mark: "XP",
    logoSrc: "/assets/logos/life-xp/lifexp_primary_logo_light.svg",
    markSrc: "/assets/logos/life-xp/lifexp_app_icon.svg",
    wordmarkSrc: "/assets/logos/life-xp/lifexp_wordmark_light.svg",
    assetAlt: "Life XP logo system",
    accent: "#b7ff7a",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "nido-canino",
    name: "Nido Canino",
    concept: {
      es: "Identidad de confianza para cuidado canino: calidez, estructura y claridad sin perder cercania.",
      en: "Trust-driven pet care identity: warmth, structure, and clarity without losing closeness.",
    },
    usage: {
      es: "Para negocio local, web de servicios, icono de confianza y piezas de cuidado estructurado.",
      en: "For local business, service website, trust icon, and structured care pieces.",
    },
    relation: {
      es: "El icono funciona como sello; el logo completo mantiene tono amable.",
      en: "The icon works as a seal; the complete logo keeps a warm tone.",
    },
    motionPotential: {
      es: "Puede crecer con transiciones suaves y microgestos calidos.",
      en: "Can grow through soft transitions and warm microgestures.",
    },
    type: {
      es: "Negocio local",
      en: "Local business",
    },
    category: {
      es: "Cuidado canino",
      en: "Pet care",
    },
    status: "needs-polish",
    mark: "NC",
    logoSrc: "/assets/logos/nido-canino/NIDO-FULL.png",
    markSrc: "/assets/logos/nido-canino/NIDO-ICON.png",
    wordmarkSrc: null,
    assetAlt: "Nido Canino logo system",
    accent: "#f0c27b",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "cafe-leonor",
    name: "Cafe Leonor",
    concept: {
      es: "Identidad de producto para café: calidez, origen, confianza y aplicación dentro del ecosistema Tasara.",
      en: "Coffee product identity: warmth, origin, trust and application within the Tasara ecosystem.",
    },
    usage: {
      es: "Para ficha de producto, catálogo, piezas sociales y presencia de marca dentro de Tasara.",
      en: "For product pages, catalog, social assets and brand presence within Tasara.",
    },
    relation: {
      es: "Café Leonor es un producto dentro de Tasara. El asset actual funciona como base real; faltan variantes finales del sistema.",
      en: "Café Leonor is a product within Tasara. The current asset works as a real base; final system variants are still pending.",
    },
    motionPotential: {
      es: "Puede crecer con microinteracciones suaves, producto y atmosfera editorial.",
      en: "Can grow through soft microinteractions, product and editorial atmosphere.",
    },
    type: {
      es: "Marca local",
      en: "Local brand",
    },
    category: {
      es: "Producto Tasara",
      en: "Tasara Product",
    },
    status: "needs-polish",
    mark: "CL",
    logoSrc: "/assets/logos/cafelionor/cafe_leonor_logo.png",
    markSrc: "/assets/logos/cafelionor/cafe_leonor_logo.png",
    wordmarkSrc: null,
    assetAlt: "Cafe Leonor logo",
    accent: "#d6a461",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "tasarasas",
    name: "Tasara",
    concept: {
      es: "Identidad para un ecommerce que reúne café, cacao, chocolate de almendras y otros productos agrocolombianos bajo una marca de origen.",
      en: "Identity for an ecommerce brand bringing together coffee, cacao, almond chocolate and other Colombian agricultural products.",
    },
    usage: {
      es: "Para favicon, sello de origen, ecommerce, fichas de producto, empaques y piezas digitales de marca.",
      en: "For favicon, origin seal, ecommerce, product pages, packaging and digital brand assets.",
    },
    relation: {
      es: "El favicon funciona como simbolo primario; el wordmark queda separado para lectura editorial.",
      en: "The favicon works as the primary symbol; the wordmark stays separate for editorial reading.",
    },
    motionPotential: {
      es: "Puede evolucionar con sellos de origen, módulos de producto y transiciones inspiradas en ingredientes y territorios colombianos.",
      en: "Can evolve through origin seals, product modules and transitions inspired by Colombian ingredients and regions.",
    },
    type: {
      es: "Marca en revision",
      en: "Brand in review",
    },
    category: {
      es: "Ecommerce agrocolombiano",
      en: "Colombian products ecommerce",
    },
    status: "in-progress",
    mark: "TS",
    logoSrc: null,
    markSrc: "/assets/logos/tasarasas/favicon.ico",
    wordmarkSrc: "/assets/logos/cafelionor/tasara_logo_blanco.png",
    assetAlt: "Tasara Colombian products ecommerce identity",
    accent: "#fb7185",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "divinitas",
    name: "Divinitas",
    concept: {
      es: "Identidad futura para catalogo, moda y narrativa emocional de rescate animal.",
      en: "Future identity for catalog, fashion, and emotional pet rescue storytelling.",
    },
    usage: {
      es: "Sistema futuro para catalogo, producto y narrativa visual.",
      en: "Future system for catalog, product, and visual storytelling.",
    },
    relation: {
      es: "Concepto de catalogo sin un sistema de identidad publicado.",
      en: "Catalog concept without a published identity system.",
    },
    motionPotential: {
      es: "Ideal para reveals editoriales, producto y capas narrativas.",
      en: "Ideal for editorial reveals, product, and narrative layers.",
    },
    type: {
      es: "Catalogo futuro",
      en: "Future catalog",
    },
    category: {
      es: "Catalogo interactivo",
      en: "Interactive catalog",
    },
    status: "coming-soon",
    mark: "DI",
    logoSrc: null,
    markSrc: null,
    wordmarkSrc: null,
    assetAlt: null,
    accent: "#f5d0fe",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
  {
    slug: "my-astrology-app",
    name: "My Astrology App",
    concept: {
      es: "Identidad para una experiencia lifestyle y de entretenimiento basada en APIs.",
      en: "Identity for an API-based lifestyle and entertainment experience.",
    },
    usage: {
      es: "Marca para app lifestyle, experiencia reflexiva y pantallas API.",
      en: "Brand for lifestyle app, reflective experience, and API screens.",
    },
    relation: {
      es: "El simbolo actual funciona como marca principal hasta definir variantes.",
      en: "The current symbol works as the primary mark until variants are defined.",
    },
    motionPotential: {
      es: "Puede evolucionar con ciclos, orbitas suaves y estados de lectura.",
      en: "Can evolve with cycles, soft orbits, and reading states.",
    },
    type: {
      es: "App lifestyle",
      en: "Lifestyle app",
    },
    category: {
      es: "Entretenimiento",
      en: "Entertainment",
    },
    status: "coming-soon",
    mark: "MA",
    logoSrc: "/assets/logos/my-astrology-app/logo.svg",
    markSrc: "/assets/logos/my-astrology-app/logo.svg",
    wordmarkSrc: null,
    assetAlt: "My Astrology App logo",
    accent: "#c4b5fd",
    animationReady: false,
    has3d: false,
    model3dPath: null,
  },
];
