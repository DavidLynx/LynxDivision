import type { Locale } from "@/data/locales";
import { Button } from "@/components/ui/Button";

export function ContactTeaserSection({ locale }: { locale: Locale }) {
  return (
    <section className="section-dark border-t border-border px-5 py-20 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase text-accent">{locale === "es" ? "Nuevo proyecto" : "New project"}</p>
          <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">{locale === "es" ? "¿Qué necesita vender, ordenar o mejorar hoy?" : "What do you need to sell, organize or improve today?"}</h2>
        </div>
        <Button href={locale === "es" ? "/es/contacto" : "/en/contact"}>{locale === "es" ? "Contar mi necesidad" : "Share my needs"}</Button>
      </div>
    </section>
  );
}
