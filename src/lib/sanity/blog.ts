import { getSanityClient } from "./client";
import { indexableGuideFilter } from "./publication";
import type { IndustryArticle } from "./industry-articles";

export type BlogCluster = { title: string; slug: string; description: string; services: string[]; articleCount: number };
export type ClusterArticle = IndustryArticle & { articleRole?: string };
export type ResourceArticle = ClusterArticle & { topicSlug?: string; services?: string[] };
export const resourceArticlesQuery = `*[${indexableGuideFilter}] | order(publishedAt desc){title,"slug":slug.current,excerpt,articleRole,services,"topicSlug":topicCluster->slug.current,"image":coalesce(coverImage.asset->url,body[_type == "image"][0].asset->url),"imageAlt":coalesce(coverImage.alt,body[_type == "image"][0].alt)}`;
export const blogClustersQuery = `*[_type == "topicCluster" && !(_id in path("drafts.**")) && defined(slug.current)] | order(title asc){title,"slug":slug.current,description,services,"articleCount":count(*[${indexableGuideFilter} && topicCluster._ref == ^._id])}`;
export const clusterArticlesQuery = `*[${indexableGuideFilter} && topicCluster->slug.current == $cluster] | order(articleRole asc, publishedAt desc){title,"slug":slug.current,excerpt,articleRole,"image":coverImage.asset->url,"imageAlt":coverImage.alt}`;
const options = { perspective: "published" as const, next: { revalidate: 300, tags: ["sanity-pages", "sanity-guides", "sanity-blog-clusters"] } };
export async function getResourceArticles(): Promise<ResourceArticle[]> {
  const client = getSanityClient();
  if (!client) return [];
  try { return await client.fetch<ResourceArticle[]>(resourceArticlesQuery, {}, options); }
  catch { console.error("Unable to load resource library articles"); return []; }
}
export async function getBlogClusters(): Promise<BlogCluster[]> {
  const client = getSanityClient();
  if (!client) return [];
  try { return await client.fetch<BlogCluster[]>(blogClustersQuery, {}, options); }
  catch { console.error("Unable to load blog topic clusters"); return []; }
}
export async function getClusterArticles(cluster: string): Promise<ClusterArticle[]> {
  const client = getSanityClient();
  if (!client) return [];
  try { return await client.fetch<ClusterArticle[]>(clusterArticlesQuery, { cluster }, options); }
  catch { console.error("Unable to load cluster articles"); return []; }
}
export async function getPublishedBlogPaths(): Promise<string[]> {
  const client = getSanityClient();
  if (!client) return [];
  try { return await client.fetch<string[]>(`*[${indexableGuideFilter}].slug.current`, {}, options); }
  catch { console.error("Unable to load blog sitemap paths"); return []; }
}
