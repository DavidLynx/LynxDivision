import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { publicRoutes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.flatMap(([esPath, enPath], index) => {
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
