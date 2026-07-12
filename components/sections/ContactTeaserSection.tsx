import type { Locale } from "@/data/locales";
import { Button } from "@/components/ui/Button";

export function ContactTeaserSection({ locale }: { locale: Locale }) {
  return (
    <section className="section-dark border-t border-border px-5 py-20 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase text-accent">{locale === "es" ? "Nuevo proyecto" : "New project"}</p>
          <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">{locale === "es" ? "Conversemos sobre lo que necesita construir." : "Let us talk about what you need to build."}</h2>
        </div>
        <Button href={locale === "es" ? "/es/contacto" : "/en/contact"}>{locale === "es" ? "Solicitar una propuesta" : "Request a proposal"}</Button>
      </div>
    </section>
  );
}
