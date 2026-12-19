"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { FormEvent } from "react";
import type { Locale } from "@/data/locales";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm({ locale }: { locale: Locale }) {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get("plan");
    const field = document.querySelector<HTMLSelectElement>("#projectType");
    const index = ["websites","ecommerce","web-apps","digital-products","business-systems","gaming-experiences"].indexOf(plan ?? "");
    if (field && !field.value && index >= 0) field.selectedIndex = index + 1;
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Request failed");
      }

      form.reset();
      setState("success");
      setMessage(locale === "es" ? "Gracias. Recibimos su solicitud y responderemos por email." : "Thank you. We received your inquiry and will reply by email.");
    } catch {
      setState("error");
      setMessage(locale === "es" ? "No fue posible enviar el formulario. Puede escribir a contact@lynxvisualdivision.com o usar WhatsApp." : "The form could not be sent. Please email contact@lynxvisualdivision.com or use WhatsApp.");
    }
  }

  const fields = locale === "es" ? {
    name: "Nombre", company: "Empresa (opcional)", country: "País", email: "Email", project: "Tipo de proyecto", budget: "Presupuesto aproximado", timeline: "Fecha o plazo deseado", language: "Idioma preferido", description: "Cuéntenos sobre el proyecto", consent: "Acepto que Lynx use estos datos únicamente para responder a esta solicitud.", submit: "Enviar solicitud", loading: "Enviando…",
  } : {
    name: "Name", company: "Company (optional)", country: "Country", email: "Email", project: "Project type", budget: "Approximate budget", timeline: "Preferred date or timeline", language: "Preferred language", description: "Tell us about the project", consent: "I agree that Lynx may use this information only to reply to this inquiry.", submit: "Send inquiry", loading: "Sending…",
  };

  return (
    <form method="post" action="/api/contact" className="rounded-[1rem] border border-border bg-background/50 p-5 md:p-7" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={fields.name} name="name" required />
        <Field label={fields.company} name="company" />
        <Field label={fields.country} name="country" required />
        <Field label={fields.email} name="email" required type="email" />
        <SelectField label={fields.project} name="projectType" placeholder={locale === "es" ? "Seleccione" : "Select"} required options={locale === "es" ? ["Website", "Ecommerce", "Web App", "Producto digital", "Sistema interno", "Juego interactivo", "Auditoría", "Otro"] : ["Website", "Ecommerce", "Web App", "Digital product", "Business system", "Interactive game", "Audit", "Other"]} />
        <SelectField label={fields.budget} name="budget" placeholder={locale === "es" ? "Seleccione" : "Select"} required options={locale === "es" ? ["Menos de COP 2.000.000", "COP 2.000.000 - 5.000.000", "COP 5.000.000 - 10.000.000", "Más de COP 10.000.000", "Presupuesto internacional en USD", "Necesito orientación"] : ["Under USD 1,000", "USD 1,000 - 2,500", "USD 2,500 - 5,000", "Over USD 5,000", "I need guidance"]} />
        <Field label={fields.timeline} name="timeline" required />
        <SelectField label={fields.language} name="preferredLanguage" placeholder={locale === "es" ? "Seleccione" : "Select"} required options={locale === "es" ? ["Español", "English", "Bilingüe"] : ["English", "Spanish", "Bilingual"]} />
      </div>
      <label className="mt-5 block text-sm font-semibold" htmlFor="description">{fields.description}<span aria-hidden="true"> *</span>
        <textarea className="mt-2 min-h-36 w-full rounded-xl border border-border bg-surface px-4 py-3 text-base text-foreground focus:border-accent focus:outline-none" id="description" maxLength={3000} name="description" required />
      </label>
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Website</label>
        <input autoComplete="off" id="website" name="website" tabIndex={-1} type="text" />
      </div>
      <p className="mt-5 text-sm leading-6">{locale === "es" ? "Resend entrega tu consulta al correo del estudio. " : "Resend delivers your enquiry to the studio inbox. "}<Link className="underline underline-offset-4" href={locale === "es" ? "/es/privacidad" : "/en/privacy"} target="_blank" rel="noreferrer">{locale === "es" ? "Tratamiento de datos (nueva pestaña)" : "Data use (new tab)"}</Link></p>
      <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-muted-strong" htmlFor="consent">
        <input className="mt-1 size-5 shrink-0 accent-[color:var(--accent)]" id="consent" name="consent" required type="checkbox" />
        <span>{fields.consent}</span>
      </label>
      <p className="mt-4 text-xs leading-5 text-muted">{locale === "es" ? "No solicitamos datos sensibles. La información se usa solo para evaluar y responder su consulta." : "We do not request sensitive data. Information is used only to assess and respond to your inquiry."}</p>
      <button className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-accent bg-accent px-6 text-sm font-semibold text-ink transition hover:bg-transparent hover:text-accent disabled:cursor-wait disabled:opacity-65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" disabled={state === "loading"} type="submit">
        {state === "loading" ? fields.loading : fields.submit}
      </button>
      <div aria-live="polite" className={`mt-4 min-h-6 text-sm ${state === "error" ? "text-[#ff9b9b]" : "text-muted-strong"}`} role="status">{message}</div>
    </form>
  );
}

function Field({ label, name, required = false, type = "text" }: { label: string; name: string; required?: boolean; type?: string }) {
  const autocomplete: Record<string, string> = { name: "name", email: "email", country: "country-name", company: "organization" };
  return <label className="block text-sm font-semibold" htmlFor={name}>{label}{required ? <span aria-hidden="true"> *</span> : null}<input autoComplete={autocomplete[name] ?? "off"} spellCheck={type === "email" ? false : undefined} className="mt-2 min-h-12 w-full rounded-xl border border-border bg-surface px-4 text-base text-foreground focus:border-accent focus:outline-none" id={name} maxLength={160} name={name} required={required} type={type} /></label>;
}

function SelectField({ label, name, options, placeholder, required = false }: { label: string; name: string; options: string[]; placeholder: string; required?: boolean }) {
  return <label className="block text-sm font-semibold" htmlFor={name}>{label}{required ? <span aria-hidden="true"> *</span> : null}<select className="mt-2 min-h-12 w-full rounded-xl border border-border bg-surface px-4 text-base text-foreground focus:border-accent focus:outline-none" defaultValue="" id={name} name={name} required={required}><option disabled value="">{placeholder}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>;
}
