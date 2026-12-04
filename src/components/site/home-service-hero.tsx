"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { serviceGroups } from "@/data/business";
import styles from "./home-service-hero.module.css";

const artwork: Record<string, string> = {
  "equipment-supply": "sales",
  "repairs-maintenance": "repairs",
  "upgrades-maintenance": "maintenance",
  "printer-copier-support": "printers",
  "network-infrastructure": "networking",
  "cctv-security": "security",
  "technical-support": "consultancy",
};

export function HomeServiceHero() {
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ progress: 0, visible: 1 });

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => {
      const distance = element.scrollWidth - element.clientWidth;
      setPosition({
        progress: distance > 0 ? Math.max(0, Math.min(1, element.scrollLeft / distance)) : 0,
        visible: Math.min(1, element.clientWidth / element.scrollWidth),
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction: number) => {
    const element = rail.current;
    if (!element) return;
    const card = element.querySelector<HTMLElement>("a");
    element.scrollBy({
      left: direction * ((card?.offsetWidth ?? 220) + 20),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <section className={styles.hero} aria-labelledby="service-hero-title">
      <div className={styles.intro}>
        <h1 id="service-hero-title">The right tech.<br /><span>The right support.</span></h1>
        <p>Laptops, desktops, repairs and IT support—all in one place.</p>
        <Link href="/contact" className={styles.quote}>Request a Quote</Link>
      </div>

      <div className={styles.carousel}>
        <div ref={rail} id="hero-service-cards" className={styles.rail} aria-label="Our services">
          {serviceGroups.map((service, index) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className={styles.card}>
              <div className={styles.artwork}>
                <Image
                  src={`/images/hero-services/${artwork[service.slug]}-v1.webp`}
                  alt=""
                  fill
                  priority={index < 4}
                  sizes="(max-width: 640px) 180px, (max-width: 900px) 28vw, 240px"
                />
              </div>
              <h2>{service.title}</h2>
            </Link>
          ))}
        </div>
        <div className={styles.arrows}>
          <button type="button" onClick={() => move(-1)} disabled={position.progress <= 0.001} aria-label="Previous services" aria-controls="hero-service-cards"><ChevronLeft size={22} aria-hidden="true" /></button>
          <button type="button" onClick={() => move(1)} disabled={position.visible >= 1 || position.progress >= 0.999} aria-label="Next services" aria-controls="hero-service-cards"><ChevronRight size={22} aria-hidden="true" /></button>
        </div>
        <div className={styles.controls}>
          <div className={styles.track} aria-hidden="true">
            <span style={{ width: `${position.visible * 100}%`, left: `${position.progress * (1 - position.visible) * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
