import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Laptop, MessageCircle, Network, Phone, Printer, Search, Wrench } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { resourceLinks } from "@/data/business";
import { resourceHeroImage, resourceTopicCopy } from "@/data/resources";
import type { BlogCluster, ResourceArticle } from "@/lib/sanity/blog";
import { ResourceCard, ResourceEmpty } from "./resource-ui";
import resourceStyles from "./resources.module.css";
import styles from "./resources-hub.module.css";

const destinations = [
  { ...resourceLinks[0], text: "Practical reads for your next IT decision.", image: resourceHeroImage, alt: "Laptop and open notebook on a desk beside a window" },
  { ...resourceLinks[1], text: "Choose your next laptop or desktop with a clearer brief.", image: "/images/industries/individuals-equipment-v1.webp", alt: "Laptop, desktop monitor and accessories arranged in a home workspace" },
  { ...resourceLinks[2], text: "Quick answers about purchases, repairs and support.", image: "/images/promos/service-centre-consultation-v1.webp", alt: "Service Centre technician advising a customer at a laptop" },
];
const topicIcons: Record<string, typeof Laptop> = {
  "buying-computers": Laptop, "computer-repairs-upgrades": Wrench, "printers-copiers": Printer,
  "networking-infrastructure": Network, "cctv-security": Camera, "it-consultancy-support": MessageCircle,
};

export function ResourcesHub({ topics, articles }: { topics: BlogCluster[]; articles: ResourceArticle[] }) {
  return <main className={`${resourceStyles.page} ${styles.page}`}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://servicecentre.com.ng" },
      { "@type": "ListItem", position: 2, name: "Resources", item: "https://servicecentre.com.ng/resources" },
    ] }} />
    <nav className={`${resourceStyles.container} ${resourceStyles.breadcrumbs}`} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">Resources</span></nav>

    <section className={styles.hero} aria-labelledby="resources-title"><div className={resourceStyles.container}>
      <h1 id="resources-title">Helpful answers.<br /><span>Practical next steps.</span></h1>
      <p>Guides, insights and answers for the technology you use every day.</p>
      <form className={styles.search} action="/resources/insights" method="get" role="search" aria-label="Search resource guides"><Search size={22} aria-hidden /><input type="search" name="q" aria-label="What would you like help with?" placeholder="What would you like help with?" maxLength={300} /><button type="submit">Search<ArrowRight size={17} aria-hidden /></button></form>
    </div></section>

    <section className={styles.destinations} aria-labelledby="resource-start-title"><div className={resourceStyles.container}>
      <h2 id="resource-start-title">Where would you like to start?</h2>
      <div className={styles.destinationGrid}>{destinations.map(item => <Link key={item.href} href={item.href} className={styles.destination}>
        <div className={styles.destinationImage}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 92vw, (max-width: 1000px) 45vw, 380px" /></div>
        <div className={styles.destinationCopy}><h3>{item.title}</h3><p>{item.text}</p><ArrowRight size={25} aria-hidden /></div>
      </Link>)}</div>
    </div></section>

    <section className={styles.topics} aria-labelledby="resource-topics-title"><div className={resourceStyles.container}>
      <h2 id="resource-topics-title">Start with what’s on your mind.</h2><p>Find guidance around the question you’re asking.</p>
      <div className={styles.topicGrid}>{topics.map(topic => {
        const Icon = topicIcons[topic.slug] ?? MessageCircle;
        return <Link key={topic.slug} href={`/resources/insights/${topic.slug}`}><Icon size={29} strokeWidth={1.6} aria-hidden /><span>{resourceTopicCopy[topic.slug]?.label ?? topic.title}</span><ArrowRight size={21} aria-hidden /></Link>;
      })}</div>
    </div></section>

    <section className={styles.recent} aria-labelledby="recent-guides-title"><div className={resourceStyles.container}>
      <div className={styles.recentHeading}><h2 id="recent-guides-title">Fresh from our knowledge hub.</h2><Link href="/resources/insights">All insights<ArrowRight size={19} aria-hidden /></Link></div>
      {articles.length > 0 ? <div className={resourceStyles.articleGrid}>{articles.slice(0, 3).map(article => <ResourceCard key={article.slug} article={article} />)}</div> : <ResourceEmpty />}
    </div></section>

    <section className={styles.closing} aria-labelledby="resources-help-title"><div className={resourceStyles.container}>
      <h2 id="resources-help-title">Can’t find your answer?</h2><p>Tell us what you need. Our team will help you with the next step.</p><div className={styles.closingActions}><Link className={resourceStyles.whiteButton} href="/contact?request=resource-question">Ask Our Team<ArrowRight size={18} aria-hidden /></Link><a href="tel:+2348064600743" className={resourceStyles.phone}><Phone size={21} aria-hidden />0806 460 0743</a></div>
    </div></section>
  </main>;
}
