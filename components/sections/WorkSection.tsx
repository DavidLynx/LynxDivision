"use client";

import { useState } from "react";
import type { Locale } from "@/data/locales";
import { projects, type Project, type ProjectFamily } from "@/data/projects";
import { siteCopy } from "@/data/site";
import { ProjectGrid } from "@/components/project/ProjectGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";

type WorkFilter = "all" | Exclude<ProjectFamily, "concepts">;

const INITIAL_PROJECT_COUNT = 6;
const PROJECT_BATCH_SIZE = 6;

const portfolioSlugs = [
  "business-os",
  "nido-canino",
  "astropunk",
  "tasarasas",
  "patapaso",
  "life-xp",
  "aureo-asesoria",
  "brewflow",
  "qr-studio-generator",
  "commentra",
  "neon-dice",
  "sales-radar",
  "ritual-de-tinta",
  "luna-vera",
  "sonrisa-norte",
  "pulsedesk",
  "nebula-forge",
  "my-astrology-app",
  "dark-wallet",
];

const filters: Array<{ id: WorkFilter; es: string; en: string }> = [
  { id: "all", es: "Todo", en: "All" },
  { id: "websites", es: "Websites", en: "Websites" },
  { id: "ecommerce", es: "Ecommerce", en: "Ecommerce" },
  { id: "business-systems", es: "Business", en: "Business" },
  { id: "web-apps", es: "Web Apps", en: "Web Apps" },
  { id: "gaming", es: "Gaming", en: "Gaming" },
];

export function WorkSection({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_PROJECT_COUNT);
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const portfolio = getProjects(portfolioSlugs, bySlug);
  const filteredProjects = filter === "all"
    ? portfolio
    : portfolio.filter((project) => project.families?.includes(filter));
  const visibleProjects = filter === "all"
    ? filteredProjects.slice(0, visibleCount)
    : filteredProjects;
  const remainingCount = filteredProjects.length - visibleProjects.length;
  const activeLabel = filters.find((item) => item.id === filter)?.[locale] ?? "";

  const selectFilter = (nextFilter: WorkFilter) => {
    setFilter(nextFilter);
    setVisibleCount(INITIAL_PROJECT_COUNT);
  };

  return (
    <section className="section-dark border-t border-border px-5 py-24 md:px-8" id="work">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={siteCopy.sections.work.description[locale]}
          eyebrow={siteCopy.sections.work.eyebrow[locale]}
          locale={locale}
          title={siteCopy.sections.work.title[locale]}
        />

        <div className="mb-12 border-y border-border py-5">
          <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">
            {locale === "es" ? "¿Qué necesita resolver?" : "What do you need to solve?"}
          </p>
          <div aria-label={locale === "es" ? "Filtrar portafolio por solución" : "Filter portfolio by solution"} className="flex flex-wrap gap-2" role="group">
            {filters.map((item) => (
              <button
                aria-pressed={filter === item.id}
                className="min-h-11 rounded-full border border-border px-5 text-sm font-semibold text-muted-strong transition hover:border-accent hover:text-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                key={item.id}
                onClick={() => selectFilter(item.id)}
                type="button"
              >
                {item[locale]}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-7 flex flex-col gap-3 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="text-3xl font-semibold md:text-5xl">
              {locale === "es" ? "Soluciones en acción" : "Solutions in action"}
            </h3>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">
              {locale === "es"
                ? "Proyectos publicados, productos propios y conceptos conviven aquí. El estado de cada tarjeta explica qué es; la solución muestra qué problema puede ayudar a resolver."
                : "Live projects, studio products and concepts live together here. Each card states what it is; the solution shows what problem it can help solve."}
            </p>
          </div>
          <span aria-live="polite" className="font-mono text-xs text-muted">
            {locale === "es"
              ? `${visibleProjects.length} de ${filteredProjects.length} · ${activeLabel}`
              : `${visibleProjects.length} of ${filteredProjects.length} · ${activeLabel}`}
          </span>
        </div>

        {visibleProjects.length > 0 ? (
          <div id="portfolio-grid">
            <ProjectGrid locale={locale} projects={visibleProjects} />
          </div>
        ) : (
          <p className="rounded-2xl border border-border bg-surface p-6 text-muted-strong">
            {locale === "es" ? "Aún no hay casos publicados en esta categoría." : "There are no published cases in this category yet."}
          </p>
        )}

        {filter === "all" && remainingCount > 0 ? (
          <div className="mt-10 flex justify-center border-t border-border pt-8">
            <button
              aria-controls="portfolio-grid"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-accent px-6 text-sm font-semibold text-foreground transition hover:bg-accent hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              onClick={() => setVisibleCount((current) => current + PROJECT_BATCH_SIZE)}
              type="button"
            >
              {locale === "es" ? `Ver más proyectos (${remainingCount})` : `View more projects (${remainingCount})`}
              <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-y-1">↓</span>
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function getProjects(slugs: string[], bySlug: Map<string, Project>) {
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((project): project is Project => Boolean(project));
}
