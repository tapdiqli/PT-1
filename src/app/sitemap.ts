import type { MetadataRoute } from "next";
import { getAllSlugs, getBlogSlugs, site } from "@/lib/casinos";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${site.domain}`;
  const now = new Date();

  const staticRoutes = [
    "",
    "/blog",
    "/faq",
    "/sobre-nos",
    "/contacto",
    "/jogo-responsavel",
    "/politica-de-privacidade",
    "/termos-e-condicoes",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.6,
  }));

  const casinoRoutes = getAllSlugs().map((slug) => ({
    url: `${base}/casinos/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const blogRoutes = getBlogSlugs().map((slug) => ({
    url: `${base}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...casinoRoutes, ...blogRoutes];
}
