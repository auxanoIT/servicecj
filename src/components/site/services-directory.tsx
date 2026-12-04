import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { serviceDirectoryCards, servicesDirectoryFaqs, servicesDirectoryHero } from "@/data/services-directory";
import styles from "./services-directory.module.css";

const quoteHref = "/contact?request=services-enquiry";

export function ServicesDirectory() {
  return <main className={styles.page}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://servicecentre.com.ng" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://servicecentre.com.ng/services" },
    ] }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Service Centre NG services", itemListElement: serviceDirectoryCards.map((card, index) => ({ "@type": "ListItem", position: index + 1, name: card.title, url: `https://servicecentre.com.ng${card.href}` })) }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: servicesDirectoryFaqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }} />

    <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><div className={styles.container}><ol><li><Link href="/">Home</Link></li><li aria-current="page">Services</li></ol></div></nav>

    <section className={styles.hero} aria-labelledby="services-title"><div className={`${styles.container} ${styles.heroGrid}`}>
      <div className={styles.heroCopy}>
        <h1 id="services-title">Find the help<br /><span>you need.</span></h1>
        <p>Computers, repairs and practical IT services for your home, team or workspace.</p>
        <div className={styles.actions}><Link className={styles.primary} href="#find-a-service">Find a Service<ArrowRight size={19} aria-hidden /></Link><Link className={styles.secondary} href={quoteHref}>Request a Quote</Link></div>
      </div>
      <div className={styles.heroImage}><Image src={servicesDirectoryHero.image} alt={servicesDirectoryHero.alt} width={1440} height={960} priority quality={90} sizes="(max-width: 767px) 100vw, (max-width: 1240px) 56vw, 700px" /></div>
    </div></section>

    <section id="find-a-service" className={styles.directory} aria-labelledby="directory-title"><div className={styles.container}>
      <div className={styles.heading}><h2 id="directory-title">What do you need help with?</h2><p>Choose a service to see what’s covered.</p></div>
      <div className={styles.cards}>{serviceDirectoryCards.map((card, index) => <Link key={card.slug} href={card.href} className={`${styles.card} ${styles[card.tone]} ${index < 2 || index > 4 ? styles.wide : ""}`} aria-describedby={`${card.slug}-intro`}>
        <div className={`${styles.cardImage} ${card.slug === "technical-support" ? styles.photo : ""}`}><Image src={card.image} alt={card.alt} fill sizes={index < 2 || index > 4 ? "(max-width: 767px) 90vw, (max-width: 1240px) 45vw, 580px" : "(max-width: 767px) 90vw, (max-width: 1000px) 45vw, 380px"} /></div>
        <div className={styles.cardCopy}><h3>{card.title}</h3><p id={`${card.slug}-intro`}>{card.text}</p><ArrowRight className={styles.cardArrow} size={25} strokeWidth={1.7} aria-hidden /></div>
      </Link>)}</div>
    </div></section>

    <section className={styles.help} aria-labelledby="help-title"><div className={`${styles.container} ${styles.helpLayout}`}><div><h2 id="help-title">Not sure where to start?</h2><p>Tell us what you need to do—or what isn’t working.</p></div><Link className={styles.whiteButton} href="/#our-services">Help Me Choose<ArrowRight size={20} aria-hidden /></Link></div></section>

    <section className={styles.faqSection} aria-labelledby="services-faq-title"><div className={styles.container}>
      <div className={styles.heading}><h2 id="services-faq-title">A little clarity before you choose.</h2><p>Quick answers about requests, equipment and support.</p></div>
      <div className={styles.faqs}>{servicesDirectoryFaqs.map((faq, index) => <details key={faq.question} name="services-faq" open={index === 0}><summary>{faq.question}<ChevronDown size={20} aria-hidden /></summary><p>{faq.answer}</p></details>)}</div>
    </div></section>

    <section className={styles.closing} aria-labelledby="services-closing-title"><div className={styles.container}><h2 id="services-closing-title">Let’s talk about what you need.</h2><p>Share your requirements. We’ll help you plan the next step.</p><div className={styles.actions}><Link className={styles.primary} href={quoteHref}>Request a Quote<ArrowRight size={18} aria-hidden /></Link><a className={styles.call} href="tel:+2348064600743"><Phone size={21} aria-hidden />0806 460 0743</a></div></div></section>
  </main>;
}
