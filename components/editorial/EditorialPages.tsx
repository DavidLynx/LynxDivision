import { Suspense } from "react";
import Link from "next/link";
import type { Locale } from "@/data/locales";
import { author, featuredProjects, portfolioCategory, portfolioFilters, portfolioProjects } from "@/data/portfolio";
import { projectPath, workPath } from "@/lib/routes";
import { ContactSection } from "@/components/sections/ContactSection";
import { PortfolioIndex } from "./PortfolioIndex";
import { PortfolioShell } from "./PortfolioShell";
import { PortfolioTile } from "./PortfolioTile";

export function EditorialHome({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <PortfolioShell current="home" locale={locale} pathname={`/${locale}`}>
      <div className="ed-width">
        <section className="ed-intro ed-home-intro" aria-labelledby="home-title">
          <div>
            <p className="ed-kicker">{es ? "PORTAFOLIO PERSONAL" : "PERSONAL PORTFOLIO"} <span> / </span> {author}</p>
            <h1 id="home-title">{es ? <>Diseño y desarrollo <em>web.</em></> : <>Web design <em>& development.</em></>}</h1>
          </div>
          <div className="ed-intro-aside">
            <p>{es ? "Soy Juan David. Diseño y construyo sitios, productos digitales y juegos para navegador. Mi enfoque combina experiencia de usuario, producto y marketing." : "I’m Juan David. I design and build websites, digital products and browser games, with a focus on user experience, product and marketing."}</p>
            <div className="ed-actions">
              <Link className="ed-button ed-primary" href={workPath(locale)}>{es ? "Explorar proyectos" : "Explore projects"} <span aria-hidden="true">↗</span></Link>
              <Link className="ed-button" href={es ? "/es/nosotros" : "/en/about"}>{es ? "Ver CV" : "View CV"}</Link>
            </div>
          </div>
        </section>
        <section aria-labelledby="selected-title">
          <div className="ed-section-heading"><h2 id="selected-title">{es ? "Trabajo seleccionado" : "Selected work"}</h2><Link href={`${workPath(locale)}#index`}>{es ? "Ver índice" : "View index"} <span aria-hidden="true">↘</span></Link></div>
          <div className="ed-front-grid">
            {featuredProjects.slice(0, 2).map((project, index) => <PortfolioTile key={project.slug} project={project} locale={locale} lead={index === 0} />)}
          </div>
          <div className="ed-secondary-grid">
            {featuredProjects.slice(2).map((project) => <PortfolioTile key={project.slug} project={project} locale={locale} />)}
          </div>
        </section>
        <div className="ed-endline"><Link className="ed-button" href={workPath(locale)}>{es ? "Todos los proyectos" : "All projects"} <span aria-hidden="true">↗</span></Link></div>
      </div>
    </PortfolioShell>
  );
}

const indexEntries = portfolioProjects.map((project) => ({
  slug: project.slug, title: project.title, category: portfolioCategory(project), label: project.category, status: project.status,
}));

export function EditorialWork({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const results = indexEntries.map(({ label, ...entry }) => ({ ...entry, label: label[locale][0] }));
  return (
    <PortfolioShell current="work" locale={locale} pathname={workPath(locale)}>
      <div className="ed-width">
        <section className="ed-intro ed-work-intro" aria-labelledby="work-title">
          <h1 id="work-title">{es ? "Proyectos" : "Projects"}<em>.</em></h1>
          <div className="ed-intro-aside"><p>{es ? "Sitios, productos digitales y juegos. Explora las decisiones y el trabajo detrás de cada pieza." : "Websites, digital products and games. Explore the decisions and work behind each piece."}</p></div>
        </section>
        <nav className="ed-filters ed-quick-filters" aria-label={es ? "Explorar por disciplina" : "Browse by discipline"}>
          {Object.entries(portfolioFilters).map(([key, label]) => <Link key={key} href={`${workPath(locale)}${key === "all" ? "" : `?type=${key}`}#index`}>{label[locale]} <span aria-hidden="true">↘</span></Link>)}
        </nav>
        <div className="ed-front-grid">
          {featuredProjects.slice(0, 2).map((project, index) => <PortfolioTile key={project.slug} project={project} locale={locale} lead={index === 0} />)}
        </div>
        <Suspense fallback={<section id="index" className="ed-index"><div className="ed-section-heading"><h2>{es ? "Índice de proyectos" : "Project index"}</h2></div><ul className="ed-index-list">{results.map((item) => <li key={item.slug}><Link href={projectPath(locale, item.slug)}><strong>{item.title}</strong><span>{item.label}</span></Link></li>)}</ul></section>}>
          <PortfolioIndex locale={locale} filters={portfolioFilters} results={results} />
        </Suspense>
      </div>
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
