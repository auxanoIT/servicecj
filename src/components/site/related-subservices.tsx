import { subserviceLandings } from "@/data/subservice-landings";
import { RelatedSubserviceCards } from "./related-subservice-cards";
import styles from "./computer-sales-landing.module.css";

export function RelatedSubservices({ groupSlug, currentSlug }: { groupSlug: string; currentSlug: string }) {
  const items = subserviceLandings.filter(item => item.groupSlug === groupSlug && item.slug !== currentSlug).map(item => ({
    href: `/services/${item.groupSlug}/${item.slug}`,
    title: item.title,
    description: item.headline,
    image: item.groupSlug === "equipment-supply" && item.slug === "laptops-desktops" ? "/images/promos/service-centre-consultation-v1.webp" : item.photo.image,
    alt: item.photo.alt,
  }));
  if (!items.length) return null;
  return <section className={styles.section} aria-labelledby="related-subservices"><div className={styles.container}>
    <div className={styles.centerHeading}><h2 id="related-subservices">More ways we can help.</h2><p className={styles.intro}>Find the support that fits your next step.</p></div>
    <RelatedSubserviceCards items={items} />
  </div></section>;
}
