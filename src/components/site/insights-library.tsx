"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Search, X } from "lucide-react";
import { useState } from "react";
import type { BlogCluster, ResourceArticle } from "@/lib/sanity/blog";
import { filterResourceArticles, resourceHeroImage, resourceTopicCopy } from "@/data/resources";
import { ResourceCard, ResourceEmpty, ResourceFeature, ResourceHelp } from "./resource-ui";
import styles from "./resources.module.css";

export function InsightsLibrary({ articles, topics, initialQuery = "" }: { articles: ResourceArticle[]; topics: BlogCluster[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [topic, setTopic] = useState("");
  const [visible, setVisible] = useState(6);
  const results = filterResourceArticles(articles, query, topic, topics);
  const featured = results.find(article => article.articleRole === "pillar") ?? results[0];
  const rest = results.filter(article => article.slug !== featured?.slug);
  function reset() { setQuery(""); setTopic(""); setVisible(6); }
  return <main className={styles.page}>
    <div className={styles.container}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><Link href="/resources">Resources</Link><span aria-hidden>/</span><span aria-current="page">Insights</span></nav>
      <header className={styles.libraryHero}><div><h1>Good advice.<br /><span>Better tech decisions.</span></h1><p>Practical guides for choosing, connecting and caring for your technology.</p></div><div className={styles.deskImage}><Image src={resourceHeroImage} alt="Laptop, notebook and pen on a quiet desk beside a window" fill priority sizes="(max-width: 767px) 92vw, 470px" /></div></header>
      <section aria-label="Search and filter guides" className={styles.searchSection}>
        <div className={styles.searchBox}><Search size={21} aria-hidden /><input type="search" aria-label="Search guides" placeholder="What would you like help with?" value={query} onChange={event => { setQuery(event.target.value); setVisible(6); }} />{query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); setVisible(6); }}><X size={19} aria-hidden /></button>}</div>
        <div className={styles.filters} role="group" aria-label="Filter guides by topic"><button type="button" aria-pressed={!topic} onClick={() => { setTopic(""); setVisible(6); }}>All topics</button>{topics.map(item => <button key={item.slug} type="button" aria-pressed={topic === item.slug} onClick={() => { setTopic(item.slug); setVisible(6); }}>{resourceTopicCopy[item.slug]?.label ?? item.title}</button>)}</div>
        {(query || topic) && <div className={styles.filterStatus}><p role="status">{results.length} {results.length === 1 ? "guide" : "guides"} found{query ? ` for “${query}”` : ""}.</p>{topic && <Link href={`/resources/insights/${topic}`}>View topic collection<ArrowRight size={17} aria-hidden /></Link>}</div>}
      </section>
      {articles.length === 0 ? <ResourceEmpty /> : results.length === 0 ? <div className={styles.empty}><h2>No guides match that search.</h2><p>Try a different phrase or browse another topic.</p><button type="button" className={styles.button} onClick={reset}>Clear Search & Filters</button></div> : <>
        {featured && <ResourceFeature article={featured} />}
        {rest.length > 0 && <section id="all-guides" className={styles.guideSection} aria-labelledby="guides-title"><div className={styles.sectionHeading}><h2 id="guides-title">Find answers that move you forward.</h2></div><div id="guide-results" className={styles.articleGrid}>{rest.slice(0, visible).map(article => <ResourceCard key={article.slug} article={article} />)}</div><p className={styles.resultCount} role="status">Showing {Math.min(visible, rest.length) + 1} of {results.length} guides</p>{visible < rest.length && <div className={styles.loadMore}><button type="button" className={styles.outlineButton} aria-controls="guide-results" onClick={() => setVisible(value => value + 6)}>Load More Guides<ArrowRight size={18} aria-hidden /></button></div>}</section>}
      </>}
      <aside className={styles.faqPrompt}><div><h2>Looking for a quick answer?</h2><p>Our FAQs cover requests, equipment and support.</p></div><Link href="/faq"><MessageCircle size={25} aria-hidden />Visit FAQs<ArrowRight size={18} aria-hidden /></Link></aside>
    </div>
    <ResourceHelp />
  </main>;
}
