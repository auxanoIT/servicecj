import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, ChevronDown } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd, serviceJsonLd } from "@/lib/seo";
import type { subserviceLandings } from "@/data/subservice-landings";
import { ComputerSalesLanding } from "./computer-sales-landing";
import { RelatedSubservices } from "./related-subservices";
import styles from "./computer-sales-landing.module.css";
import hero from "./service-overview.module.css";

type Content = (typeof subserviceLandings)[number];

/** Shared presentation for all subservices; computer sales retains its approved purchase-specific sections. */
export function SubserviceLanding({ content: c }: { content: Content }) {
  if (c.groupSlug === "equipment-supply" && c.slug === "laptops-desktops") return <ComputerSalesLanding />;
  const overview = c.overview;
  const quoteId = "subservice-quote";
  const path = `/services/${c.groupSlug}/${c.slug}`;
  return <main className={styles.page}>
    <JsonLd data={serviceJsonLd({ title: c.title, description: c.description, path, image: c.photo.image })} />
    <JsonLd data={faqJsonLd(c.faqs)} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://servicecentre.com.ng/" },
      { "@type": "ListItem", position: 2, name: c.groupTitle, item: `https://servicecentre.com.ng/services/${c.groupSlug}` },
      { "@type": "ListItem", position: 3, name: c.title, item: `https://servicecentre.com.ng${path}` },
    ] }} />
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><div className={styles.container}><Link href={`/services/${c.groupSlug}`}>{c.groupTitle}</Link><span aria-hidden="true"> / </span><span aria-current="page">{c.title}</span></div></nav>
    <section className={hero.hero} aria-labelledby="subservice-title"><div className={hero.container}><article className={hero.heroCard}>
      <div className={`${hero.heroArt} ${hero.subserviceHeroArt}`}><Image src={c.photo.image} alt={c.photo.alt} fill priority quality={75} sizes="(min-width: 768px) 700px, 100vw" /></div><div className={hero.heroFade} aria-hidden="true" />
      <div className={hero.heroCopy}><h1 id="subservice-title">{c.headline}</h1><p className={hero.heroDescription}>{c.description}</p><div className={hero.heroActions}><a href={`#${quoteId}`} className={hero.button}>{c.provisional ? "Discuss My Requirements" : "Request a Quote"}<ArrowRight size={18} aria-hidden="true" /></a><a href="tel:+2348064600743" className={hero.call}><Phone size={18} aria-hidden="true" />Call Our Team</a></div><ul className={hero.benefits}>{overview.benefits.map(benefit=><li key={benefit}>{benefit}</li>)}</ul></div>
    </article></div></section>
    <section className={styles.section} aria-labelledby="subservice-needs"><div className={styles.container}>
      <div className={styles.centerHeading}><h2 id="subservice-needs">Let’s start with your requirements.</h2><p className={styles.intro}>{c.requirements}</p></div>
      <div className={styles.useGrid}>{overview.guidance.items.map(item=><article className={styles.serviceDetail} key={item.title}><item.icon size={30} aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </div></section>
    <section className={styles.section} aria-labelledby="subservice-scope"><div className={styles.container}>
      <div className={styles.centerHeading}><h2 id="subservice-scope">What we’ll work through together.</h2><p className={styles.intro}>{c.scope}</p></div>
      <div className={styles.conditions}>{overview.comparison.items.map(item=><article key={item.title}><div><h3>{item.title}</h3><p>{item.text}</p></div><div className={styles.conditionArt}><Image src={c.image} alt={c.imageAlt} fill sizes="(max-width: 767px) 50vw, 300px" /></div></article>)}</div>
    </div></section>
    <section className={styles.support} aria-labelledby="subservice-support"><div className={`${styles.container} ${styles.supportGrid}`}><h2 id="subservice-support">Clear advice.<br />An agreed next step.</h2><div>{[
      ["Your requirements first", c.requirements], ["Know the scope", c.scope], ["Decide with the details", c.provisional ? "Availability and service scope must be confirmed before any work is agreed." : "Review the proposed work, pricing and arrangements before you approve."],
    ].map(([title,text])=><div key={title} className={styles.supportItem}><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
    <section id={quoteId} className={styles.section} aria-labelledby="subservice-enquiry"><div className={`${styles.container} ${styles.quoteGrid}`}>
      <div className={styles.quotePhoto}><Image src={c.photo.image} alt={c.photo.alt} fill style={{ objectFit: "contain" }} sizes="(max-width: 767px) 90vw, 550px" /></div>
      <div><h2 id="subservice-enquiry">Tell us about your {c.groupSlug === "equipment-supply" ? "equipment needs" : "requirements"}.</h2><p className={styles.intro}>{c.requirements}</p>
        <ContactForm embedded defaultSubject={c.title} defaultMessage={`I’m enquiring about ${c.title}.\n\nMy requirements:\n\nLocation:\nPreferred timeline:`} />
      </div>
    </div></section>
    <section className={styles.section} aria-labelledby="subservice-process"><div className={styles.container}><div className={styles.centerHeading}><h2 id="subservice-process">A clear next step.</h2></div><div className={styles.steps}>{overview.process.items.map(item=><div key={item.title}><item.icon size={32} aria-hidden="true" /><div><h3>{item.title}</h3><p className={styles.stepDescription}>{item.text}</p></div></div>)}</div></div></section>
    <section className={styles.section} aria-labelledby="subservice-questions"><div className={styles.container}><div className={styles.centerHeading}><h2 id="subservice-questions">Before you decide.</h2></div><div className={styles.faqs}>{c.faqs.map(faq=><details key={faq.question}><summary>{faq.question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div></div></section>
    <RelatedSubservices groupSlug={c.groupSlug} currentSlug={c.slug} />
    <section className={styles.closing}><div className={styles.container}><h2>{overview.closing.title}</h2><a href={`#${quoteId}`} className={styles.button}>{c.provisional ? "Discuss My Requirements" : "Request a Quote"}</a></div></section>
  </main>;
}
