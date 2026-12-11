"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { statusLabels, type Locale, type Localized } from "@/data/locales";
import { projectPath, workPath } from "@/lib/routes";

type Result = { slug: string; title: string; category: string; label: string; status: keyof typeof statusLabels };

export function PortfolioIndex({ locale, results, filters }: { locale: Locale; results: Result[]; filters: Record<string, Localized> }) {
  const params = useSearchParams();
  const value = params.get("type") ?? "all";
  const active = Object.hasOwn(filters, value) ? value : "all";
  const [search, setSearch] = useState("");
  const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const query = normalize(search.trim());
  const visible = results.filter((item) => (active === "all" || item.category === active) && normalize(`${item.title} ${item.label}`).includes(query));
  const es = locale === "es";
  const base = workPath(locale);

  return (
    <section id="index" className="ed-index" aria-labelledby="index-title">
      <div className="ed-section-heading">
        <h2 id="index-title">{es ? "Índice de proyectos" : "Project index"}</h2>
        <p role="status">{visible.length} {es ? "proyectos" : "projects"}</p>
      </div>
      <div className="ed-index-controls">
        <nav className="ed-filters" aria-label={es ? "Filtrar el índice" : "Filter the index"}>
          {Object.entries(filters).map(([key, label]) => (
            <Link key={key} scroll={false} aria-current={active === key ? "true" : undefined} href={key === "all" ? `${base}#index` : `${base}?type=${key}#index`}>{label[locale]}</Link>
          ))}
        </nav>
        <input className="ed-search" type="search" aria-label={es ? "Buscar proyectos" : "Search projects"} placeholder={es ? "Buscar proyectos" : "Search projects"} value={search} onChange={(event) => setSearch(event.target.value)} />
      </div>
      {visible.length === 0 ? <p className="ed-empty">{es ? "No hay proyectos que coincidan con la búsqueda." : "No projects match your search."}</p> : null}
      <ul className="ed-index-list" key={active}>
        {visible.map((item) => (
          <li key={item.slug}>
            <Link href={`${projectPath(locale, item.slug)}${active === "all" ? "" : `?from=${active}`}`} prefetch={false}>
              <strong>{item.title}</strong>
              <span>{item.label}</span>
              <span>{statusLabels[item.status][locale]}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
