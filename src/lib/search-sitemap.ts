import type { MetadataRoute } from "next";
import { staticSearchPages } from "./seo-page-inventory";
import { canonicalUrl, optimiseSanityImageUrl, site } from "./site-config";
import type { BlogCluster, SitemapArticle } from "./sanity/blog";
import { isResourceTopicVisible } from "../data/resource-topic-visibility";

const validSlug = (value: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(value);
function imageUrl(value: string) {
  if (value.startsWith("/images/") || value.startsWith("/brand/")) return canonicalUrl(value);
  if (value.startsWith("https://cdn.sanity.io/images/")) return optimiseSanityImageUrl(value);
  return undefined;
}
// Next's metadata sitemap renderer inserts URL strings directly into XML.
// Escape query separators for CDN transformations without changing the actual URL.
export function escapeSitemapUrl(value: string) { return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;"); }
export function buildSearchSitemap(articles: SitemapArticle[] = [], clusters: BlogCluster[] = []): MetadataRoute.Sitemap {
  const entries = new Map(staticSearchPages.map(page => [page.path, { ...page, images: [...page.images] }]));
  for (const article of articles) {
    if (!validSlug(article.slug)) continue;
    const images = (article.images ?? []).filter(image => imageUrl(image));
    const lastModified = article.updatedAt && Number.isFinite(Date.parse(article.updatedAt)) ? article.updatedAt : undefined;
    entries.set(`/guides/${article.slug}`, { path: `/guides/${article.slug}`, images, lastModified });
    for (const path of ["/resources", "/resources/insights"]) entries.get(path)?.images.push(...images);
    for (const [path, entry] of entries) {
      const slug = path.startsWith("/industries/") ? path.split("/")[2] : undefined;
      if (slug && (article.industries?.includes(slug) || article.relatedPages?.some(page => page.href === path))) entry.images.push(...images);
    }
  }
  for (const cluster of clusters) {
    if (!validSlug(cluster.slug) || !cluster.articleCount || !isResourceTopicVisible(cluster.slug)) continue;
    entries.set(`/resources/insights/${cluster.slug}`, { path: `/resources/insights/${cluster.slug}`, images: articles.filter(article => article.topicSlug === cluster.slug).flatMap(article => article.images ?? []) });
  }
  return [...entries.values()].map(page => ({
    url: `${site.url}${page.path === "/" ? "/" : page.path}`,
    ...(page.lastModified ? { lastModified: page.lastModified } : {}),
    images: [...new Set(page.images.map(imageUrl).filter((value): value is string => !!value))].slice(0, 1000).map(escapeSitemapUrl),
  }));
}
