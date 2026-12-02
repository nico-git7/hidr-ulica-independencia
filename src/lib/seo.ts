import type { Metadata } from "next";
import { site } from "@/content/site";

/** Metadatos por página: título, descripción, canónica y Open Graph coherentes. */
export function pageMeta(opts: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const { title, description, path, noindex } = opts;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · ${site.name}`, description, url: path, type: "website" },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

export function breadcrumbs(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
