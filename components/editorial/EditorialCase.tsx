import { Clip } from "./Media";
import { demo } from "@/data/stories";
import Image from "next/image";
import { projectViews } from "@/data/projectViews";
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
  const collection = portfolioProjects.filter(item => portfolioCategory(item) === portfolioCategory(project) && item.slug !== "neon-dice");
  const start = collection.findIndex(item => item.slug === project.slug) + 1;
  const related = [...collection.slice(start), ...collection.slice(0, start)].slice(0, 2);
  const views = projectViews(project.slug, locale);
  const original = [project.coverImage, ...project.galleryImages, project.mobileImage].filter((src): src is string => !!src);
  const extras = views.length ? (game ? original.slice(0, 1) : []) : original;
  const images = [
    ...views.map(view => ({ ...view, alt: project.title + ": " + view.caption })),
    ...[...new Set(extras)].filter(src => !views.some(v => v.src === src)).map((src, i) => ({
      src, mobile: project.slug === "aftertown" || src === project.mobileImage,
      caption: game ? (es ? "Vista del juego" : "Game view") : project.slug === "divinitas" ? (es ? "Fotografía de producto" : "Product photography") : project.title + " · " + (i + 1),
      alt: i === 0 && project.imageAlt ? project.imageAlt[locale] : project.title + " · " + (i + 1),
    })),
  ];
  const companion = views.find(v => v.mobile);
  const hero = game && views.length && project.slug !== "factory-protocol" && project.slug !== "aftertown"
    ? views.find(view => /-(endless|board|overview|network)\.webp$/.test(view.src))
    : undefined;
  const stack = project.slug === "lynx-beats" ? project.tags[locale] : caseStudy?.stack;

  return (
    <PortfolioShell current={game ? "games" : "case"} locale={locale} pathname={projectPath(locale, project.slug)}>
      <article className={`ed-case ed-case-${project.slug}`} data-kind={portfolioCategory(project)}>
        <div className="ed-width">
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
        {project.coverImage && <div className={`edition-stage${companion ? " has-mobile" : ""}`}>
          <Image className="edition-desktop" src={hero?.src ?? project.coverImage} alt={hero?.caption ?? project.imageAlt?.[locale] ?? project.title} width={1440} height={900} sizes="(max-width: 760px) 92vw, 70vw" unoptimized={!!hero || project.coverImage.startsWith("/assets/edition/")} preload />
          {companion && <Image className="edition-phone" src={companion.src} alt={companion.caption} width={390} height={844} unoptimized />}
        </div>}
        <div className="ed-case-grid">
          <section><h2>{es ? "Contexto" : "Context"}</h2><p>{caseStudy?.problem[locale] ?? project.story[locale]}</p></section>
          {contribution ? <section><h2>{es ? "Mi aporte" : "My contribution"}</h2><p>{contribution}</p></section> : null}
          <section><h2>{es ? "Decisiones de diseño y producto" : "Design and product decisions"}</h2><p>{caseStudy?.solution[locale] ?? project.impact[locale]}</p></section>
          {caseStudy ? <section><h2>{es ? "Resultado" : "Outcome"}</h2><p>{caseStudy.result[locale]}</p></section> : null}
          {stack?.length ? <section><h2>{es ? "Tecnología" : "Technology"}</h2><p>{stack.join(" · ")}</p></section> : null}
          {project.capabilities?.[locale].length ? <section><h2>{project.collection === "concept" ? (es ? "Alcance propuesto" : "Proposed scope") : (es ? "Funciones" : "Features")}</h2><p>{project.capabilities[locale].join(" · ")}</p></section> : null}
          {game && project.liveUrl ? <section><h2>{es ? "Cómo abrirlo" : "How to open it"}</h2><p>{es ? "Abre el juego en una pestaña aparte. Si usa WebGL, prueba un navegador de escritorio con aceleración gráfica. Consulta los controles en la pantalla del juego." : "Open the game in a separate tab. If it uses WebGL, try a desktop browser with graphics acceleration. See the game screen for controls."}</p>{project.slug === "factory-protocol" ? <p><a href="https://d3db3oii6pb4ri.cloudfront.net/factory-pro/plan.html" target="_blank" rel="noreferrer">{es ? "Plan de trabajo de Factory Protocol" : "Factory Protocol development plan"} ↗</a></p> : null}</section> : null}
        </div>
        </div>
        {demo(project.slug) && project.slug !== "lynx-beats" && <figure className="ed-width edition-video">
          <figcaption><h2>{es?"En movimiento":"In motion"}</h2><p>{project.impact[locale]}</p></figcaption>
          <Clip item={{slug:project.slug,title:project.title,image:project.coverImage}} locale={locale} />
        </figure>}
        {images.length > 0 && <CaseGallery images={images} locale={locale} title={project.title} />}
        {project.slug === "lynx-beats" && <figure className="ed-width edition-video">
          <figcaption><h2>{es ? "Sin pausar la música" : "Keep the music playing"}</h2>
            <p>{es ? "Demo sin sonido. Se inicia una mezcla, se abre la pista y se vuelve a la biblioteca y al buscador. La cola y el progreso permanecen visibles." : "Silent demo. Start a mix, open the current track, then return to the library and search. The queue and playback progress stay in view."}</p>
          </figcaption>
          <video controls playsInline muted preload="none" poster="/assets/edition/lynx-beats-library.webp" src="/assets/edition/lynx-beats.webm" aria-label={es ? "Recorrido por Lynx Beats" : "Lynx Beats walkthrough"} />
        </figure>}
        <section className="ed-width ed-related"><h2>{es ? "Explorar otros proyectos" : "Explore other projects"}</h2>{related.map((item) => <Link key={item.slug} href={projectPath(locale, item.slug)}>{item.title} <span aria-hidden="true">→</span></Link>)}
          {!game ? <Link className="ed-button ed-primary" href={es ? "/es/contacto" : "/en/contact"}>{es ? "Hablemos de tu proyecto" : "Talk about your project"}</Link> : null}
        </section>
      </article>
    </PortfolioShell>
  );
}
