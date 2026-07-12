import type { ReactNode } from "react";
import type { Locale } from "@/data/locales";
import { brand, siteUrl } from "@/data/site";
import { BackgroundAtmosphere } from "@/components/ui/BackgroundAtmosphere";
import { DocumentLanguage } from "@/components/layout/DocumentLanguage";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

type StudioShellProps = {
  children: ReactNode;
  locale: Locale;
};

export function StudioShell({ children, locale }: StudioShellProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: brand.name,
    url: `${siteUrl}/${locale}`,
    slogan: brand.tagline[locale],
    description:
      locale === "es"
        ? "Estudio web y de software para websites, ecommerce, aplicaciones web y productos digitales."
        : "Web and software studio for websites, ecommerce, web applications and digital products.",
    areaServed: ["CO", "US", "GB", "CA", "AU"],
    availableLanguage: ["es", "en"],
    email: "contact@lynxvisualdivision.com",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${brand.name} services`,
      itemListElement: ["Websites", "Ecommerce", "Web Apps", "Digital Products"].map(
        (name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        }),
      ),
    },
  };

  return (
    <div className="relative isolate min-h-screen" lang={locale}>
      <DocumentLanguage locale={locale} />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        type="application/ld+json"
      />
      <BackgroundAtmosphere />
      <div className="relative z-10">
        <Header locale={locale} />
      </div>
      <main className="relative z-10">{children}</main>
      <div className="relative z-10">
        <Footer locale={locale} />
      </div>
    </div>
  );
}
