import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Phone } from "lucide-react";
import type { IndustryArticle } from "@/lib/sanity/industry-articles";
import styles from "./resources.module.css";

export function ResourceCard({ article }: { article: IndustryArticle }) {
  return <Link href={`/guides/${article.slug}`} className={styles.articleCard}>
    <div className={styles.cardImage}>{article.image ? <Image src={article.image} alt={article.imageAlt ?? ""} fill sizes="(max-width: 640px) 92vw, (max-width: 1000px) 45vw, 380px" /> : <BookOpen size={48} strokeWidth={1.3} aria-hidden />}</div>
    <div className={styles.cardCopy}><h3>{article.title}</h3><p>{article.excerpt}</p><ArrowRight size={22} aria-hidden /></div>
  </Link>;
}
export function ResourceFeature({ article, label = "Read the guide" }: { article: IndustryArticle; label?: string }) {
  return <Link href={`/guides/${article.slug}`} className={styles.feature}>
    <div className={styles.featureImage}>{article.image ? <Image src={article.image} alt={article.imageAlt ?? ""} fill sizes="(max-width: 767px) 92vw, 680px" /> : <BookOpen size={76} strokeWidth={1.1} aria-hidden />}</div>
    <div className={styles.featureCopy}><h2>{article.title}</h2><p>{article.excerpt}</p><span>{label}<ArrowRight size={20} aria-hidden /></span></div>
  </Link>;
}
export function ResourceHelp({ title = "Need advice for your own setup?", text = "Tell us what you’re working with. We’ll help you find a practical next step." }: { title?: string; text?: string }) {
  return <section className={styles.help}><div className={`${styles.container} ${styles.helpLayout}`}><div><h2>{title}</h2><p>{text}</p></div><div className={styles.helpActions}><Link className={styles.whiteButton} href="/contact?request=technology-advice">Ask Our Team<ArrowRight size={18} aria-hidden /></Link><a href="tel:+2348064600743" className={styles.phone}><Phone size={20} aria-hidden />0806 460 0743</a></div></div></section>;
}
export function ResourceEmpty({ topic = false }: { topic?: boolean }) {
  return <div className={styles.empty}><BookOpen size={42} strokeWidth={1.3} aria-hidden /><h2>{topic ? "Our guides for this topic are on the way." : "Our practical guides are on the way."}</h2><p>Have a question about your computer, network or IT setup? Talk to our team while we prepare the first articles.</p><Link className={styles.button} href="/contact?request=technology-advice">Ask Our Team<ArrowRight size={18} aria-hidden /></Link></div>;
}
