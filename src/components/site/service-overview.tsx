import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Phone, Wrench } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { HomeQuoteGuide } from "./home-quote-guide";
import { SubserviceCards } from "./subservice-cards";
import type { ServiceOverviewContent } from "@/data/service-overview-types";
import styles from "./service-overview.module.css";

export function ServiceOverview({ content: c }: { content: ServiceOverviewContent }) {
  const quoteHref = `#${c.quote.id}`;
  const sales = c.slug === "equipment-supply";
  const CategoryIcon = c.categoryIcon ?? Wrench;
  return (
    <main className={styles.page}>
      <JsonLd data={faqJsonLd(c.faq.items)} />
      <JsonLd data={serviceJsonLd({ title: c.title, description: c.description, path: `/services/${c.slug}`, image: c.hero.image })} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://servicecentre.com.ng" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://servicecentre.com.ng/services" },
        { "@type": "ListItem", position: 3, name: c.title, item: `https://servicecentre.com.ng/services/${c.slug}` },
      ] }} />
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><div className={styles.container}><ol><li><Link href="/">Home</Link></li><li><Link href="/services">Services</Link></li><li aria-current="page">{c.title}</li></ol></div></nav>

      <section id={sales ? "sales-introduction" : "service-introduction"} className={styles.hero} aria-labelledby="service-title">
        <div className={styles.container}><article className={styles.heroCard}>
          <div className={styles.heroArt}><Image src={c.hero.image} alt={c.hero.alt} fill priority quality={90} sizes="(min-width: 768px) 1180px, 100vw" /></div>
          <div className={styles.heroFade} aria-hidden="true" />
          <div className={styles.heroCopy}>
            <h1 id="service-title">{c.headline.map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</h1>
            <p className={styles.heroDescription}>{c.description}</p>
            <div className={styles.heroActions}><Link className={styles.button} href={quoteHref}>Request a Quote<ArrowRight size={18} aria-hidden /></Link><a className={styles.call} href="tel:+2348064600743"><Phone size={18} aria-hidden />Call Our Team</a></div>
            <ul className={styles.benefits} aria-label="Available support">{c.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
          </div>
        </article></div>
      </section>

      <section id={sales ? "equipment-options" : "service-options"} className={styles.section} aria-labelledby="options-title"><div className={styles.container}>
        <div className={`${styles.heading} ${styles.centeredHeading}`}><h2 id="options-title">{c.optionsTitle}</h2><p>{c.optionsIntro}</p></div>
        {c.provisional && <p className={styles.scopeNote}>The services below are proposed. Availability and scope must be confirmed with our team before work is agreed.</p>}
        <SubserviceCards count={c.categories.length}>{c.categories.map(category => <Link key={category.slug} href={`/services/${c.slug}/${category.slug}`} className={styles.category}>
          {category.image ? <div className={styles.categoryArt}><Image src={category.image} alt={category.alt ?? category.title} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 280px" /></div> : <div className={styles.categorySymbol}><CategoryIcon size={26} aria-hidden /></div>}
          <div className={styles.categoryLabel}><h3>{category.title}</h3><ArrowRight size={22} aria-hidden /></div>
          {category.text && <p className={styles.categoryText}>{category.text}</p>}
        </Link>)}</SubserviceCards>
      </div></section>

      <section id={sales ? "computer-use" : "service-guidance"} className={`${styles.section} ${styles.useSection}`} aria-labelledby="guidance-title"><div className={`${styles.container} ${styles.useGrid}`}>
        <div className={styles.lifestyle}><Image src={c.guidance.image} alt={c.guidance.alt} fill sizes="(max-width: 767px) 90vw, 560px" /></div>
        <div><h2 id="guidance-title">{c.guidance.title}</h2><div className={styles.uses}>{c.guidance.items.map(use => <div key={use.title} className={styles.use}><use.icon size={28} aria-hidden /><div><h3>{use.title}</h3><p>{use.text}</p></div></div>)}</div><p className={styles.guidance}>{c.guidance.text}</p><Link className={styles.textLink} href={quoteHref}>{c.guidance.cta}<ArrowRight size={18} aria-hidden /></Link></div>
      </div></section>

      <section id={sales ? "new-or-pre-owned" : "service-arrangements"} className={styles.section} aria-labelledby="arrangements-title"><div className={styles.container}>
        <div className={`${styles.heading} ${styles.centeredHeading}`}><h2 id="arrangements-title">{c.comparison.title}</h2><p>{c.comparison.intro}</p></div>
        <div className={styles.conditionGrid}>{c.comparison.items.map(item => <article key={item.title} className={styles.condition}><div><h3>{item.title}</h3><p>{item.text}</p></div><div className={styles.conditionArt}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 540px) 45vw, 280px" /></div></article>)}</div>
      </div></section>

      <HomeQuoteGuide key={c.slug} id={c.quote.id} initialKind={c.quote.kind} headingText={c.quote.heading} description={c.quote.description} customQuestions={c.quote.questions} requestLabel={c.title} imageSrc={c.quote.image} />

      <section id={sales ? "buying-process" : "service-process"} className={styles.section} aria-labelledby="process-title"><div className={styles.container}>
        <div className={`${styles.heading} ${styles.processHeading} ${styles.centeredHeading}`}><h2 id="process-title">{c.process.title}</h2><p>{c.process.intro}</p></div>
        <div className={styles.processCards}>
          <svg className={styles.processConnector} viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 65 C200 65 200 25 400 25 S600 65 800 65 S1000 25 1200 25" fill="none" stroke="#006cdb" strokeWidth="2" /></svg>
          {c.process.items.map(item => <article className={styles.processCard} key={item.title}><div className={styles.processArt}><Image src={item.image} alt="" fill sizes="(max-width: 767px) 80vw, 350px" /></div><div className={styles.processCopy}><div className={styles.processTitle}><item.icon size={32} aria-hidden /><h3>{item.title}</h3></div><p>{item.text}</p></div></article>)}
        </div>
      </div></section>

      <section id={sales ? "sales-questions" : "service-questions"} className={styles.faqSection} aria-labelledby="questions-title"><div className={styles.container}>
        <div className={`${styles.heading} ${styles.centeredHeading}`}><h2 id="questions-title">{c.faq.title}</h2><p>{c.faq.intro}</p></div>
        <div className={styles.faqLayout}><aside className={styles.faqHelp} aria-labelledby="faq-help-title"><div className={styles.faqHelpIcon}><Phone size={25} aria-hidden /></div><h3 id="faq-help-title">Have a different question?</h3><p>Tell us what’s on your mind. We’re happy to talk through your options.</p><a href="tel:+2348064600743" className={styles.faqPhone}>0806 460 0743<ArrowRight size={18} aria-hidden /></a><Link href={`/contact?enquiry=${c.slug}`} className={styles.faqContact}>Send us your question<ArrowRight size={16} aria-hidden /></Link></aside>
          <div className={styles.faqs}>{c.faq.items.map((faq, index) => <details key={faq.question} name={`${c.slug}-faq`} open={index === 0}><summary>{faq.question}<span className={styles.faqToggle}><ChevronDown size={18} aria-hidden /></span></summary><p>{faq.answer}</p></details>)}</div>
        </div>
      </div></section>

      <section id={sales ? "sales-quote" : "service-quote"} className={styles.closing} aria-labelledby="closing-title"><div className={styles.container}><h2 id="closing-title">{c.closing.title}</h2><p>{c.closing.text}</p><Link className={`${styles.button} ${styles.whiteButton}`} href={quoteHref}>Request a Quote<ArrowRight size={18} aria-hidden /></Link></div></section>
    </main>
  );
}
