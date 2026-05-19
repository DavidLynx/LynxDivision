import type { Metadata } from "next";
import { PortfolioPage } from "@/components/PortfolioPage";
import { seo, siteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: seo.en.title,
  description: seo.en.description,
  alternates: {
    canonical: `${siteUrl}/en`,
    languages: {
      es: `${siteUrl}/es`,
      en: `${siteUrl}/en`,
    },
  },
  openGraph: {
    title: seo.en.title,
    description: seo.en.description,
    url: `${siteUrl}/en`,
    siteName: "Lynx Visual Division",
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishPage() {
  return <PortfolioPage locale="en" />;
}
