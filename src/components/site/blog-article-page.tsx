import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import { GuideArticleBody } from "@/components/seo/guide-article-body";
import { serviceGroups } from "@/data/business";
import { industries } from "@/data/industries";
import { isResourceTopicVisible } from "@/data/resource-topic-visibility";
import { prepareArticleReading } from "@/lib/resource-reading";
import type { SanityGuideArticle } from "@/lib/sanity/queries";
import type { ClusterArticle } from "@/lib/sanity/blog";
import { ResourceCard } from "./resource-ui";
import styles from "./resources.module.css";

export function BlogArticlePage({ article, related }: { article: SanityGuideArticle; related: ClusterArticle[] }) {
  const services = serviceGroups.filter(item => article.services?.includes(item.slug));
  const audiences = industries.filter(item => article.industries?.includes(item.slug));
  const links = article.relatedPages.filter(item => /^\/(?!\/)/.test(item.href));
  const { body, sections, headingAnchors } = prepareArticleReading(article.body);
  const published = article.publishedAt && Number.isFinite(Date.parse(article.publishedAt)) ? article.publishedAt : undefined;
  return <main className={styles.page}><div className={styles.container}>
    <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Insights", href: "/resources/insights" }, ...(article.topicCluster ? [{ name: article.topicCluster.title, href: `/resources/insights/${article.topicCluster.slug}` }] : []), { name: article.title, href: `/guides/${article.slug}` }])} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: article.title, description: article.excerpt, ...(article.coverImage?.url ? { image: article.coverImage.url } : {}), author: { "@type": "Organization", name: article.author ?? "Service Centre NG Team" }, publisher: { "@id": "https://servicecentre.com.ng/#organization" }, datePublished: published, mainEntityOfPage: "https://servicecentre.com.ng/guides/" + article.slug }} />
    {article.faqs.length > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: article.faqs.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }} />}
    <nav aria-label="Breadcrumb" className={styles.breadcrumbs}><Link href="/resources/insights">Insights</Link>{article.topicCluster && isResourceTopicVisible(article.topicCluster.slug) && <><span aria-hidden>/</span><Link href={"/resources/insights/" + article.topicCluster.slug}>{article.topicCluster.title}</Link></>}<span aria-hidden>/</span><span aria-current="page">{article.title}</span></nav>
    <article>
      <header className={styles.articleHeader}><h1>{article.title}</h1><p>{article.excerpt}</p><div className={styles.articleByline}>By {article.author ?? "Service Centre NG Team"}{published && <> · <time dateTime={published}>{new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" }).format(new Date(published))}</time></>}</div></header>
      {article.coverImage?.url && <div className={styles.articleCover}><Image src={article.coverImage.url} alt={article.coverImage.alt ?? ""} width={1440} height={960} priority sizes="(min-width: 1100px) 1020px, 94vw" /></div>}
      <div className={styles.readingLayout}>
        {sections.length > 0 && <nav className={styles.contents} aria-label="In this guide"><h2>In this guide</h2><ol>{sections.map(section => <li key={section.id}><a href={"#" + section.id}>{section.title}</a></li>)}</ol></nav>}
        <div className={sections.length ? styles.readingColumn : styles.readingFull}>
          {article.quickAnswer && <aside aria-label="Short answer" className={styles.quickAnswer}>{article.quickAnswer}</aside>}
          <div className={styles.articleBody}><GuideArticleBody value={body} headingAnchors={headingAnchors} /></div>
          {article.faqs.length > 0 && <section className={styles.articleQuestions} aria-labelledby="article-questions"><h2 id="article-questions">Questions about this topic</h2><div className={styles.faqList}>{article.faqs.map(item => <details key={item.question}><summary>{item.question}<ChevronDown size={19} aria-hidden /></summary><p>{item.answer}</p></details>)}</div></section>}
          {(services.length > 0 || audiences.length > 0 || links.length > 0) && <section className={styles.practice}><h2>Put this advice into practice.</h2><ul>{services.map(item => <li key={item.slug}><Link href={"/services/" + item.slug}>{item.title}</Link></li>)}{audiences.map(item => <li key={item.slug}><Link href={"/industries/" + item.slug}>{item.title}</Link></li>)}{links.filter(link => !services.some(item => link.href === "/services/" + item.slug) && !audiences.some(item => link.href === "/industries/" + item.slug)).map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></section>}
          <aside className={styles.articleEnquiry}><h2>Want help with your own setup?</h2><Link className={styles.button} href="/contact?request=advice-from-a-guide">Discuss Your Requirements<ArrowRight size={18} aria-hidden /></Link></aside>
        </div>
      </div>
    </article>
    {related.length > 0 && <section className={styles.related} aria-labelledby="related-reading"><h2 id="related-reading">Keep exploring this topic.</h2><div className={styles.articleGrid}>{related.map(item => <ResourceCard key={item.slug} article={item} />)}</div></section>}
    <div className={styles.backLink}><Link href="/resources/insights">← Back to all insights</Link></div>
  </div><div style={{height: 45}} aria-hidden /></main>;
}
