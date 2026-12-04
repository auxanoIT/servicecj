import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import type { IndustryLanding } from "@/data/industry-landings";
import styles from "./business-workstation-hero.module.css";

export function IndustryWorkstationHero({ hero }: { hero: IndustryLanding["hero"] }) {
  const { props: desktop } = getImageProps({
    src: hero.image, width: hero.mobileImage ? 1920 : 1440, height: hero.mobileImage ? 640 : 960,
    alt: hero.alt,
    sizes: "(min-width: 1600px) 1600px, 100vw", quality: 90, loading: "eager", fetchPriority: "high",
  });
  const { props: mobile } = getImageProps({
    src: hero.mobileImage ?? hero.image, width: hero.mobileImage ? 1080 : 1440, height: hero.mobileImage ? 810 : 960,
    alt: "", sizes: "100vw", quality: 90,
  });
  return <section id="business-introduction" className={`${styles.hero} ${hero.mobileImage ? "" : styles.sectorHero}`} aria-labelledby="business-title">
    <div className={styles.copy}>
      <h1 id="business-title">{hero.title}</h1>
      <p className={styles.lead}>{hero.lead}</p>
      <p className={styles.description}>{hero.description}</p>
      <div className={styles.actions}><Link className={styles.quote} href="#office-enquiry">{hero.cta}<ArrowRight size={19} aria-hidden /></Link><a className={styles.call} href="tel:+2348064600743"><Phone size={18} aria-hidden />Call Our Team</a></div>
    </div>
    <div className={`${styles.visual} ${hero.mobileImage ? "" : styles.sectorVisual}`}>
      <picture><source media="(max-width: 767px)" srcSet={mobile.srcSet} sizes={mobile.sizes} width={hero.mobileImage ? 1080 : 1440} height={hero.mobileImage ? 810 : 960} /><img {...desktop} /></picture>
      <nav className={styles.serviceLinks} aria-label="Related technology services">
        <Link href="/services/equipment-supply" className={styles.equip}>{hero.links[0]}<svg viewBox="0 0 70 60" aria-hidden><path d="M1 1 L30 10 L50 50" /><circle cx="50" cy="50" r="3" /></svg></Link>
        <Link href="/services/network-infrastructure" className={styles.connect}>{hero.links[1]}<svg viewBox="0 0 70 60" aria-hidden><path d="M50 1 L50 20 L25 50" /><circle cx="25" cy="50" r="3" /></svg></Link>
        <Link href="/services/upgrades-maintenance" className={styles.care}>{hero.links[2]}<svg viewBox="0 0 80 35" aria-hidden><path d="M79 30 L45 30 L5 5" /><circle cx="5" cy="5" r="3" /></svg></Link>
      </nav>
    </div>
  </section>;
}
