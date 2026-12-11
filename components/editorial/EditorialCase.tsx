import Link from "next/link";
import { Suspense } from "react";
import { statusLabels, type Locale } from "@/data/locales";
import { contributions, portfolioCategory, portfolioProjects } from "@/data/portfolio";
import type { Project } from "@/data/projects";
import { gamesPath, projectPath, workPath } from "@/lib/routes";
import { CaseGallery } from "./CaseGallery";
import { CaseBackLink } from "./CaseBackLink";
import { PortfolioShell } from "./PortfolioShell";

export function EditorialCase({ locale, project }: { locale: Locale; project: Project }) {
  const es = locale === "es";
  const game = portfolioCategory(project) === "games";
  const caseStudy = project.caseStudy;
  const contribution = contributions[project.slug]?.[locale];
  const related = portfolioProjects.filter((item) => item.slug !== project.slug && portfolioCategory(item) === portfolioCategory(project)).slice(0, 2);
  const images = [...new Set([project.coverImage, ...project.galleryImages, project.mobileImage].filter((src): src is string => Boolean(src)))].map((src, index) => ({
    src,
    alt: index === 0 && project.imageAlt ? project.imageAlt[locale] : es ? `Imagen ${index + 1} de ${project.title}` : `${project.title} image ${index + 1}`,
  }));

  return (
    <PortfolioShell current={game ? "games" : "case"} locale={locale} pathname={projectPath(locale, project.slug)}>
      <article className={`ed-width ed-case ed-case-${project.slug}`}>
        <Suspense fallback={<Link className="ed-back" href={game ? gamesPath(locale) : `${workPath(locale)}#index`}>← {game ? (es ? "Volver a juegos" : "Back to games") : (es ? "Volver a proyectos" : "Back to projects")}</Link>}>
          <CaseBackLink locale={locale} game={game} />
        </Suspense>
        <header className="ed-intro ed-case-intro">
          <div>
            <p className="ed-kicker">{project.category[locale][0]} <span> / </span> {statusLabels[project.status][locale]}</p>
            <h1>{project.title}</h1>
          </div>
          <div className="ed-intro-aside">
            <p>{project.description[locale]}</p>
            {project.liveUrl ? <a className="ed-button ed-primary" href={project.liveUrl} target="_blank" rel="noreferrer">{game ? (es ? "Abrir juego" : "Open game") : project.ctaLabel?.[locale] ?? (es ? "Visitar sitio" : "Visit website")} <span aria-hidden="true">↗</span></a> : null}
          </div>
        </header>
        {images.length ? <CaseGallery images={images} locale={locale} title={project.title} /> : null}
        <div className="ed-case-grid">
          <section><h2>{es ? "Contexto" : "Context"}</h2><p>{caseStudy?.problem[locale] ?? project.story[locale]}</p></section>
          {contribution ? <section><h2>{es ? "Mi aporte" : "My contribution"}</h2><p>{contribution}</p></section> : null}
          <section><h2>{es ? "Decisiones de diseño y producto" : "Design and product decisions"}</h2><p>{caseStudy?.solution[locale] ?? project.impact[locale]}</p></section>
          {caseStudy ? <section><h2>{es ? "Resultado" : "Outcome"}</h2><p>{caseStudy.result[locale]}</p></section> : null}
          {game && project.liveUrl ? <section><h2>{es ? "Cómo abrirlo" : "How to open it"}</h2><p>{es ? "Abre el juego en una pestaña aparte. Si usa WebGL, prueba un navegador de escritorio con aceleración gráfica. Consulta los controles en la pantalla del juego." : "Open the game in a separate tab. If it uses WebGL, try a desktop browser with graphics acceleration. See the game screen for controls."}</p>{project.slug === "factory-protocol" ? <p><a href="https://d3db3oii6pb4ri.cloudfront.net/factory-pro/plan.html" target="_blank" rel="noreferrer">{es ? "Plan de trabajo de Factory Protocol" : "Factory Protocol development plan"} ↗</a></p> : null}</section> : null}
        </div>
        <section className="ed-related"><h2>{es ? "Explorar otros proyectos" : "Explore other projects"}</h2>{related.map((item) => <Link key={item.slug} href={projectPath(locale, item.slug)}>{item.title} <span aria-hidden="true">→</span></Link>)}
          {!game ? <Link className="ed-button ed-primary" href={es ? "/es/contacto" : "/en/contact"}>{es ? "Hablemos de tu proyecto" : "Talk about your project"}</Link> : null}
        </section>
      </article>
    </PortfolioShell>
  );
}
