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
    eyebrow: { es: "Servicios", en: "Services" },
    title: { es: "Una base clara, con los módulos que el proyecto necesita.", en: "A clear foundation, with the modules your project needs." },
    description: { es: "Websites, ecommerce, aplicaciones web y productos digitales con alcances que se pueden explicar, cotizar y construir por fases.", en: "Websites, ecommerce, web applications and digital products with scopes that can be explained, priced and built in phases." },
  },
  pricing: {
    eyebrow: { es: "Precios", en: "Pricing" },
    title: { es: "Puntos de partida para definir una propuesta realista.", en: "Starting points for a realistic proposal." },
    description: { es: "Colombia tiene precios propios en COP. Los proyectos internacionales usan una base en USD y se confirman siempre por propuesta.", en: "Colombia has dedicated COP pricing. International projects use USD base pricing and are always confirmed in a proposal." },
  },
  work: {
    eyebrow: { es: "Portfolio", en: "Portfolio" },
    title: { es: "Proyectos construidos y conceptos para sectores concretos.", en: "Built projects and concepts for specific industries." },
    description: { es: "Cada tarjeta aclara si se trata de un proyecto publicado, un producto propio, un prototipo o una propuesta conceptual.", en: "Every item makes clear whether it is a live project, a studio product, a prototype or a concept proposal." },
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
    title: { es: "Cuéntenos qué necesita construir.", en: "Tell us what you need to build." },
    description: { es: "Comparta el objetivo, el tipo de proyecto y el contexto disponible. La respuesta inicial ayuda a ordenar alcance, tiempos y siguiente paso.", en: "Share the goal, project type and available context. The first reply helps organize scope, timing and the next step." },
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
