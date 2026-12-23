import type { Localized } from "./locales";
import { projects, type Project } from "./projects";
import { projectViews } from "./projectViews";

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
    impact: bilingual("La vista de la fábrica reúne robots, estaciones, recursos y encargos. La interfaz permite consultar qué está produciendo cada estación mientras se organiza el siguiente paso.", "The factory view brings together robots, stations, resources and orders. Players can see what each station is producing while planning their next move."),
    liveUrl: "https://d3db3oii6pb4ri.cloudfront.net/factory-pro/", coverImage: "/assets/projects/factory-protocol-workshop.webp",
    alt: bilingual("Partida de Factory Protocol con robots trabajando en estaciones de producción, inventario y el encargo Ochenta entregas.", "Factory Protocol gameplay with robots working at production stations, inventory and the Eighty Deliveries contract."),
    galleryImages: ["/assets/projects/factory-protocol.webp", "/assets/projects/factory-protocol-menu.webp"],
  },
  {
    slug: "skyway-rush", title: "Skyway Rush", type: "gaming", status: "prototype",
    description: bilingual("Un juego de desplazamiento con hoverboard por circuitos elevados.", "A hoverboard game set on elevated tracks."),
    story: bilingual("El circuito pone el foco en leer la trayectoria y anticipar la siguiente maniobra.", "The course asks the player to read the track and anticipate the next manoeuvre."),
    impact: bilingual("El menú presenta Nexus Relay 07 y da acceso a la campaña, al modo Endless y a Skyway Radio.", "The Nexus Relay 07 menu brings the campaign, Endless mode and Skyway Radio together."),
    liveUrl: "https://d3db3oii6pb4ri.cloudfront.net/Skyway-Rush/index.html", coverImage: "/assets/projects/skyway-rush.webp",
    alt: bilingual("Menú de Skyway Rush con la piloto y su hoverboard en Nexus Relay 07.", "Skyway Rush menu with the rider and her hoverboard at Nexus Relay 07."),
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
    liveUrl: "https://d3db3oii6pb4ri.cloudfront.net/aftertown/index.html", coverImage: "/assets/projects/aftertown.webp",
    alt: bilingual("Berta aparece en el dispositivo de Aftertown junto al diario, mapa y recursos de la colonia.", "Berta appears on the Aftertown device beside the diary, map and colony resources."),
  },
  {
    slug: "divinitas", title: "Divinitas", type: "websites", status: "in-progress",
    description: bilingual("Catálogo en desarrollo para una marca de calzado para mujeres adultas, con pedidos asistidos e historias vinculadas a cada referencia.", "An in-development catalogue for a footwear brand for adult women, with assisted ordering and stories linked to each style."),
    story: bilingual("La propuesta organiza el catálogo de Divinitas alrededor de referencias, tallas y disponibilidad, con espacio para conocer al animal que da nombre a cada modelo.", "The proposal organises Divinita’s catalogue around styles, sizes and availability, with space to learn about the animal behind each style’s name."),
    impact: bilingual("La dirección editorial prioriza el calzado puesto, los materiales y las tallas. Las fotografías del proyecto documentan el producto y su relación con los animales. La nueva web está pendiente de publicación.", "The editorial direction prioritises on-foot photography, materials and sizing. The project photography documents the footwear and its connection to the animals. The new site is awaiting publication."),
    liveUrl: null, coverImage: "/assets/projects/divinita-shoes.webp",
    alt: bilingual("Fotografía del catálogo Divinitas con tenis blancos puestos junto a un perro.", "Divinitas catalogue photograph showing white trainers worn beside a dog."),
    galleryImages: ["/assets/projects/divinita-shoes-editorial.webp"],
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

const selection = ["nido-canino", "tasarasas", "yeff-style", "divinitas", "business-os", "skyway-rush", "electrix", "aftertown", "factory-protocol", "astropunk"];
const refreshedCovers: Record<string, string> = {
  "business-os": "business-os-current",
  "nido-canino": "nido-canino-current",
  tasarasas: "tasara-current",
  astropunk: "astropunk-current",
  commentra: "commentra-current",
  "dark-wallet": "dark-wallet-current",
  "life-xp": "life-xp-current",
  "neon-dice": "neon-dice-current",
  "qr-studio-generator": "qr-studio-current",
  "sales-radar": "sales-radar-current",
};
const existing = projects.filter((project) => project.coverImage && project.families?.length && !project.comingSoon)
  .map((project) => {
    const file = refreshedCovers[project.slug];
    if (!file) return project;
    const cover = `/assets/projects/${file}.webp`;
    const imageAlt = project.slug === "astropunk"
      ? bilingual("Mapa regional de ASTROPUNK con objetivos, misiones y preparación de flota.", "ASTROPUNK regional map with objectives, missions and fleet preparation.")
      : project.imageAlt;
    return { ...project, coverImage: cover, previewImage: cover, imageAlt, galleryImages: project.galleryImages.filter((image) => image !== project.coverImage) };
  });
const beats: Project = {
  slug: "lynx-beats", title: "Lynx Beats", group: "web-app", families: ["web-apps"],
  category: bilingualList("Reproductor web instalable", "Installable web player"), status: "live",
  description: bilingual("Una biblioteca musical para descubrir mezclas, ordenar la cola y volver al instante exacto de una canción.", "A music library for exploring mixes, arranging the queue and returning to a particular moment in a track."),
  story: bilingual("¿Cómo explorar otro álbum sin perder el hilo de lo que estás escuchando? En Lynx Beats la reproducción sigue activa mientras pasas de la búsqueda a tu biblioteca.", "How do you explore another album without losing your place? Lynx Beats keeps the current track playing as you move between search and your library."),
  impact: bilingual("En escritorio, la cola se ve junto al catálogo. En el celular, el minirreproductor abre una vista dedicada. Puedes cambiar la velocidad y guardar fragmentos de 15, 30 o 60 segundos para repetirlos.", "On desktop, the queue sits beside the catalogue. On mobile, the mini player opens a dedicated view. Change playback speed or save 15, 30 or 60 seconds to play on repeat."),
  tags: { es: ["React", "Vite", "PWA", "Media Session"], en: ["React", "Vite", "PWA", "Media Session"] },
  accent: "#ff745c", logoSrc: null, logoAlt: null, coverImage: "/assets/edition/lynx-beats-home.webp",
  previewImage: "/assets/edition/lynx-beats-home.webp", galleryImages: [], mobileImage: null,
  imageAlt: bilingual("Lynx Beats con la selección Punk Mixtapes y la cola de reproducción.", "Lynx Beats showing Punk Mixtapes and the play queue."),
  liveUrl: "https://d6cu0quady6qm.cloudfront.net/", repoUrl: null, featured: true, comingSoon: false, caseStudyReady: true,
  ctaLabel: bilingual("Escuchar la demo", "Listen to the demo"),
};
const pliego: Project = {
  imageAlt: bilingual("Pliego con el primer tomo de Nana destacado.", "Pliego featuring the first volume of Nana."),
  slug: "pliego", title: "Pliego", group: "web-app", families: ["web-apps"], status: "live",
  category: bilingualList("Biblioteca digital", "Digital library"),
  description: bilingual("Explora manga, cómics y libros de arte, compara ediciones y guarda tu próxima lectura.", "Explore manga, comics and art books, compare editions and save your next read."),
  story: bilingual("¿Por dónde empezar cuando una serie tiene varios tomos? El catálogo permite filtrar por formato y abrir una ficha con las ediciones disponibles.", "Where do you start with a multi-volume series? Filter the catalogue by format and open a title to see its available editions."),
  impact: bilingual("Desde la ficha puedes elegir un tomo, empezar a leer o guardarlo en tu biblioteca. Si no tienes un título en mente, Miga te recomienda uno.", "Pick a volume, start reading or save it to your library. If you don’t have a title in mind, Miga can suggest one."),
  tags: { es: ["Catálogo", "Lectura"], en: ["Catalogue", "Reading"] },
  accent: "#ff745c", logoSrc: null, logoAlt: null, coverImage: "/assets/edition/pliego-home.webp",
  previewImage: "/assets/edition/pliego-home.webp", galleryImages: [], mobileImage: null,
  liveUrl: "https://d3db3oii6pb4ri.cloudfront.net/pliego/#/", repoUrl: null, featured: false, comingSoon: false, caseStudyReady: true,
  ctaLabel: bilingual("Explorar Pliego", "Explore Pliego"),
};
const available = [beats, pliego, ...additions, ...existing].map((project) => {
  const cover = projectViews(project.slug, "es")[0];
  if (!cover || project.families?.includes("gaming")) return project;
  const src = cover.src.startsWith("/assets/stories/") ? `/assets/stories/${project.slug}.webp` : cover.src;
  return { ...project, coverImage: src, previewImage: src,
    imageAlt: bilingual(project.title + ": " + cover.caption, project.title + ": " + projectViews(project.slug, "en")[0].caption) };
});
const bySlug = new Map(available.map((project) => [project.slug, project]));

export const portfolioProjects = [
  ...selection.flatMap((slug) => bySlug.get(slug) ?? []),
  ...available.filter((project) => !selection.includes(project.slug)),
];

export const getPortfolioProject = (slug: string) => bySlug.get(slug);
export const featuredProjects = [beats, ...portfolioProjects.slice(0, 5)];

export const portfolioFilters = {
  all: bilingual("Todos", "All"),
  web: bilingual("Web y marketing", "Web & marketing"),
  product: bilingual("Productos digitales", "Digital products"),
  games: bilingual("Juegos", "Games"),
};

export type PortfolioFilter = keyof typeof portfolioFilters;

export function portfolioCategory(project: Project): Exclude<PortfolioFilter, "all"> {
  if (project.group === "website" || project.families?.includes("ecommerce")) return project.slug === "sales-radar" ? "product" : "web";
  if (project.families?.includes("gaming") && project.slug !== "neon-dice") return "games";
  return "product";
}

export const contributions: Record<string, Localized> = {
  "lynx-beats": bilingual("Diseñé la navegación y el reproductor y conecté las vistas de React a un único motor de audio. Cada perfil conserva en el navegador sus listas, favoritos y punto de escucha. La demo pública usa cortes originales.", "I designed the navigation and player and connected the React views to a single audio engine. Each profile keeps playlists, favourites and playback position in the browser. The public demo uses original clips."),
  "yeff-style": bilingual("Propuesta de identidad y experiencia web, con un recorrido desde el descubrimiento del servicio hasta la valoración.", "Identity and web experience proposal, with a journey from service discovery to consultation."),
};
