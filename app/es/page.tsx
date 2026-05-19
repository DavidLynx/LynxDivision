import type { Metadata } from "next";
import { PortfolioPage } from "@/components/PortfolioPage";
import { seo, siteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: seo.es.title,
  description: seo.es.description,
  alternates: {
    canonical: `${siteUrl}/es`,
    languages: {
      es: `${siteUrl}/es`,
      en: `${siteUrl}/en`,
    },
  },
  openGraph: {
    title: seo.es.title,
    description: seo.es.description,
    url: `${siteUrl}/es`,
    siteName: "Lynx Visual Division",
    locale: "es_CO",
    type: "website",
  },
};

export default function SpanishPage() {
  return <PortfolioPage locale="es" />;
}
