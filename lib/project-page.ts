import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/data/locales";
import { getPortfolioProject, portfolioProjects } from "@/data/portfolio";
import { siteUrl } from "@/data/site";
import { projectPath } from "./routes";

export type CasePageProps = { params: Promise<{ slug: string }> };

export function caseParams() {
  return portfolioProjects.map(({ slug }) => ({ slug }));
}

export async function resolveCase({ params }: Pick<CasePageProps, "params">) {
  const project = getPortfolioProject((await params).slug);
  if (!project) notFound();
  return project;
}

export async function caseMetadata(locale: Locale, props: Pick<CasePageProps, "params">): Promise<Metadata> {
  const project = await resolveCase(props);
  const { slug, title } = project;
  const description = project.description[locale];
  const canonical = `${siteUrl}${projectPath(locale, slug)}`;
  const images = [project.coverImage ?? "/assets/logos/Lynx/android-chrome-512x512.png"];
  return {
    title, description,
    alternates: { canonical, languages: { "es-CO": `${siteUrl}${projectPath("es", slug)}`, "en-US": `${siteUrl}${projectPath("en", slug)}`, "x-default": `${siteUrl}${projectPath("en", slug)}` } },
    openGraph: { title, description, url: canonical, type: "article", siteName: "Lynx Division", locale: locale === "es" ? "es_CO" : "en_US", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
