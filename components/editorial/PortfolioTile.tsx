import Image from "next/image";
import Link from "next/link";
import { statusLabels, type Locale } from "@/data/locales";
import type { Project } from "@/data/projects";
import { projectPath } from "@/lib/routes";

export function PortfolioTile({ project, locale, lead = false }: { project: Project; locale: Locale; lead?: boolean }) {
  const es = locale === "es";
  const path = projectPath(locale, project.slug);
  return (
    <article className={`ed-tile${lead ? " ed-tile-lead" : ""}`}>
      <Link href={path} prefetch={false}>
        <div className={`ed-tile-media ed-media-${project.slug}`}>
          {project.coverImage ? (
            <Image src={project.coverImage} alt="" fill sizes={lead ? "(max-width: 760px) 96vw, (max-width: 1500px) 68vw, 1000px" : "(max-width: 760px) 96vw, (max-width: 1500px) 47vw, 680px"} preload={lead} />
          ) : <span className="ed-title-plate" aria-hidden="true">{project.title}</span>}
        </div>
        <div className="ed-tile-caption">
          <div>
            <p className="ed-tile-status">{project.category[locale][0]} <span>·</span> {statusLabels[project.status][locale]}</p>
            <h2>{project.title}</h2>
          </div>
          <span className="ed-arrow" aria-hidden="true">→</span>
        </div>
        <span className="sr-only">{es ? "Ver caso" : "View case"}</span>
      </Link>
    </article>
  );
}
