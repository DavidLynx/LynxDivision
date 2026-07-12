import type { Locale } from "@/data/locales";
import { StudioShell } from "@/components/StudioShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomeWorkSection } from "@/components/sections/HomeWorkSection";
import { HomeServicesSection } from "@/components/sections/HomeServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { StudioTeaserSection } from "@/components/sections/StudioTeaserSection";
import { ContactTeaserSection } from "@/components/sections/ContactTeaserSection";

export function PortfolioPage({ locale }: { locale: Locale }) {
  return (
    <StudioShell locale={locale}>
      <HeroSection locale={locale} />
      <HomeWorkSection locale={locale} />
      <HomeServicesSection locale={locale} />
      <ProcessSection locale={locale} />
      <StudioTeaserSection locale={locale} />
      <ContactTeaserSection locale={locale} />
    </StudioShell>
  );
}
