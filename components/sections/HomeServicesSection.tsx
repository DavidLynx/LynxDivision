import type { Locale } from "@/data/locales";
import { serviceCategories } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function HomeServicesSection({ locale }: { locale: Locale }) {
  return (
    <section className="section-soft border-t border-border px-5 py-24 md:px-8" id="services">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={locale === "es" ? "Cada proyecto parte de una solución base y suma solo los módulos que necesita." : "Each project starts with a clear base and adds only the modules it needs."}
          eyebrow={locale === "es" ? "Servicios" : "Services"}
          locale={locale}
          title={locale === "es" ? "Cuatro formas de construir lo que su negocio necesita." : "Four ways to build what your business needs."}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {serviceCategories.map((service, index) => (
            <article className="border-t border-border py-6 md:grid md:grid-cols-[5rem_1fr] md:gap-5" key={service.slug}>
              <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl font-semibold">{service.title[locale]}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{service.description[locale]}</p>
                <p className="mt-4 font-mono text-xs text-muted-strong">{service.pricing.cop} / {service.pricing.usd}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <Button href={locale === "es" ? "/es/servicios" : "/en/services"}>{locale === "es" ? "Ver servicios y módulos" : "View services and modules"}</Button>
        </div>
      </div>
    </section>
  );
}
