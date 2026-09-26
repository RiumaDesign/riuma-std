import { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { journalPosts } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://riuma.studio";

  const staticRoutes = ["", "/work", "/about", "/journal", "/contact"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })
  );

  const projectRoutes = projects.map((p) => ({
    url: `${baseUrl}/work/${p.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const journalRoutes = journalPosts.map((j) => ({
    url: `${baseUrl}/journal/${j.slug}`,
    lastModified: new Date(j.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...journalRoutes];
}
