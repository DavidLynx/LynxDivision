import { AppCinema } from "./Media";
import Link from "next/link";
import type { Locale } from "@/data/locales";
import { author, featuredProjects, getPortfolioProject, portfolioCategory, portfolioProjects } from "@/data/portfolio";
import type { Project } from "@/data/projects";
import { gamesPath, projectPath, workPath } from "@/lib/routes";
import { ContactSection } from "@/components/sections/ContactSection";
import { PortfolioShell } from "./PortfolioShell";
import { Showcase, type ShowcaseItem } from "./Showcase";
import { StudioHero } from "./StudioHero";
import { StudioFunnel } from "./StudioFunnel";
import { ToolsStory } from "./StudioStories";
import { ProjectSpotlight } from "./ProjectSpotlight";

function showcaseItem(project: Project, locale: Locale): ShowcaseItem {
  return {
    slug: project.slug, title: project.title, status: project.status, label: project.category[locale][0],
    description: project.description[locale], impact: project.impact[locale], image: project.coverImage,
    alt: project.imageAlt?.[locale] ?? project.title, url: project.liveUrl,
  };
}

function WebCollections({ locale, isHome = false }: { locale: Locale; isHome?: boolean }) {
  const es = locale === "es";
  const websites = portfolioProjects.filter((item) => portfolioCategory(item) === "web");
  const tools = isHome
    ? ["lynx-beats", "pliego", "sales-radar", "qr-studio-generator", "commentra", "life-xp"].flatMap((slug) => getPortfolioProject(slug) ?? [])
    : portfolioProjects.filter((item) => portfolioCategory(item) === "product" && item.slug !== "neon-dice").sort((a, b) => Number(a.slug === "life-xp") - Number(b.slug === "life-xp"));
  return (
    <div className="edition-paper"><div className="ed-width studio-collections" id="index">
      <Showcase locale={locale} id="websites" layout="wide" searchable={!isHome} title={es ? "Sitios y tiendas" : "Websites and stores"}
        intro={es ? "Casos para explicar servicios, generar confianza o abrir un nuevo canal de venta." : "Projects that explain services, build trust or open a new sales channel."} items={websites.map((item) => showcaseItem(item, locale))} />
      {isHome && <ToolsStory locale={locale} />}
      <Showcase locale={locale} id="products" layout={isHome ? "tools-compact" : "tools"} searchable={!isHome} title={es ? "Herramientas digitales" : "Digital tools"}
        intro={es ? "Ejemplos de cómo una herramienta puede ordenar un proceso, medir qué está fallando o ahorrar trabajo manual." : "Examples of tools that organise a workflow, identify what needs fixing or reduce manual work."} items={tools.map((item) => showcaseItem(item, locale))} />
    </div></div>
  );
}

const exampleCopy = [
  { slug: "lynx-beats", heading: { es: "Cambiar de vista sin cortar la canción", en: "Switch views without interrupting the track" }, decision: { es: "El reproductor de Lynx Beats permanece activo mientras exploras otras mezclas. En el celular, un toque abre la pista para cambiar la velocidad o guardar un fragmento.", en: "The Lynx Beats player stays active while you browse other mixes. On a phone, one tap opens the track so you can adjust the speed or save a moment." } },
  { slug: "nido-canino", heading: { es: "De explicar un servicio a recibir una consulta", en: "From explaining a service to receiving an enquiry" }, decision: { es: "En Nido Canino, el logo, la paleta y las ilustraciones dan continuidad a la marca. La página organiza planes y servicios para que una persona pueda comparar opciones y sepa cómo pedir una cotización.", en: "Nido Canino’s logo, palette and illustrations carry the brand into the website. The page organises plans and services so visitors can compare options and know how to request a quote." } },
  { slug: "tasarasas", heading: { es: "Una tienda que permite conocer el origen", en: "A store that lets customers discover the source" }, decision: { es: "Tasara reúne café, cacao, chocolate de almendras y otros productos agrocolombianos. La experiencia conecta el catálogo con historias de origen como la de Café Leonor, dentro de la misma tienda.", en: "Tasara brings together coffee, cacao, almond chocolate and other Colombian agricultural products. The store connects its catalogue with origin stories such as Café Leonor’s." } },
  { slug: "business-os", heading: { es: "Del formulario al seguimiento comercial", en: "From form submission to sales follow-up" }, decision: { es: "Una consulta o un pedido desde la web puede pasar al mismo sistema que usa tu equipo. Lynx Business OS puede funcionar por separado o integrarse con formularios, agenda, CRM y accesos por rol para clientes y empleados.", en: "Website enquiries and orders can flow into the system your team already uses. Lynx Business OS can run on its own or connect to your site with forms, scheduling, a CRM and role-based access for customers and staff." } },
  { slug: "yeff-style", heading: { es: "Del lenguaje visual a la cita", en: "From visual identity to booking" }, decision: { es: "La propuesta en revisión lleva la identidad del estudio a su tipografía, fotografía y ritmo de página. Desde allí, la persona puede conocer los servicios y solicitar una valoración.", en: "The proposal under review brings the studio’s identity into its typography, photography and layout. Visitors can explore the services and request a consultation." } },
];

function examples(locale: Locale) {
  return exampleCopy.flatMap(({ slug, heading, decision }) => {
    const project = getPortfolioProject(slug);
    return project ? [{ ...showcaseItem(project, locale), heading: heading[locale], decision: decision[locale] }] : [];
  });
}

export function EditorialHome({ locale }: { locale: Locale }) {
  const lead = ["lynx-beats", "nido-canino", "tasarasas", "business-os", "yeff-style"].flatMap((slug) => {
    const item = getPortfolioProject(slug);
    return item ? [showcaseItem(item, locale)] : [];
  });
  return (
    <PortfolioShell current="home" locale={locale} pathname={`/${locale}`}>
      <StudioHero locale={locale} items={lead} />
      <WebCollections locale={locale} isHome />
      <StudioFunnel locale={locale}><ProjectSpotlight locale={locale} items={examples(locale).slice(1)} /></StudioFunnel>
    </PortfolioShell>
  );
}

export function EditorialWork({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <PortfolioShell current="work" locale={locale} pathname={workPath(locale)}>
      <div className="edition-paper"><div className="ed-width">
        <section className="ed-intro ed-work-intro" aria-labelledby="work-title">
          <h1 id="work-title">{es ? "Proyectos" : "Projects"}<em>.</em></h1>
          <div className="ed-intro-aside"><p>{es ? "Explora sitios, tiendas y herramientas. Cada caso explica qué necesitaba resolver y cómo se diseñó la experiencia." : "Explore websites, stores and tools. Each case explains what needed solving and how the experience was designed."}</p></div>
        </section>
        <nav className="studio-jumps" aria-label={es ? "Explorar por disciplina" : "Browse by discipline"}>
          <a href="#websites">{es ? "Sitios y tiendas" : "Websites and stores"}</a>
          <a href="#products">{es ? "Productos digitales" : "Digital products"}</a>
          <Link href={gamesPath(locale)}>{es ? "Juegos" : "Games"}</Link>
        </nav>
      </div></div>
      <AppCinema locale={locale} items={["commentra","divinitas","pliego","business-os","yeff-style","my-astrology-app","qr-studio-generator","life-xp","lynx-beats"].flatMap(slug=>{
        const project = getPortfolioProject(slug);
        return project ? [showcaseItem(project,locale)] : [];
      })} />
      <ProjectSpotlight locale={locale} items={examples(locale)} explorer />
      <WebCollections locale={locale} />
      <div className="ed-width studio-section-actions"><Link className="ed-button ed-primary" href={es ? "/es/contacto" : "/en/contact"}>{es ? "Hablemos de tu proyecto" : "Talk about your project"}</Link></div>
    </PortfolioShell>
  );
}

export function EditorialProfile({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <PortfolioShell current="about" locale={locale} pathname={es ? "/es/nosotros" : "/en/about"}>
      <div className="ed-width ed-profile">
        <section className="ed-intro">
          <p className="ed-kicker">{es ? "PERFIL / CV" : "PROFILE / CV"}</p>
          <h1>{author}<em>.</em></h1>
          <p className="ed-profile-deck">{es ? "Diseñador visual especializado en experiencias interactivas, concept art y UI/UX para videojuegos." : "Visual designer specialising in interactive experiences, concept art and game UI/UX."}</p>
        </section>
        <div className="ed-profile-grid">
          <section><h2>{es ? "Formación" : "Education"}</h2><dl className="studio-education">
            <div><dt>Universidad de Caldas</dt><dd>{es ? "Diseño Visual" : "Visual Design"}</dd></div>
            <div><dt>{es ? "Universidad Da Vinci, Buenos Aires, Argentina" : "Da Vinci University, Buenos Aires, Argentina"}</dt><dd>{es ? "Diseño y programación de videojuegos 2D" : "2D Game Design and Programming"}</dd></div>
            <div><dt>SENA</dt><dd>{es ? "Desarrollo de videojuegos" : "Video Game Development"}</dd></div>
          </dl></section>
          <section><h2>{es ? "Experiencia" : "Experience"}</h2><p>{es ? "Tengo más de tres años de experiencia como desarrollador web. Trabajo en sitios, tiendas y software que conectan diseño de interfaces con necesidades reales de negocio." : "I have more than three years of experience as a web developer. I work on websites, stores and software that connect interface design with business needs."}</p>
            <p>{es ? "También tengo experiencia desarrollando y optimizando herramientas de trabajo como Timekeeper y sistemas para centros de contacto, con registro de usuarios y gestión de datos." : "I also have experience developing and improving workplace tools such as Timekeeper and contact centre systems, including user records and data management."}</p>
          </section>
          <section><h2>{es ? "Diseño interactivo" : "Interactive design"}</h2><p>{es ? "Me especializo en concept art y UI/UX para videojuegos. Trabajo con Unity, Unreal, Blender, WebGL, edición gráfica y sonora, y bases de datos para experiencias online." : "I specialise in concept art and UI/UX for games. My work involves Unity, Unreal, Blender, WebGL, graphics and sound editing, and databases for online experiences."}</p>
            <ul><li><Link href={gamesPath(locale)}>{es ? "Explorar mis juegos" : "Explore my games"}</Link></li><li><Link href={`/${locale}#logos`}>{es ? "Ver identidad aplicada a la web" : "See identity applied to the web"}</Link></li></ul>
          </section>
          <section><h2>{es ? "Del prototipo al backend" : "From prototype to backend"}</h2><p>{es ? "Trabajo los recorridos y prototipos en Figma. En el backend diseño cómo se guardan y consultan los datos, qué puede hacer cada rol y cómo se conectan las aplicaciones mediante APIs." : "I use Figma to prototype flows. On the backend I design how data is stored and retrieved, what each role can do and how applications connect through APIs."}</p></section>
          <section><h2>{es ? "Proyectos seleccionados" : "Selected projects"}</h2><ul>{featuredProjects.slice(0, 5).map((item) => <li key={item.slug}><Link href={projectPath(locale, item.slug)}>{item.title} ↗</Link></li>)}</ul></section>
          <section><h2>{es ? "Contacto profesional" : "Professional contact"}</h2><p>Colombia · Español / English</p><Link className="ed-button" href={es ? "/es/contacto" : "/en/contact"}>{es ? "Escríbeme" : "Get in touch"} <span aria-hidden="true">↗</span></Link></section>
        </div>
      </div>
    </PortfolioShell>
  );
}

export function EditorialContact({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <PortfolioShell current="contact" locale={locale} pathname={es ? "/es/contacto" : "/en/contact"}>
      <div className="ed-width ed-intro ed-work-intro"><h1>{es ? "Hablemos" : "Let’s talk"}<em>.</em></h1></div>
      <ContactSection locale={locale} />
    </PortfolioShell>
  );
}
