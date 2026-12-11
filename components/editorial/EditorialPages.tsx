import Link from "next/link";
import type { Locale } from "@/data/locales";
import { author, featuredProjects, getPortfolioProject, portfolioCategory, portfolioProjects, type PortfolioFilter } from "@/data/portfolio";
import type { Project } from "@/data/projects";
import { projectPath, workPath } from "@/lib/routes";
import { ContactSection } from "@/components/sections/ContactSection";
import { PortfolioShell } from "./PortfolioShell";
import { Showcase, type ShowcaseItem } from "./Showcase";
import { StudioHero } from "./StudioHero";
import { StudioFunnel } from "./StudioFunnel";

function showcaseItem(project: Project, locale: Locale): ShowcaseItem {
  return {
    slug: project.slug, title: project.title, status: project.status, label: project.category[locale][0],
    description: project.description[locale], impact: project.impact[locale], image: project.coverImage,
    alt: project.imageAlt?.[locale] ?? project.title, url: project.liveUrl,
  };
}

function StudioCollections({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const items = (category: PortfolioFilter) => portfolioProjects.filter((item) => portfolioCategory(item) === category).map((item) => showcaseItem(item, locale));
  return (
    <div className="ed-width studio-collections" id="index">
      <Showcase locale={locale} id="websites" layout="wide" title={es ? "Sitios y tiendas" : "Websites and stores"}
        intro={es ? "Casos para explicar servicios, generar confianza o abrir un nuevo canal de venta." : "Projects that explain services, build trust or open a new sales channel."} items={items("web")} />
      <Showcase locale={locale} id="products" layout="tools" title={es ? "Herramientas y productos digitales" : "Tools and digital products"}
        intro={es ? "Software para organizar el trabajo, probar una idea o simplificar una tarea diaria." : "Software to organise work, test an idea or simplify a daily task."} items={items("product")} />
      <Showcase locale={locale} id="games" layout="games" title={es ? "Juegos que desarrollo" : "Games I’m building"}
        intro={es ? "Juego con la narrativa, la simulación y los sistemas de interfaz. Selecciona un juego para ver de qué trata y abrir su demo." : "I work with narrative, simulation and interface systems. Select a game to read about it and open its demo."} items={items("games")} />
    </div>
  );
}

export function EditorialHome({ locale }: { locale: Locale }) {
  const lead = ["business-os", "nido-canino", "tasarasas", "yeff-style"].flatMap((slug) => {
    const item = getPortfolioProject(slug);
    if (!item) return [];
    const scene = showcaseItem(item, locale);
    if (slug === "business-os") {
      return [{
        ...scene,
        image: "/assets/projects/lynx-bussiness-os.png",
        alt: locale === "es" ? "Panel de Lynx Business OS con agenda, clientes, ventas e inventario." : "Lynx Business OS dashboard with scheduling, clients, sales and inventory.",
      }];
    }
    return [scene];
  });
  return (
    <PortfolioShell current="home" locale={locale} pathname={`/${locale}`}>
      <StudioHero locale={locale} items={lead} />
      <StudioCollections locale={locale} />
      <StudioFunnel locale={locale} />
    </PortfolioShell>
  );
}

export function EditorialWork({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <PortfolioShell current="work" locale={locale} pathname={workPath(locale)}>
      <div className="ed-width">
        <section className="ed-intro ed-work-intro" aria-labelledby="work-title">
          <h1 id="work-title">{es ? "Proyectos" : "Projects"}<em>.</em></h1>
          <div className="ed-intro-aside"><p>{es ? "Sitios, productos digitales y juegos. Explora las decisiones y el trabajo detrás de cada pieza." : "Websites, digital products and games. Explore the decisions and work behind each piece."}</p></div>
        </section>
        <nav className="studio-jumps" aria-label={es ? "Explorar por disciplina" : "Browse by discipline"}>
          <a href="#websites">{es ? "Sitios y tiendas" : "Websites and stores"}</a>
          <a href="#products">{es ? "Productos digitales" : "Digital products"}</a>
          <a href="#games">{es ? "Juegos" : "Games"}</a>
        </nav>
      </div>
      <StudioCollections locale={locale} />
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
          <p className="ed-profile-deck">{es ? "Diseño y desarrollo web con enfoque en producto y marketing." : "Web design and development with a focus on product and marketing."}</p>
        </section>
        <div className="ed-profile-grid">
          <section><h2>{es ? "Experiencia" : "Experience"}</h2><p>{es ? "Tengo más de tres años de experiencia como desarrollador web. En Lynx Division combino diseño visual, UX/UI y desarrollo para dar forma a sitios comerciales, aplicaciones y experiencias interactivas." : "I have more than three years of experience as a web developer. At Lynx Division, I bring together visual design, UX/UI and development to build commercial websites, applications and interactive experiences."}</p><p>{es ? "Me interesa cómo una decisión visual ayuda a alguien a orientarse, entender una oferta o completar una tarea." : "I’m interested in how design decisions help people navigate, understand an offer or complete a task."}</p></section>
          <section><h2>{es ? "Áreas de trabajo" : "Areas of work"}</h2><ul>{(es ? ["Diseño visual e interfaces", "UX y arquitectura de contenidos", "Desarrollo web adaptable", "Producto digital y marketing", "Juegos y prototipos web"] : ["Visual and interface design", "UX and content architecture", "Responsive web development", "Digital product and marketing", "Browser games and prototypes"]).map((item) => <li key={item}>{item}</li>)}</ul></section>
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
