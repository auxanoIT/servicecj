import { notFound } from "next/navigation";
import { ResourceTopicPage } from "@/components/site/resource-topic-page";
import { getBlogClusters, getClusterArticles } from "@/lib/sanity/blog";
import { resourceTopics } from "@/data/resources";
import { isResourceTopicVisible } from "@/data/resource-topic-visibility";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ cluster: string }> }) {
  const { cluster } = await params;
  if (!isResourceTopicVisible(cluster)) notFound();
  const item = resourceTopics(await getBlogClusters()).find(item => item.slug === cluster);
  return item ? buildMetadata({ title: item.title + " Guides | Service Centre NG", description: item.description, path: "/resources/insights/" + cluster, noIndex: item.articleCount === 0 }) : {};
}
export default async function ClusterPage({ params }: { params: Promise<{ cluster: string }> }) {
  const { cluster } = await params;
  if (!isResourceTopicVisible(cluster)) notFound();
  const item = resourceTopics(await getBlogClusters()).find(item => item.slug === cluster);
  if (!item) notFound();
  return <ResourceTopicPage topic={item} articles={await getClusterArticles(cluster)} />;
}
