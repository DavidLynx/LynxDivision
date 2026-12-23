import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { portfolioProjects } from "@/data/portfolio";
import { projectPath, publicRoutes } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...publicRoutes, ...portfolioProjects.map(({ slug }) => [projectPath("es", slug), projectPath("en", slug)] as const)];
  return paths.flatMap(([esPath, enPath], index) => {
    const alternates = {
      "es-CO": `${siteUrl}${esPath}`,
      "en-US": `${siteUrl}${enPath}`,
      "x-default": `${siteUrl}${enPath}`,
    };
    const priority = index === 0 ? 1 : 0.8;

    return [
      { url: `${siteUrl}${esPath}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority, alternates: { languages: alternates } },
      { url: `${siteUrl}${enPath}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority, alternates: { languages: alternates } },
    ];
  });
}
