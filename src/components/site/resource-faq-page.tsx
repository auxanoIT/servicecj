"use client";
import Link from "next/link";
import { ChevronDown, Phone, Search, X } from "lucide-react";
import { useState } from "react";
import { faqGroups, searchText } from "@/data/resources";
import styles from "./resources.module.css";

export function ResourceFaqPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const terms = searchText(query).split(" ").filter(Boolean);
  const filtered = faqGroups.filter(item => !group || item.id === group).map(item => ({ ...item, faqs: item.faqs.filter(faq => terms.every(term => searchText(`${faq.question} ${faq.answer}`).includes(term))) })).filter(item => item.faqs.length);
  return <main className={styles.page}><div className={`${styles.container} ${styles.faqContainer}`}>
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">FAQs</span></nav>
    <header className={styles.faqHero}><h1>Questions?<br /><span>Start here.</span></h1><p>Clear answers about buying, repairs and IT support.</p></header>
    <div className={styles.searchBox}><Search size={21} aria-hidden /><input type="search" aria-label="Search frequently asked questions" placeholder="Search your question" value={query} onChange={event => setQuery(event.target.value)} />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={19} aria-hidden /></button>}</div>
    <div className={styles.filters} role="group" aria-label="Filter questions by topic"><button type="button" aria-pressed={!group} onClick={() => setGroup("")}>All questions</button>{faqGroups.map(item => <button key={item.id} type="button" aria-pressed={group === item.id} onClick={() => setGroup(item.id)}>{item.title}</button>)}</div>
    {(query || group) && <p className={styles.filterStatus} role="status">{filtered.reduce((sum, item) => sum + item.faqs.length, 0)} matching questions</p>}
    <div className={styles.faqGroups}>{filtered.map((item, groupIndex) => <section key={`${item.id}-${query}`} aria-labelledby={`faq-${item.id}`}><h2 id={`faq-${item.id}`}>{item.title}</h2><div className={styles.faqList}>{item.faqs.map((faq, index) => <details key={faq.question} name={query ? undefined : "resource-faq"} open={!!query || (groupIndex === 0 && index === 0)}><summary>{faq.question}<ChevronDown size={20} aria-hidden /></summary><p>{faq.answer}</p></details>)}</div></section>)}</div>
    {filtered.length === 0 && <div className={styles.empty}><h2>No matching questions yet.</h2><p>Try different words, or ask our team about your situation.</p><button className={styles.outlineButton} type="button" onClick={() => { setQuery(""); setGroup(""); }}>Clear Search & Filters</button></div>}
    <section className={styles.faqClosing}><h2>Still have a question?</h2><p>Tell us what you need. We’ll help with the next step.</p><div className={styles.closingActions}><Link className={styles.button} href="/contact?request=question-for-the-team">Ask Our Team</Link><a className={styles.phone} href="tel:+2348064600743"><Phone size={20} aria-hidden />0806 460 0743</a></div></section>
  </div></main>;
}
