import { notFound } from "next/navigation";
import { BlogArticlePage } from "@/components/site/blog-article-page";
import { getClusterArticles } from "@/lib/sanity/blog";
import { getGuideArticleFromSanity } from "@/lib/sanity/queries";
import { buildMetadata } from "@/lib/seo";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getGuideArticleFromSanity(slug);
  return article ? buildMetadata({ title: article.metaTitle ?? `${article.title} | Service Centre NG`, description: article.metaDescription ?? article.excerpt, path: `/guides/${slug}`, image: article.coverImage?.url, noIndex: article.indexStatus === "noindex", openGraphType: "article", publishedTime: article.publishedAt }) : {};
}
export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getGuideArticleFromSanity(slug);
  if (!article?.body.length) notFound();
  const related = article.topicCluster ? (await getClusterArticles(article.topicCluster.slug)).filter(item => item.slug !== slug).slice(0, 6) : [];
  return <BlogArticlePage article={article} related={related} />;
}
