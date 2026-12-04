import type { MetadataRoute } from "next";
import { getSitemapArticles, getBlogClusters } from "@/lib/sanity/blog";
import { buildSearchSitemap } from "@/lib/search-sitemap";
export const revalidate = 300;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const [articles, clusters] = await Promise.all([getSitemapArticles(), getBlogClusters()]);
 return buildSearchSitemap(articles, clusters);
}
