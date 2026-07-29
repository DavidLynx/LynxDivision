import type { Locale } from "@/data/locales";
import { logoSystems } from "@/data/logos";
import { siteCopy } from "@/data/site";
import { LogoSystemCard } from "@/components/logo/LogoSystemCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

type LogoSystemsSectionProps = {
  locale: Locale;
};

export function LogoSystemsSection({ locale }: LogoSystemsSectionProps) {
  const visibleLogoSystems = logoSystems.filter(
    (item) => !["cafe-leonor", "divinitas", "my-astrology-app"].includes(item.slug),
  );

  return (
    <section className="border-t border-border px-5 py-24 md:px-8" id="logos">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={siteCopy.sections.logos.description[locale]}
          eyebrow={siteCopy.sections.logos.eyebrow[locale]}
          locale={locale}
          title={siteCopy.sections.logos.title[locale]}
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleLogoSystems.map((item) => (
            <LogoSystemCard item={item} key={item.slug} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
