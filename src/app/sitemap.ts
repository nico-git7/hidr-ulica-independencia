import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["", "/servicios", "/proceso", "/proyectos", "/nosotros", "/contacto"];
  const entries = [...fixed, ...projects.map((p) => `/proyectos/${p.slug}`)];
  return entries.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "" ? "monthly" : "yearly",
    priority: path === "" ? 1 : path.startsWith("/proyectos/") ? 0.5 : 0.8,
  }));
}
