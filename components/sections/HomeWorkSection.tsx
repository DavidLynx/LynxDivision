import type { Locale } from "@/data/locales";
import { projects } from "@/data/projects";
import { ProjectGrid } from "@/components/project/ProjectGrid";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

const featuredSlugs = ["nido-canino", "astropunk", "tasarasas", "dark-wallet", "patapaso", "aureo-asesoria", "brewflow", "pulsedesk"];

export function HomeWorkSection({ locale }: { locale: Locale }) {
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const featured = featuredSlugs.map((slug) => bySlug.get(slug)).filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <section className="section-dark border-t border-border px-5 py-24 md:px-8" id="work">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={locale === "es" ? "Productos publicados, marcas reales y conceptos que muestran el rango de trabajo sin presentar demos como clientes." : "Live products, real brands and concepts that show the range of work without presenting demos as clients."}
          eyebrow={locale === "es" ? "Proyectos destacados" : "Featured work"}
          locale={locale}
          title={locale === "es" ? "El portfolio es la prueba." : "The work is the proof."}
        />
        <ProjectGrid locale={locale} projects={featured} />
        <div className="mt-10">
          <Button href={locale === "es" ? "/es/proyectos" : "/en/work"}>{locale === "es" ? "Explorar todos los proyectos" : "Explore all projects"}</Button>
        </div>
      </div>
    </section>
  );
}
