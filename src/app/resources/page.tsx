import { ResourcesHub } from "@/components/site/resources-hub";
import { resourceTopics, resourceHeroImage } from "@/data/resources";
import { getBlogClusters, getResourceArticles } from "@/lib/sanity/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Technology Resources, Guides & FAQs | Service Centre NG",
  description: "Find practical computer buying guides, technology insights and answers about repairs, networking, printers and IT support. Browse Service Centre NG resources.",
  path: "/resources", image: resourceHeroImage,
});

export default async function Resources() {
  const [clusters, articles] = await Promise.all([getBlogClusters(), getResourceArticles()]);
  return <ResourcesHub topics={resourceTopics(clusters)} articles={articles.slice(0, 3)} />;
}
