import type { MetadataRoute } from "next";
import { seoConfig } from "@/lib/seo";
import { getAllProjects } from "@/lib/portfolio";

const staticRoutes = ["", "/karya", "/tentang", "/kontak"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${seoConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.85,
  }));

  const projectEntries: MetadataRoute.Sitemap = getAllProjects().map(
    (project) => ({
      url: `${seoConfig.siteUrl}/karya/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: project.featured ? 0.9 : 0.75,
    })
  );

  return [...staticEntries, ...projectEntries];
}
