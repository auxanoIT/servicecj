import { blogClusters } from "./blog-clusters";
import { serviceCentreFaqs } from "./service-centre-faqs";
import { isResourceTopicVisible } from "./resource-topic-visibility";
import type { BlogCluster, ResourceArticle } from "../lib/sanity/blog";

export const resourceHeroImage = "/images/resources/insights-desk-v1.webp";
export const resourceTopicCopy: Record<string, { label: string; heading: string }> = {
  "buying-computers": { label: "Buying computers", heading: "Find a computer that fits your day." },
  "computer-repairs-upgrades": { label: "Repairs & upgrades", heading: "Understand the fault. Consider the next step." },
  "printers-copiers": { label: "Printers & copiers", heading: "Make sense of your printing needs." },
  "networking-infrastructure": { label: "Networking", heading: "Get a clearer picture of your connections." },
  "cctv-security": { label: "CCTV & security", heading: "Start with your space. Plan your surveillance." },
  "it-consultancy-support": { label: "IT support", heading: "Ask better questions about your IT setup." },
};
export function resourceTopics(published: BlogCluster[]): BlogCluster[] {
  const known = blogClusters.map(topic => published.find(item => item.slug === topic.slug) ?? ({ title: topic.title, slug: topic.slug, description: topic.description, services: [topic.service], articleCount: 0 }));
  return [...known, ...published.filter(topic => !known.some(item => item.slug === topic.slug))].filter(topic => isResourceTopicVisible(topic.slug));
}
export function searchText(text: string) { return text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
export function filterResourceArticles(articles: ResourceArticle[], query: string, topic: string, topics: BlogCluster[]) {
  const terms = searchText(query).split(" ").filter(Boolean);
  const selected = topics.find(item => item.slug === topic);
  return articles.filter(article => {
    if (topic && article.topicSlug !== topic && !selected?.services?.some(service => article.services?.includes(service))) return false;
    const haystack = searchText(`${article.title} ${article.excerpt}`);
    return terms.every(term => haystack.includes(term));
  });
}
export const faqGroups = [
  { id: "buying", title: "Buying & equipment", faqs: [1, 8, 9].map(index => serviceCentreFaqs[index]) },
  { id: "support", title: "Repairs & support", faqs: [2, 3, 6, 7, 12].map(index => serviceCentreFaqs[index]) },
  { id: "connections", title: "Networking & security", faqs: [4, 5].map(index => serviceCentreFaqs[index]) },
  { id: "requests", title: "Requests & visits", faqs: [0, 10, 11].map(index => serviceCentreFaqs[index]) },
];
