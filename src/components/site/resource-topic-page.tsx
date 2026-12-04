import Link from "next/link";
import type { BlogCluster, ClusterArticle } from "@/lib/sanity/blog";
import { resourceTopicCopy } from "@/data/resources";
import { ResourceCard, ResourceEmpty, ResourceFeature, ResourceHelp } from "./resource-ui";
import styles from "./resources.module.css";

export function ResourceTopicPage({ topic, articles }: { topic: BlogCluster; articles: ClusterArticle[] }) {
  const featured = articles.find(article => article.articleRole === "pillar") ?? articles[0];
  const supporting = articles.filter(article => article.slug !== featured?.slug);
  return <main className={styles.page}><div className={styles.container}>
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/resources/insights">Insights</Link><span aria-hidden>/</span><span aria-current="page">{topic.title}</span></nav>
    <header className={styles.topicHero}><h1>{resourceTopicCopy[topic.slug]?.heading ?? topic.title}</h1><p>{topic.description}</p></header>
    {featured ? <ResourceFeature article={featured} label={featured.articleRole === "pillar" ? "Read the complete guide" : "Read the guide"} /> : <ResourceEmpty topic />}
    {supporting.length > 0 && <section className={styles.guideSection} aria-labelledby="specific-questions"><h2 id="specific-questions">Go deeper on your questions.</h2><div className={styles.articleGrid}>{supporting.map(article => <ResourceCard key={article.slug} article={article} />)}</div></section>}
    <div className={styles.backLink}><Link href="/resources/insights">← Back to all insights</Link></div>
  </div><ResourceHelp title="Ready to put this advice into practice?" text="Share your equipment or support requirements. We’ll discuss a practical next step." /></main>;
}
