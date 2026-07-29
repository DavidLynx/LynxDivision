"use client";

import { useState } from "react";
import type { Locale } from "@/data/locales";
import { projects, type Project } from "@/data/projects";
import { siteCopy } from "@/data/site";
import { ProjectGrid } from "@/components/project/ProjectGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";

type WorkFilter = "all" | "project" | "concept";

const projectSlugs = [
  "nido-canino",
  "astropunk",
  "tasarasas",
  "dark-wallet",
  "life-xp",
  "qr-studio-generator",
  "commentra",
  "neon-dice",
  "sales-radar",
  "my-astrology-app",
  "cafe-leonor",
];

const conceptSlugs = [
  "patapaso",
  "ritual-de-tinta",
  "aureo-asesoria",
  "brewflow",
  "luna-vera",
  "sonrisa-norte",
  "pulsedesk",
  "nebula-forge",
];

export function WorkSection({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const realProjects = projectSlugs.map((slug) => bySlug.get(slug)).filter((project): project is NonNullable<typeof project> => Boolean(project));
  const concepts = conceptSlugs.map((slug) => bySlug.get(slug)).filter((project): project is NonNullable<typeof project> => Boolean(project));
  const filters: Array<{ id: WorkFilter; es: string; en: string }> = [
    { id: "all", es: "Todo", en: "All" },
    { id: "project", es: "Proyectos", en: "Projects" },
    { id: "concept", es: "Conceptos", en: "Concepts" },
  ];

  return (
    <section className="section-dark border-t border-border px-5 py-24 md:px-8" id="work">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={siteCopy.sections.work.description[locale]}
          eyebrow={siteCopy.sections.work.eyebrow[locale]}
          locale={locale}
          title={siteCopy.sections.work.title[locale]}
        />

        <div aria-label={locale === "es" ? "Filtrar portfolio" : "Filter portfolio"} className="mb-12 flex flex-wrap gap-2" role="group">
          {filters.map((item) => (
            <button
              aria-pressed={filter === item.id}
              className="min-h-11 rounded-full border border-border px-5 text-sm font-semibold text-muted-strong transition hover:border-accent hover:text-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              key={item.id}
              onClick={() => setFilter(item.id)}
              type="button"
            >
              {item[locale]}
            </button>
          ))}
        </div>

        {filter !== "concept" ? (
          <PortfolioGroup
            description={locale === "es" ? "Productos, sitios y sistemas construidos por Lynx. Algunos son proyectos propios o prototipos publicados; las etiquetas aclaran su estado." : "Products, websites and systems built by Lynx. Some are studio products or live prototypes; labels make their status clear."}
            locale={locale}
            projects={realProjects}
            title={locale === "es" ? "Proyectos construidos" : "Built projects"}
          />
        ) : null}

        {filter !== "project" ? (
          <PortfolioGroup
            description={locale === "es" ? "Ocho propuestas visuales para sectores concretos. Demuestran alcance y direccion de producto; no se presentan como clientes contratados." : "Eight visual proposals for specific industries. They demonstrate product direction and scope; they are not presented as commissioned clients."}
            locale={locale}
            projects={concepts}
            title={locale === "es" ? "Conceptos y soluciones de muestra" : "Concepts and sample solutions"}
          />
        ) : null}
      </div>
    </section>
  );
}

function PortfolioGroup({ description, locale, projects, title }: { description: string; locale: Locale; projects: Project[]; title: string }) {
  return (
    <div className="mb-20 last:mb-0">
      <div className="mb-7 flex flex-col gap-3 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="text-3xl font-semibold md:text-5xl">{title}</h3>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">{description}</p>
        </div>
        <span className="font-mono text-xs text-muted">{String(projects.length).padStart(2, "0")}</span>
      </div>
      <ProjectGrid locale={locale} projects={projects} />
    </div>
  );
}
