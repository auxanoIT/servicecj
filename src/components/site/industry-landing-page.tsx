import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarCheck, ChevronDown, ClipboardList, Laptop, MessageCircle, Phone, Wifi, Wrench } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import type { IndustryLanding } from "@/data/industry-landings";
import type { IndustryArticle } from "@/lib/sanity/industry-articles";
import { IndustryEnquiry } from "./industry-enquiry";
import { IndustryWorkstationHero } from "./industry-workstation-hero";
import styles from "./business-industry-page.module.css";

const icons = { laptop: Laptop, wifi: Wifi, wrench: Wrench, support: MessageCircle };
const problemIcons = [Laptop, Wifi, ClipboardList];
const stepIcons = [MessageCircle, ClipboardList, CalendarCheck];

export function IndustryLandingPage({ page, articles }: { page: IndustryLanding; articles: IndustryArticle[] }) {
  const problems = page.challenges.items.map((item, index) => ({ ...item, icon: problemIcons[index] }));
  const solutions = page.solutions.items.map(item => ({ ...item, icon: icons[item.icon] }));
  const steps = page.steps.items.map((item, index) => ({ ...item, icon: stepIcons[index] }));
  return <main className={styles.page}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://servicecentre.com.ng" },
      { "@type": "ListItem", position: 2, name: "Industries", item: "https://servicecentre.com.ng/industries" },
      { "@type": "ListItem", position: 3, name: page.title, item: `https://servicecentre.com.ng/industries/${page.slug}` },
    ] }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: page.faqs.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }} />
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><div className={styles.container}><ol><li><Link href="/">Home</Link></li><li><Link href="/industries">Industries</Link></li><li aria-current="page">{page.title}</li></ol></div></nav>

    <IndustryWorkstationHero hero={page.hero} />

    <section id="office-challenges" className={styles.section} aria-labelledby="challenges-title"><div className={styles.container}><div className={styles.heading}><h2 id="challenges-title">{page.challenges.title}</h2><p>{page.challenges.intro}</p></div><div className={styles.problems}>{problems.map(item => <div key={item.title} className={styles.problem}><item.icon size={34} strokeWidth={1.6} aria-hidden /><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div></div></section>

    <section id="office-solutions" className={`${styles.section} ${styles.solutionSection}`} aria-labelledby="solutions-title"><div className={`${styles.container} ${styles.solutionGrid}`}><div className={styles.solutionImage}><Image src={page.solutions.image} alt={page.solutions.alt} fill sizes="(max-width: 767px) 95vw, 540px" /></div><div><h2 id="solutions-title">{page.solutions.title}</h2><div className={styles.solutions}>{solutions.map(item => <Link href={item.href} className={styles.solution} key={item.title}><item.icon size={29} strokeWidth={1.6} aria-hidden /><div><h3>{item.title}</h3><p>{item.text}</p></div><ArrowRight size={17} className={styles.solutionArrow} aria-hidden /></Link>)}</div><Link href="/services" className={styles.textLink}>See the services behind your setup<ArrowRight size={18} aria-hidden /></Link></div></div></section>

    <IndustryEnquiry page={page} />

    <section id="office-process" className={styles.section} aria-labelledby="office-process-title"><div className={styles.container}><div className={styles.heading}><h2 id="office-process-title">{page.steps.title}</h2></div><div className={styles.steps}>{steps.map(item => <div className={styles.step} key={item.title}><item.icon size={38} strokeWidth={1.5} aria-hidden /><h3>{item.title}</h3><p>{item.text}</p></div>)}</div></div></section>

    <section id="business-insights" className={`${styles.section} ${styles.insightsSection}`} aria-labelledby="insights-title"><div className={styles.container}>
      <div className={styles.insightsHeading}><div><h2 id="insights-title">{page.insights.title}</h2><p>{page.insights.intro}</p></div><Link className={styles.textLink} href="/resources/insights">All Insights<ArrowRight size={18} aria-hidden /></Link></div>
      <div className={styles.articles}>{articles.length > 0 ? articles.map(article => <Link href={`/guides/${article.slug}`} key={article.slug} className={styles.article}><div className={styles.articleImage}>{article.image ? <Image src={article.image} alt={article.imageAlt ?? ""} fill sizes="(max-width: 600px) 95vw, 390px" /> : <BookOpen className={styles.articlePlaceholder} size={40} strokeWidth={1.4} aria-hidden />}</div><div className={styles.articleCopy}><h3>{article.title}</h3><p>{article.excerpt}</p><span className={styles.articleLink}>Read guide<ArrowRight size={16} aria-hidden /></span></div></Link>) : page.insights.previews.map(article => <article key={article.title} className={styles.article}><div className={styles.articleImage}><Image src={article.image} alt={article.alt} fill sizes="(max-width: 600px) 95vw, 390px" /></div><div className={styles.articleCopy}><h3>{article.title}</h3><p className={styles.planned}>Planned guide</p></div></article>)}</div>
    </div></section>

    <section id="business-questions" className={styles.section} aria-labelledby="business-questions-title"><div className={styles.container}><div className={styles.heading}><h2 id="business-questions-title">Before we get started.</h2></div><div className={styles.faqs}>{page.faqs.map((item, index) => <details key={item.question} name="business-faq" open={index === 0}><summary>{item.question}<ChevronDown size={19} aria-hidden /></summary><p>{item.answer}</p></details>)}</div></div></section>

    <section id="business-quote" className={styles.closing} aria-labelledby="business-quote-title"><div className={styles.container}><h2 id="business-quote-title">{page.closing.title}</h2><p>{page.closing.text}</p><div className={styles.closingActions}><Link className={`${styles.button} ${styles.whiteButton}`} href="#office-enquiry">Request a Quote<ArrowRight size={18} aria-hidden /></Link><a className={styles.outlineButton} href="tel:+2348064600743"><Phone size={17} aria-hidden />0806 460 0743</a></div></div></section>
  </main>;
}
