import type { MetadataRoute } from "next";
import { serviceGroups, businessIndustries } from "@/data/business";
import { getPublishedBlogPaths, getBlogClusters } from "@/lib/sanity/blog";
import { getSiteUrl } from "@/lib/utils";
export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const paths = ["/", "/services", "/industries", "/contact", "/faq", "/privacy-policy", "/resources/insights",
 ...serviceGroups.flatMap(g=>[`/services/${g.slug}`,...g.items.map(i=>`/services/${g.slug}/${i.slug}`)]),
 ...businessIndustries.map(i=>`/industries/${i.slug}`),
 ...(await getPublishedBlogPaths()).map(slug=>`/guides/${slug}`),
 ...(await getBlogClusters()).filter(cluster=>cluster.articleCount>0).map(cluster=>`/resources/insights/${cluster.slug}`)];
 return [...new Set(paths)].map(path=>({url:new URL(path,getSiteUrl()).toString(),changeFrequency:"weekly",priority:path==="/"?1:0.7}));
}
