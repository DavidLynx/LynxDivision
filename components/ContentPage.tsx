import type { Locale } from "@/data/locales";
import { PortfolioShell } from "@/components/editorial/PortfolioShell";
import { AccessibleDesign } from "@/components/editorial/AccessibleDesign";
import { PageIntro } from "@/components/ui/PageIntro";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { EditorialContact, EditorialProfile, EditorialWork } from "@/components/editorial/EditorialPages";
import { IdentitySection } from "@/components/sections/IdentitySection";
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
  identity: {
    eyebrow: { es: "Identidad", en: "Identity" },
    title: { es: "La historia y el sistema visual de Lynx Division.", en: "The story and visual system of Lynx Division." },
    description: { es: "Una marca basada en visión, precisión y movimiento, preparada para funcionar desde un favicon hasta una experiencia digital completa.", en: "A brand based on vision, precision and movement, designed to work from a favicon to a complete digital experience." },
  },
} as const;

export function ContentPage({ kind, locale }: { kind: ContentPageKind; locale: Locale }) {
  if (kind === "work") return <EditorialWork locale={locale} />;
  if (kind === "about") return <EditorialProfile locale={locale} />;
  if (kind === "contact") return <EditorialContact locale={locale} />;
  const copy = pageCopy[kind];

  return (
    <PortfolioShell current={kind} locale={locale} pathname={kind === "services" ? (locale === "es" ? "/es/servicios" : "/en/services") : kind === "pricing" ? (locale === "es" ? "/es/precios" : "/en/pricing") : (locale === "es" ? "/es/identidad" : "/en/identity")}>
      <div className="studio-commercial">
        {kind !== "pricing" && <PageIntro description={copy.description[locale]} eyebrow={copy.eyebrow[locale]} locale={locale} title={copy.title[locale]} />}
        {kind === "services" ? <><ServicesSection locale={locale} /><ProcessSection locale={locale} /><TechnologySection locale={locale} /></> : null}
        {kind === "pricing" ? <PricingSection locale={locale} /> : null}
        {kind === "identity" ? <><IdentitySection locale={locale} /><LogoSystemsSection locale={locale} /></> : null}
      </div>
      {kind === "services" && <AccessibleDesign locale={locale} />}
    </PortfolioShell>
  );
}
