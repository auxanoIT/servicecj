"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useId, useState, type CSSProperties } from "react";

import { homeServiceSection as section } from "@/data/home-services";
import styles from "./home-services.module.css";

export function HomeServices() {
  const sectionId = useId();
  const [activeId, setActiveId] = useState(section.items[0].id);

  return (
    <section id="our-services" className={styles.section} aria-labelledby={`${sectionId}-heading`}>
      <div className="container-page">
        <div className={styles.heading}>
          <h2 id={`${sectionId}-heading`}>{section.title}</h2>
          <p className={styles.intro}>{section.description}</p>
        </div>
        <div className={styles.explorer}>
          <div className={styles.navigation} role="group" aria-label="Explore our services">
            {section.items.map((item, index) => (
              <button
                key={item.id}
                id={`${sectionId}-service-${index}`}
                type="button"
                className={styles.service}
                style={{ "--service-index": index } as CSSProperties}
                aria-expanded={item.id === activeId}
                aria-controls={`${sectionId}-panel-${index}`}
                onClick={() => setActiveId(item.id)}
              >
                <span>{item.title}</span>
                <ChevronRight className={styles.chevron} size={20} aria-hidden />
              </button>
            ))}
          </div>
          <div className={styles.panels}>
            {section.items.map((item, index) => {
              const active = item.id === activeId;
              return (
                <div
                  key={item.id}
                  id={`${sectionId}-panel-${index}`}
                  role="region"
                  aria-labelledby={`${sectionId}-service-${index}`}
                  aria-hidden={!active}
                  inert={!active}
                  data-active={active}
                  className={styles.panel}
                  style={{ "--service-index": index } as CSSProperties}
                >
                  <div className={styles.visual}>
                    <Image src={item.imageSrc} alt={item.imageAlt} fill sizes="(min-width: 1280px) 700px, (min-width: 768px) 60vw, 95vw" className={styles.image} />
                  </div>
                  <div className={styles.content}>
                    <h3>{item.lead}</h3>
                    <p>{item.description}</p>
                    <Link href={item.ctaHref} className={styles.cta}>{item.ctaLabel}<ArrowRight size={18} aria-hidden /></Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
