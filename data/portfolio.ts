import type { Localized } from "./locales";
import { projects, type Project } from "./projects";

export const author = "Juan David Suárez";

const bilingual = (es: string, en: string): Localized => ({ es, en });

const newCases: Array<Pick<Project, "slug" | "title" | "description" | "story" | "impact" | "status" | "liveUrl" | "coverImage"> & { type: "websites" | "gaming"; alt?: Localized; galleryImages?: string[] }> = [
  {
    slug: "yeff-style", title: "Yeff Style", type: "websites", status: "in-review",
    description: bilingual("Una propuesta web para un estudio de color, balayage y corte en Bogotá.", "A website proposal for a colour, balayage and haircut studio in Bogotá."),
    story: bilingual("La propuesta parte de una pregunta que precede a cualquier cita: qué cambio quiere hacer la persona y si el estudio puede ayudarla.", "The proposal starts with the question that comes before a booking: what change is the visitor after, and can the studio help?"),
    impact: bilingual("La portada presenta el estilo del estudio, los servicios muestran opciones concretas y la valoración ofrece un siguiente paso. La fotografía de portada es de referencia.", "The hero establishes the studio’s style, the services present concrete options, and the consultation offers a next step. The hero photograph is a reference image."),
    liveUrl: "https://yeff-style.vercel.app/", coverImage: "/assets/projects/yeff-style.webp",
    alt: bilingual("Portada de la propuesta Yeff Style con tipografía editorial y fotografía de referencia.", "Yeff Style proposal hero with editorial typography and a reference photograph."),
  },
  {
    slug: "factory-protocol", title: "Factory Protocol", type: "gaming", status: "prototype",
    description: bilingual("Un simulador de logística industrial con robots, encargos y redes de rieles.", "An industrial logistics simulator with robots, contracts and rail networks."),
    story: bilingual("La fábrica crece a medida que se completan encargos y se conectan estaciones de trabajo.", "The factory expands as the player completes contracts and connects workstations."),
    impact: bilingual("La captura del plan de trabajo de la versión 0.13 muestra un circuito de rieles y el estado de la operación.", "The version 0.13 development plan shows a rail circuit and the state of the factory."),
    liveUrl: "https://d3db3oii6pb4ri.cloudfront.net/factory-pro/", coverImage: "/assets/projects/factory-protocol.webp",
    alt: bilingual("Vista de Factory Protocol con rieles iluminados y el panel de logística.", "Factory Protocol gameplay view with illuminated rails and logistics controls."),
    galleryImages: ["/assets/projects/factory-protocol-menu.webp"],
  },
  {
    slug: "skyway-rush", title: "Skyway Rush", type: "gaming", status: "prototype",
    description: bilingual("Un juego de desplazamiento con hoverboard por circuitos elevados.", "A hoverboard game set on elevated tracks."),
    story: bilingual("El circuito pone el foco en leer la trayectoria y anticipar la siguiente maniobra.", "The course asks the player to read the track and anticipate the next manoeuvre."),
    impact: bilingual("La imagen corresponde a una captura del nivel inicial incluida en el material de desarrollo.", "The image is an early-level capture from the development materials."),
    liveUrl: "https://d3db3oii6pb4ri.cloudfront.net/Skyway-Rush/index.html", coverImage: "/assets/projects/skyway-rush.webp",
    alt: bilingual("Captura del nivel inicial de Skyway Rush.", "An early-level capture from Skyway Rush."),
  },
  {
    slug: "electrix", title: "Electrix", type: "gaming", status: "prototype",
    description: bilingual("Un rompecabezas de piezas y conexiones eléctricas.", "A puzzle game about pieces and electrical connections."),
    story: bilingual("La partida gira en torno a reconocer conexiones y completar circuitos.", "Play revolves around recognising connections and completing circuits."),
    impact: bilingual("El prototipo explora cómo hacer legible el estado de un circuito durante la partida.", "The prototype explores how to make a circuit’s state readable during play."),
    liveUrl: "https://d3db3oii6pb4ri.cloudfront.net/electrix/index.html", coverImage: "/assets/projects/electrix.webp",
    alt: bilingual("Menú de Electrix con el piloto Tiko y los modos de juego.", "Electrix menu with the pilot Tiko and the game modes."),
  },
  {
    slug: "aftertown", title: "Aftertown", type: "gaming", status: "prototype",
    description: bilingual("Un juego narrativo donde las decisiones marcan el recorrido por El Valle.", "A narrative game where decisions shape the journey through El Valle."),
    story: bilingual("La experiencia parte de situaciones que se desarrollan según las decisiones del jugador.", "The experience follows situations that unfold through the player’s decisions."),
    impact: bilingual("El prototipo explora cómo comunicar una elección y sus consecuencias en pantalla.", "The prototype explores how to convey a decision and its consequences on screen."),
    liveUrl: "https://d3db3oii6pb4ri.cloudfront.net/aftertown/index.html", coverImage: null,
  },
  {
    slug: "divinitas", title: "Divinita Shoes", type: "websites", status: "in-review",
    description: bilingual("Propuesta de catálogo de calzado con pedidos asistidos e historias vinculadas al producto.", "A footwear catalogue proposal with assisted ordering and stories linked to the products."),
    story: bilingual("La propuesta organiza el catálogo de Divinita alrededor de referencias, tallas y disponibilidad, con espacio para conocer al animal que da nombre a cada modelo.", "The proposal organises Divinita’s catalogue around styles, sizes and availability, with space to learn about the animal behind each style’s name."),
    impact: bilingual("La ficha conecta la elección de talla con la solicitud del pedido y permite volver al zapato desde la historia del animal.", "The product page connects size selection to an order enquiry and links back to the shoe from the animal’s story."),
    liveUrl: null, coverImage: null,
  },
];

const additions: Project[] = newCases.map(({ type, alt, galleryImages = [], ...project }) => ({
  ...project, families: [type], group: type === "gaming" ? "web-app" : "website", category: type === "gaming" ? bilingualList("Juego web", "Browser game") : bilingualList("Diseño web", "Web design"),
  tags: { es: [], en: [] }, accent: "#a8bfff", logoSrc: null, logoAlt: null,
  previewImage: project.coverImage, galleryImages, mobileImage: null, imageAlt: alt ?? null,
  repoUrl: null, featured: false, comingSoon: false, caseStudyReady: false,
}));

function bilingualList(es: string, en: string): Localized<string[]> {
  return { es: [es], en: [en] };
}

const selection = ["yeff-style", "skyway-rush", "nido-canino", "tasarasas", "business-os", "factory-protocol", "astropunk"];
const available = [...additions, ...projects.filter((project) => project.coverImage && project.families?.length && !project.comingSoon)];
const bySlug = new Map(available.map((project) => [project.slug, project]));

export const portfolioProjects = [
  ...selection.flatMap((slug) => bySlug.get(slug) ?? []),
  ...available.filter((project) => !selection.includes(project.slug)),
];

export const getPortfolioProject = (slug: string) => bySlug.get(slug);
export const featuredProjects = portfolioProjects.slice(0, 6);

export const portfolioFilters = {
  all: bilingual("Todos", "All"),
  web: bilingual("Web y marketing", "Web & marketing"),
  product: bilingual("Productos digitales", "Digital products"),
  games: bilingual("Juegos", "Games"),
};

export type PortfolioFilter = keyof typeof portfolioFilters;

export function portfolioCategory(project: Project): Exclude<PortfolioFilter, "all"> {
  if (project.families?.includes("gaming")) return "games";
  if (project.families?.some((family) => family === "ecommerce" || family === "websites")) return "web";
  return "product";
}

export const contributions: Record<string, Localized> = {
  "yeff-style": bilingual("Propuesta de identidad y experiencia web, con un recorrido desde el descubrimiento del servicio hasta la valoración.", "Identity and web experience proposal, with a journey from service discovery to consultation."),
};
