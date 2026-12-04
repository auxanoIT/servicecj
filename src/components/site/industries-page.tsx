import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardList, Monitor, Users } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { homeUserIndustry, industryDirectory } from "@/data/industries";
import styles from "./industries-page.module.css";

const planning = [
  { icon: Users, title: "Your people", text: "Who will use the technology, and for what tasks?" },
  { icon: Monitor, title: "Your space", text: "Your location, existing equipment and connection needs." },
  { icon: ClipboardList, title: "Your priorities", text: "Your budget, timeline and support requirements." },
];

export function IndustriesPage() {
  return <main className={styles.page}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://servicecentre.com.ng" },
      { "@type": "ListItem", position: 2, name: "Industries", item: "https://servicecentre.com.ng/industries" },
    ] }} />
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><div className={styles.container}><ol><li><Link href="/">Home</Link></li><li aria-current="page">Industries</li></ol></div></nav>

    <section id="industries-introduction" className={styles.hero} aria-labelledby="industries-title"><div className={styles.container}>
      <div className={styles.heroCard}>
        <div className={styles.heroImage}><Image src="/images/who-we-serve/businesses-corporate-v2.webp" alt="Office professionals discussing their work at a desktop computer" fill priority quality={90} sizes="(max-width: 767px) 100vw, 1180px" /></div>
        <div className={styles.heroFade} aria-hidden />
        <div className={styles.heroCopy}><h1 id="industries-title">Technology for the way you work.</h1><p>Different spaces. Different priorities. Practical IT solutions shaped around yours.</p><div className={styles.actions}><Link className={styles.button} href="/contact?enquiry=industry-requirements">Discuss Your Requirements<ArrowRight size={18} aria-hidden /></Link><Link className={styles.outlineButton} href="#find-your-industry">Find Your Industry</Link></div></div>
      </div>
    </div></section>

    <section id="find-your-industry" className={styles.directory} aria-labelledby="directory-title"><div className={styles.container}>
      <div className={styles.heading}><h2 id="directory-title">Find your industry.</h2><p>See how we can support your day-to-day work.</p></div>
      <div className={styles.cards}>{industryDirectory.map(industry => <Link key={industry.slug} href={`/industries/${industry.slug}`} className={styles.card} aria-describedby={`${industry.slug}-description`}>
        <div className={styles.cardImage}><Image src={industry.image} alt={industry.imageAlt} fill sizes="(max-width: 600px) 95vw, (max-width: 1000px) 45vw, 390px" /></div>
        <div className={styles.cardCopy}><h3>{industry.title}</h3><p id={`${industry.slug}-description`}>{industry.text}</p><ArrowRight size={23} className={styles.cardArrow} aria-hidden /></div>
      </Link>)}</div>
    </div></section>

    <section id="home-personal-support" className={styles.homeSection} aria-labelledby="home-title"><div className={styles.container}>
      <div className={styles.homeCard}><div className={styles.homeImage}><Image src={homeUserIndustry.image} alt={homeUserIndustry.imageAlt} fill sizes="(max-width: 767px) 95vw, 700px" /></div><div className={styles.homeFade} aria-hidden /><div className={styles.homeCopy}><h2 id="home-title">Working from home?</h2><p>{homeUserIndustry.text}</p><Link className={styles.textLink} href={`/industries/${homeUserIndustry.slug}`}>Help for Home & Personal Use<ArrowRight size={18} aria-hidden /></Link></div></div>
    </div></section>

    <section id="plan-your-setup" className={styles.planning} aria-labelledby="planning-title"><div className={styles.container}>
      <div className={styles.heading}><h2 id="planning-title">Start with your setting.<br />We’ll plan the next step.</h2><p>Tell us what your team needs to do—not just which equipment to buy.</p></div>
      <div className={styles.priorities}>{planning.map(item => <div className={styles.priority} key={item.title}><item.icon size={40} strokeWidth={1.5} aria-hidden /><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div>
    </div></section>

    <section id="industry-quote" className={styles.closing} aria-labelledby="industry-quote-title"><div className={styles.container}><h2 id="industry-quote-title">Let’s talk about your workspace.</h2><p>A new setup, an existing issue or a plan for your team. Tell us what you need.</p><Link className={styles.button} href="/contact?enquiry=industry-requirements">Request a Quote<ArrowRight size={18} aria-hidden /></Link><a className={styles.phone} href="tel:+2348064600743">Or call <strong>0806 460 0743</strong></a></div></section>
  </main>;
}
