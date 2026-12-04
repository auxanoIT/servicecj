"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./use-case-strip.module.css";

const audiences = [
  { key: "individuals-home", title: "Individuals & Home Offices", copy: "Computer sales, repairs and upgrades, with help connecting your home workspace.", alt: "Nigerian home-office professional using a laptop and desktop with a Wi-Fi router" },
  { key: "businesses-corporate", title: "Businesses & Corporate Offices", copy: "Equipment, networking, maintenance and IT advice shaped around your team.", alt: "Nigerian office professionals with computers, a printer and network equipment" },
  { key: "schools-training", title: "Schools & Training Centres", copy: "Connected computer labs, printers and technical support for learning.", alt: "Nigerian instructor helping learners in a desktop computer lab" },
  { key: "retail-hospitality", title: "Retail & Hospitality", copy: "Computers, printing, Wi-Fi, CCTV and maintenance for your daily operations.", alt: "Nigerian hotel receptionist using a desktop computer and printer" },
  { key: "estates-property", title: "Estates & Property Managers", copy: "CCTV, networking and practical technical support for the properties you manage.", alt: "Nigerian property manager and technician discussing CCTV and surveillance equipment" },
  { key: "events-projects", title: "Events & Project Teams", copy: "Equipment, connectivity, printing and setup assistance for your next project.", alt: "Nigerian event coordinators preparing laptops and printing equipment at registration" },
  { key: "ngos-public", title: "NGOs & Public Institutions", copy: "Equipment supply, infrastructure, maintenance and IT consultancy for your programmes.", alt: "Nigerian programme coordinators using computers in a community resource office" },
];

export function UseCaseStrip() {
  const rail = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState({ progress: 0, visible: 0 });
  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => {
      const distance = element.scrollWidth - element.clientWidth;
      setScroll({ progress: distance > 0 ? Math.max(0, Math.min(1, element.scrollLeft / distance)) : 0, visible: Math.min(1, element.clientWidth / element.scrollWidth) });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => { observer.disconnect(); element.removeEventListener("scroll", update); };
  }, []);
  const move = (direction: number) => {
    const element = rail.current;
    if (!element) return;
    const card = element.querySelector<HTMLElement>("a");
    element.scrollBy({ left: direction * ((card?.offsetWidth ?? 340) + 24), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <section id="who-we-serve" className={styles.section} aria-labelledby="audience-heading">
      <div className="container-page">
        <div className={styles.heading}>
          <h2 id="audience-heading">Technology that fits your world.</h2>
          <p>Computers, repairs, networks, security and IT support—for the way you live, learn and work.</p>
        </div>
        <div ref={rail} id="audience-cards" className={styles.rail} aria-label="Who we serve">
          {audiences.map(audience => (
            <Link key={audience.key} href={`/contact?request=${audience.key}`} className={styles.card} aria-describedby={`audience-${audience.key}-description`}>
              <Image src={`/images/who-we-serve/${audience.key}-v2.webp`} alt={audience.alt} fill sizes="(max-width: 600px) 85vw, (max-width: 900px) 45vw, 360px" className={styles.image} />
              <div className={styles.panel}>
                <div className={styles.title}><h3>{audience.title}</h3><ArrowRight size={20} aria-hidden="true" /></div>
                <div className={styles.description}><div><p id={`audience-${audience.key}-description`}>{audience.copy}</p></div></div>
              </div>
            </Link>
          ))}
        </div>
        <div className={styles.controls}>
          <div className={styles.arrows}>
            <button type="button" onClick={() => move(-1)} disabled={scroll.progress <= .001} aria-label="Previous audiences" aria-controls="audience-cards"><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => move(1)} disabled={scroll.visible >= 1 || scroll.progress >= .999} aria-label="Next audiences" aria-controls="audience-cards"><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
          <div className={styles.track} aria-hidden="true"><span style={{ width: `${scroll.visible * 100}%`, left: `${scroll.progress * (1 - scroll.visible) * 100}%` }} /></div>
        </div>
      </div>
    </section>
  );
}
