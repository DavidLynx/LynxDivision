import Link from "next/link";
import type { Locale } from "@/data/locales";
import { author, featuredProjects, getPortfolioProject, portfolioCategory, portfolioProjects } from "@/data/portfolio";
import { logoSystems } from "@/data/logos";
import type { Project } from "@/data/projects";
import { projectPath, workPath } from "@/lib/routes";
import { ContactSection } from "@/components/sections/ContactSection";
import { PortfolioShell } from "./PortfolioShell";
import { Showcase, type ShowcaseItem } from "./Showcase";
import { StudioHero } from "./StudioHero";
import { StudioFunnel } from "./StudioFunnel";
import { IdentityPreview } from "./IdentityPreview";
import { GamesStory, ToolsStory } from "./StudioStories";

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
    ? ["sales-radar", "qr-studio-generator", "commentra", "life-xp"].flatMap((slug) => getPortfolioProject(slug) ?? [])
    : portfolioProjects.filter((item) => portfolioCategory(item) === "product" && item.slug !== "neon-dice").sort((a, b) => Number(a.slug === "life-xp") - Number(b.slug === "life-xp"));
  return (
    <div className="ed-width studio-collections" id="index">
      <Showcase locale={locale} id="websites" layout="wide" title={es ? "Sitios y tiendas" : "Websites and stores"}
        intro={es ? "Casos para explicar servicios, generar confianza o abrir un nuevo canal de venta." : "Projects that explain services, build trust or open a new sales channel."} items={websites.map((item) => showcaseItem(item, locale))} />
      {isHome ? <ToolsStory locale={locale} /> : null}
      <Showcase locale={locale} id="products" layout={isHome ? "tools-compact" : "tools"} title={es ? "Herramientas digitales" : "Digital tools"}
        intro={es ? "Ejemplos de cómo una herramienta puede ordenar un proceso, medir qué está fallando o ahorrar trabajo manual." : "Examples of tools that organise a workflow, identify what needs fixing or reduce manual work."} items={tools.map((item) => showcaseItem(item, locale))} />
    </div>
  );
}

function GamesCollection({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const games = portfolioProjects.filter((item) => portfolioCategory(item) === "games").map((item) => showcaseItem(item, locale));
  return (
    <div className="studio-game-chapter">
      <div className="ed-width studio-funnel-section">
        <Showcase locale={locale} id="games" layout="games" title={es ? "Juegos que desarrollo" : "Games I’m building"}
          intro={es ? "Proyectos de narrativa, simulación y estrategia. Selecciona un juego para ver su premisa y abrir la demo cuando esté disponible." : "Narrative, simulation and strategy projects. Select a game to read its premise and open the demo when available."}
          items={games}>
          <GamesStory locale={locale} />
        </Showcase>
      </div>
    </div>
  );
}

const identitySamples = ["lynx-division", "nido-canino", "tasarasas", "cafe-leonor"].flatMap((slug) => {
  const entry = logoSystems.find((logo) => logo.slug === slug);
  const image = entry?.wordmarkSrc ?? entry?.logoSrc ?? entry?.markSrc;
  return entry && image ? [{ slug, name: slug === "cafe-leonor" ? "Café Leonor" : entry.name, image, inverted: slug === "lynx-division" }] : [];
});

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
      <WebCollections locale={locale} isHome />
      <StudioFunnel locale={locale} />
      <IdentityPreview locale={locale} samples={identitySamples} />
      <GamesCollection locale={locale} />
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
      <WebCollections locale={locale} />
      <GamesCollection locale={locale} />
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
            <ul><li><Link href={`/${locale}#games`}>{es ? "Explorar mis juegos" : "Explore my games"}</Link></li><li><Link href={`/${locale}#logos`}>{es ? "Ver mis trabajos de identidad" : "See my identity work"}</Link></li></ul>
          </section>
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
