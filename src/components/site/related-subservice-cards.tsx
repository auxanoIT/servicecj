"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./related-subservice-cards.module.css";

export type RelatedServiceCard = { href: string; title: string; description: string; image: string; alt: string };

export function RelatedSubserviceCards({ items }: { items: RelatedServiceCard[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ progress: 0, visible: 1 });
  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => {
      const distance = element.scrollWidth - element.clientWidth;
      setPosition({ progress: distance > 0 ? Math.max(0, Math.min(1, element.scrollLeft / distance)) : 0, visible: Math.min(1, element.clientWidth / element.scrollWidth) });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => { observer.disconnect(); element.removeEventListener("scroll", update); };
  }, [items]);
  const move = (direction: number) => {
    const element = rail.current;
    if (!element) return;
    const card = element.querySelector<HTMLElement>("a");
    element.scrollBy({ left: direction * ((card?.offsetWidth ?? 350) + 24), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return <div className={styles.carousel}>
    <div ref={rail} className={styles.rail} aria-label="Related services">
      {items.map(item => <Link href={item.href} key={item.href} className={styles.card}>
        <div className={styles.photo}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 600px) 85vw, (max-width: 900px) 45vw, 380px" /></div>
        <div className={styles.copy}><h3>{item.title}</h3><p>{item.description}</p><span className={styles.arrow} aria-hidden="true"><ArrowUpRight size={20} /></span></div>
      </Link>)}
    </div>
    <div className={styles.controls}>
      <div className={styles.buttons}><button type="button" disabled={position.progress <= .001} onClick={() => move(-1)} aria-label="Previous related services"><ChevronLeft size={20} aria-hidden="true" /></button><button type="button" disabled={position.visible >= 1 || position.progress >= .999} onClick={() => move(1)} aria-label="Next related services"><ChevronRight size={20} aria-hidden="true" /></button></div>
      <div className={styles.track} aria-hidden="true"><span style={{ width: `${position.visible * 100}%`, left: `${position.progress * (1 - position.visible) * 100}%` }} /></div>
    </div>
  </div>;
}
