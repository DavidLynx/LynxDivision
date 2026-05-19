import type { Locale } from "@/data/locales";
import { siteCopy } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

type ContactSectionProps = {
  locale: Locale;
};

export function ContactSection({ locale }: ContactSectionProps) {
  const mailSubject =
    locale === "es"
      ? "Consulta para Lynx Visual Division"
      : "Project inquiry for Lynx Visual Division";
  const whatsappMessage =
    locale === "es"
      ? "Hola, quiero hablar sobre un proyecto para Lynx Visual Division."
      : "Hi, I would like to talk about a project for Lynx Visual Division.";
  const whatsappHref = `${siteCopy.contact.whatsapp.href}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  return (
    <section className="border-t border-border px-5 py-24 md:px-8" id="contact">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={siteCopy.sections.contact.description[locale]}
          eyebrow={siteCopy.sections.contact.eyebrow[locale]}
          locale={locale}
          title={siteCopy.sections.contact.title[locale]}
        />
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="grid gap-4">
            <div className="group relative overflow-hidden rounded-[1.25rem] border border-[#57d99b]/50 bg-surface/80 p-6 shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:border-accent hover:bg-surface md:p-7">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#57d99b] via-accent to-transparent opacity-80"
              />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                WhatsApp
              </p>
              <a
                aria-label={
                  locale === "es"
                    ? "Hablar por WhatsApp sobre un proyecto para Lynx Visual Division"
                    : "Contact on WhatsApp about a project for Lynx Visual Division"
                }
                className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-full border border-[#57d99b]/70 bg-background/80 px-5 text-sm font-semibold text-foreground shadow-[0_0_28px_rgba(87,217,155,0.1)] transition hover:border-accent hover:bg-surface hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                href={whatsappHref}
                rel="noreferrer"
                target="_blank"
              >
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-[#57d99b]"
                />
                {locale === "es" ? "Hablar por WhatsApp" : "Contact on WhatsApp"}
              </a>
              <p className="mt-4 text-sm leading-6 text-muted">
                {locale === "es"
                  ? "Contacto directo para proyectos, auditorias y renovaciones de marca con una primera conversacion clara."
                  : "Direct contact for projects, audits, and brand refreshes with a clear first conversation."}
              </p>
              <p className="mt-5 font-mono text-xs text-muted-strong">
                {siteCopy.contact.whatsapp.label}
              </p>
            </div>
            <div className="rounded-[1.25rem] border border-border bg-background/50 p-6 md:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
                Email
              </p>
              <a
                className="mt-4 block break-words text-xl font-semibold underline-offset-4 hover:text-accent hover:underline"
                href={`mailto:${siteCopy.contact.email}?subject=${encodeURIComponent(
                  mailSubject,
                )}`}
              >
                {siteCopy.contact.email}
              </a>
            </div>
          </div>
          <div className="grid gap-3">
            {siteCopy.contact.options.map((option) => (
              <div
                className="rounded-[1.25rem] border border-border bg-background/50 p-5 text-lg font-semibold md:p-6"
                key={option.en}
              >
                {option[locale]}
              </div>
            ))}
            <div className="mt-2 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full border border-[#57d99b]/70 bg-background/80 px-5 py-2 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                href={whatsappHref}
                rel="noreferrer"
                target="_blank"
              >
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-[#57d99b]"
                />
                {locale === "es" ? "Hablar por WhatsApp" : "Contact on WhatsApp"}
              </a>
              <Button
                href={`mailto:${siteCopy.contact.email}?subject=${encodeURIComponent(
                  mailSubject,
                )}`}
                variant="secondary"
              >
                {locale === "es" ? "Enviar email" : "Send email"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
