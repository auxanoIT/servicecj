import { InsightsLibrary } from "@/components/site/insights-library";
import { getBlogClusters, getResourceArticles } from "@/lib/sanity/blog";
import { resourceHeroImage, resourceTopics } from "@/data/resources";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Technology Insights & Guides | Service Centre NG", description: "Practical guides for choosing computers, understanding repairs, planning networks and caring for your technology. Browse advice from Service Centre NG.", path: "/resources/insights", image: resourceHeroImage });
export default async function Insights() {
  const [articles, clusters] = await Promise.all([getResourceArticles(), getBlogClusters()]);
  return <InsightsLibrary articles={articles} topics={resourceTopics(clusters)} />;
}
