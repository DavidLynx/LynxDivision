import type { Locale } from "@/data/locales";
import { projects } from "@/data/projects";
import { siteCopy } from "@/data/site";
import { ProjectGrid } from "@/components/project/ProjectGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";

type WorkSectionProps = {
  locale: Locale;
};

export function WorkSection({ locale }: WorkSectionProps) {
  const webAppOrder = [
    "dark-wallet",
    "life-xp",
    "qr-studio-generator",
    "commentra",
    "my-astrology-app",
    "neon-dice",
  ];
  const websiteOrder = [
    "tasarasas",
    "nido-canino",
    "sales-radar",
    "divinitas",
    "placeholder-website-1",
    "placeholder-website-2",
  ];
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const webApps = webAppOrder
    .map((slug) => bySlug.get(slug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));
  const websites = websiteOrder
    .map((slug) => bySlug.get(slug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <section className="border-t border-border px-5 py-24 md:px-8" id="work">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={siteCopy.sections.work.description[locale]}
          eyebrow={siteCopy.sections.work.eyebrow[locale]}
          locale={locale}
          title={siteCopy.sections.work.title[locale]}
        />
        <div className="space-y-16">
          <div>
            <div className="mb-6 flex flex-col gap-3 border-b border-border pb-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-accent">
                  {siteCopy.groups.websites.kicker[locale]}
                </p>
                <h3 className="mt-2 text-2xl font-semibold">
                  {siteCopy.groups.websites.title[locale]}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                  {siteCopy.groups.websites.description[locale]}
                </p>
              </div>
              <span className="font-mono text-xs text-muted">
                {String(websites.length).padStart(2, "0")}
              </span>
            </div>
            <ProjectGrid locale={locale} projects={websites} />
          </div>
          <div>
            <div className="mb-6 flex flex-col gap-3 border-b border-border pb-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-accent">
                  {siteCopy.groups.webApps.kicker[locale]}
                </p>
                <h3 className="mt-2 text-2xl font-semibold">
                  {siteCopy.groups.webApps.title[locale]}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                  {siteCopy.groups.webApps.description[locale]}
                </p>
              </div>
              <span className="font-mono text-xs text-muted">
                {String(webApps.length).padStart(2, "0")}
              </span>
            </div>
            <ProjectGrid locale={locale} projects={webApps} />
          </div>
        </div>
      </div>
    </section>
  );
}
