import data from "@/data/data.json";
import type { Casino, FaqItem, Guide, PaymentMethod, SiteConfig, SiteData, BlogPost } from "./types";

const siteData = data as SiteData;

export const site: SiteConfig = siteData.site;

export function getCasinos(): Casino[] {
  return [...siteData.casinos];
}

/** 1-based rank from explicit order in data.json (display list position). */
export function getCasinoRank(slug: string): number {
  const index = siteData.casinos.findIndex((c) => c.slug === slug);
  return index >= 0 ? index + 1 : 0;
}

export function getFeaturedCasinos(): Casino[] {
  return getCasinos().filter((c) => c.featured);
}

export function getTopCasinos(limit = 3): Casino[] {
  return getCasinos().slice(0, limit);
}

export function getEditorsChoice(): Casino | undefined {
  return getCasinos().find((c) => c.editorsChoice);
}

export function getCasinoBySlug(slug: string): Casino | undefined {
  return siteData.casinos.find((c) => c.slug === slug);
}

export function getPaymentMethods(): PaymentMethod[] {
  return siteData.paymentMethods;
}

export function getGuides(): Guide[] {
  return siteData.guides;
}

export function getFaqs(): FaqItem[] {
  return siteData.faqs;
}

export function getFaqsByCategory(): Record<string, FaqItem[]> {
  return siteData.faqs.reduce<Record<string, FaqItem[]>>((acc, faq) => {
    if (!acc[faq.category]) acc[faq.category] = [];
    acc[faq.category].push(faq);
    return acc;
  }, {});
}

export function getBlogPosts(): BlogPost[] {
  return [...siteData.blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return siteData.blogPosts.find((p) => p.slug === slug);
}

export function getBlogSlugs(): string[] {
  return siteData.blogPosts.map((p) => p.slug);
}

export function getAllSlugs(): string[] {
  return siteData.casinos.map((c) => c.slug);
}
