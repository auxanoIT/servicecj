import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, ChevronDown, ClipboardList, Laptop, Truck } from "lucide-react";
import { ComputerQuoteForm } from "./computer-quote-form";
import { RelatedSubservices } from "./related-subservices";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd, serviceJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import styles from "./computer-sales-landing.module.css";
import overviewStyles from "./service-overview.module.css";

const faqs = [
  { question: "Can you help me choose the right specifications?", answer: "Yes. Tell us your budget, the software you use and whether you need a laptop or desktop. We’ll discuss suitable processors, memory, storage and other requirements, then confirm available options." },
  { question: "What warranty comes with my computer?", answer: "Warranty options depend on the device, its condition and applicable supplier or manufacturer coverage. We’ll confirm the specific terms for your chosen computer before you order." },
  { question: "Can you supply computers for a team?", answer: "Yes. We handle individual and bulk supply enquiries for businesses, schools and organisations. Share your quantity, specifications, location and timeline so we can review availability and prepare a quotation." },
  { question: "Can I arrange delivery or setup?", answer: "Delivery across Nigeria and setup assistance can be discussed where required. Availability, charges, timing and the scope of installation or configuration are agreed in your quotation." },
];
const uses = [
  { title: "Work & study", text: "Everyday tasks and learning.", image: "/images/who-we-serve/individuals-home-v2.webp", alt: "African professional using a computer in a home workspace" },
  { title: "Business & teams", text: "Individual and bulk supply.", image: "/images/who-we-serve/businesses-v1.webp", alt: "African business professionals working together with computers" },
  { title: "Creative work", text: "Specifications for your software.", image: "/images/computer-sales/creative-v1.webp", alt: "African creative designer working at a desktop monitor" },
];

export function ComputerSalesLanding() {
  return <main className={styles.page}>
    <JsonLd data={serviceJsonLd({ title: "Laptop & Desktop Computers", description: "New and pre-owned computers selected around your tasks, specifications and budget.", path: "/services/equipment-supply/laptops-desktops", image: "/images/hero-services/sales-v1.webp" })} />
    <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Laptop & Desktop Sales", href: "/services/equipment-supply" }, { name: "Laptops & Desktop Computers", href: "/services/equipment-supply/laptops-desktops" }])} />
    <JsonLd data={faqJsonLd(faqs)} />
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><div className={styles.container}><Link href="/services/equipment-supply">Laptop & Desktop Sales</Link><span aria-hidden="true"> / </span><span aria-current="page">Laptops & Desktop Computers</span></div></nav>
    <section className={overviewStyles.hero} aria-labelledby="computer-title"><div className={overviewStyles.container}><article className={overviewStyles.heroCard}>
      <div className={overviewStyles.heroArt}><Image src="/images/promos/service-centre-consultation-v1.webp" alt="African customer and technology specialist discussing a laptop in a computer showroom" fill priority quality={90} sizes="(min-width: 768px) 1180px, 100vw" /></div>
      <div className={overviewStyles.heroFade} aria-hidden="true" />
      <div className={overviewStyles.heroCopy}><h1 id="computer-title">Your next computer.<br />Chosen around you.</h1><p className={overviewStyles.heroDescription}>New or pre-owned. For work, study or your whole team. Tell us what you need—we’ll help you choose.</p><div className={overviewStyles.heroActions}><a href="#computer-quote" className={overviewStyles.button}>Find My Computer<ArrowRight size={18} aria-hidden="true" /></a><a href="tel:+2348064600743" className={overviewStyles.call}><Phone size={18} aria-hidden="true" />Call Our Team</a></div><ul className={overviewStyles.benefits} aria-label="Available support"><li>Warranty options</li><li>Delivery available</li><li>After-sales support</li></ul></div>
    </article></div></section>
    <section className={styles.section} aria-labelledby="computer-use-heading"><div className={styles.container}><h2 id="computer-use-heading">Start with what you do.</h2><p className={styles.intro}>The right specifications begin with your everyday needs.</p><div className={styles.useGrid}>{uses.map(use=><article key={use.title}><div className={styles.usePhoto}><Image src={use.image} alt={use.alt} fill sizes="(max-width: 767px) 90vw, 380px" /></div><h3>{use.title}</h3><p>{use.text}</p></article>)}</div></div></section>
    <section className={styles.section} aria-labelledby="computer-condition-heading"><div className={styles.container}><h2 id="computer-condition-heading">New or pre-owned.<br />Your choice.</h2><div className={styles.conditions}><article><div><h3>New computers</h3><p>A fresh start. Choose specifications for the way you work.</p></div><div className={styles.conditionArt}><Image src="/images/showcase/laptop-v1.webp" alt="Silver laptop representing new computer options" fill sizes="(max-width: 767px) 65vw, 350px" /></div></article><article><div><h3>Pre-owned computers</h3><p>A budget-conscious option. Compare condition, specifications and warranty terms.</p></div><div className={styles.conditionArt}><Image src="/images/hero-services/sales-v1.webp" alt="Laptop and desktop representing pre-owned computer enquiries" fill sizes="(max-width: 767px) 65vw, 350px" /></div></article></div></div></section>
    <section className={styles.support} aria-labelledby="computer-support-heading"><div className={`${styles.container} ${styles.supportGrid}`}><h2 id="computer-support-heading">Good advice before.<br />Support after.</h2><div>{[
      ["Choose with confidence", "Talk through your software, budget and priorities."],
      ["Know your options", "Confirm specifications, condition and warranty before ordering."],
      ["Keep moving", "Ask about setup, delivery and after-sales help."],
    ].map(([title,text])=><div className={styles.supportItem} key={title}><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
    <section id="computer-quote" className={styles.section} aria-labelledby="computer-quote-heading"><div className={`${styles.container} ${styles.quoteGrid}`}><div className={styles.quotePhoto}><Image src="/images/promos/service-centre-consultation-v1.webp" alt="African customer discussing a laptop with a technology advisor" fill sizes="(max-width: 767px) 90vw, 550px" /></div><div><h2 id="computer-quote-heading">Tell us what your computer needs to do.</h2><p className={styles.intro}>Share your budget, preferred device and the software you use. We’ll review suitable options and prepare your quote.</p><ComputerQuoteForm /></div></div></section>
    <section className={styles.section} aria-labelledby="computer-process-heading"><div className={styles.container}><h2 id="computer-process-heading">A clear next step.</h2><div className={styles.steps}>{[{Icon:ClipboardList,title:"Share your requirements"},{Icon:Laptop,title:"Review your options"},{Icon:Truck,title:"Collection or delivery"}].map(({Icon,title})=><div key={title}><Icon size={32} aria-hidden="true" /><h3>{title}</h3></div>)}</div></div></section>
    <section className={styles.section} aria-labelledby="computer-faq-heading"><div className={styles.container}><h2 id="computer-faq-heading">Before you choose.</h2><div className={styles.faqs}>{faqs.map(faq=><details key={faq.question}><summary>{faq.question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div></div></section>
    <RelatedSubservices groupSlug="equipment-supply" currentSlug="laptops-desktops" />
    <section className={styles.closing}><div className={styles.container}><h2>Let’s find the right fit.</h2><a href="#computer-quote" className={styles.button}>Request a Quote</a></div></section>
  </main>;
}
