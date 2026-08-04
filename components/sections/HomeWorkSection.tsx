import type { Locale } from "@/data/locales";
import { projects } from "@/data/projects";
import { ProjectGrid } from "@/components/project/ProjectGrid";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

const featuredSlugs = [
  "business-os",
  "tasarasas",
  "ritual-de-tinta",
  "nido-canino",
  "patapaso",
  "aureo-asesoria",
  "sonrisa-norte",
  "astropunk",
];

export function HomeWorkSection({ locale }: { locale: Locale }) {
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const featured = featuredSlugs.map((slug) => bySlug.get(slug)).filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <section className="section-dark border-t border-border px-5 py-24 md:px-8" id="work">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={locale === "es" ? "Desde una web que genera confianza hasta una plataforma que conecta clientes, empleados y procesos. Cada caso responde a una necesidad distinta." : "From a website that builds trust to a platform connecting clients, employees and processes. Each case answers a different need."}
          eyebrow={locale === "es" ? "Proyectos destacados" : "Featured work"}
          locale={locale}
          title={locale === "es" ? "Una solución distinta para cada reto de negocio." : "A different solution for every business challenge."}
        />
        <ProjectGrid locale={locale} projects={featured} />
        <div className="mt-10">
          <Button href={locale === "es" ? "/es/proyectos" : "/en/work"}>{locale === "es" ? "Encontrar una solución similar" : "Find a similar solution"}</Button>
        </div>
      </div>
    </section>
  );
}
