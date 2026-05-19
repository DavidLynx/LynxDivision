import type { Locale } from "@/data/locales";
import { BackgroundAtmosphere } from "@/components/ui/BackgroundAtmosphere";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LogoSystemsSection } from "@/components/sections/LogoSystemsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";

type PortfolioPageProps = {
  locale: Locale;
};

export function PortfolioPage({ locale }: PortfolioPageProps) {
  return (
    <div className="relative isolate min-h-screen" lang={locale}>
      <BackgroundAtmosphere />
      <div className="relative z-10">
        <Header locale={locale} />
      </div>
      <main className="relative z-10">
        <HeroSection locale={locale} />
        <WorkSection locale={locale} />
        <LogoSystemsSection locale={locale} />
        <ServicesSection locale={locale} />
        <ProcessSection locale={locale} />
        <AboutSection locale={locale} />
        <ContactSection locale={locale} />
      </main>
      <div className="relative z-10">
        <Footer locale={locale} />
      </div>
    </div>
  );
}
