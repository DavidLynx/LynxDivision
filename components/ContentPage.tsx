import type { Locale } from "@/data/locales";
import { StudioShell } from "@/components/StudioShell";
import { PageIntro } from "@/components/ui/PageIntro";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { IdentitySection } from "@/components/sections/IdentitySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { LogoSystemsSection } from "@/components/sections/LogoSystemsSection";

export type ContentPageKind = "services" | "pricing" | "work" | "about" | "identity" | "contact";

const pageCopy = {
  services: {
    eyebrow: { es: "Soluciones", en: "Solutions" },
    title: { es: "Una solución clara para el problema que hoy limita su negocio.", en: "A clear solution for the problem limiting your business today." },
    description: { es: "Podemos ayudarle a generar confianza, vender online, organizar procesos o convertir una idea en producto. El alcance se define alrededor de la necesidad, no de una lista genérica de funciones.", en: "We can help you build trust, sell online, organize processes or turn an idea into a product. Scope is shaped around the need, not a generic feature list." },
  },
  pricing: {
    eyebrow: { es: "Precios", en: "Pricing" },
    title: { es: "Puntos de partida para definir una propuesta realista.", en: "Starting points for a realistic proposal." },
    description: { es: "Colombia tiene precios propios en COP. Los proyectos internacionales usan una base en USD y se confirman siempre por propuesta.", en: "Colombia has dedicated COP pricing. International projects use USD base pricing and are always confirmed in a proposal." },
  },
  work: {
    eyebrow: { es: "Portfolio", en: "Portfolio" },
    title: { es: "Casos que muestran cómo una necesidad puede convertirse en una solución útil.", en: "Cases showing how a need can become a useful solution." },
    description: { es: "Explore ejemplos para vender mejor, generar confianza, ordenar una operación o construir un producto digital. El estado de cada caso indica si está publicado, en evolución o es conceptual.", en: "Explore examples for selling better, building trust, organizing operations or creating a digital product. Each case states whether it is live, evolving or conceptual." },
  },
  about: {
    eyebrow: { es: "Nosotros", en: "About" },
    title: { es: "Un estudio que conecta estrategia, diseño y desarrollo.", en: "A studio connecting strategy, design and development." },
    description: { es: "Lynx trabaja con un proceso directo: entender el negocio, definir el alcance, construir con criterio y revisar antes de lanzar.", en: "Lynx works through a direct process: understand the business, define scope, build with intent and review before launch." },
  },
  identity: {
    eyebrow: { es: "Identidad", en: "Identity" },
    title: { es: "La historia y el sistema visual de Lynx Division.", en: "The story and visual system of Lynx Division." },
    description: { es: "Una marca basada en visión, precisión y movimiento, preparada para funcionar desde un favicon hasta una experiencia digital completa.", en: "A brand based on vision, precision and movement, designed to work from a favicon to a complete digital experience." },
  },
  contact: {
    eyebrow: { es: "Contacto", en: "Contact" },
    title: { es: "Empecemos por lo que su negocio necesita resolver.", en: "Let’s start with what your business needs to solve." },
    description: { es: "No necesita llegar con la solución definida. Comparta el problema, el objetivo y el contexto; le ayudamos a convertirlos en un alcance claro y un siguiente paso realista.", en: "You do not need to arrive with the solution defined. Share the problem, goal and context; we will help turn them into a clear scope and realistic next step." },
  },
} as const;

export function ContentPage({ kind, locale }: { kind: ContentPageKind; locale: Locale }) {
  const copy = pageCopy[kind];

  return (
    <StudioShell locale={locale}>
      <PageIntro description={copy.description[locale]} eyebrow={copy.eyebrow[locale]} locale={locale} title={copy.title[locale]} />
      {kind === "services" ? <><ServicesSection locale={locale} /><ProcessSection locale={locale} /><TechnologySection locale={locale} /></> : null}
      {kind === "pricing" ? <PricingSection locale={locale} /> : null}
      {kind === "work" ? <WorkSection locale={locale} /> : null}
      {kind === "about" ? <><AboutSection locale={locale} /><ProcessSection locale={locale} /></> : null}
      {kind === "identity" ? <><IdentitySection locale={locale} /><LogoSystemsSection locale={locale} /></> : null}
      {kind === "contact" ? <ContactSection locale={locale} /> : null}
    </StudioShell>
  );
}
