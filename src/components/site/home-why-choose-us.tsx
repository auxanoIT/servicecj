"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { serviceGroups } from "@/data/business";

import styles from "./home-why-choose-us.module.css";

const reasons = [
  { image: "choosing", text: "The right computer, with help choosing it. New or pre-owned options for your needs and budget.", benefits: ["Warranty options", "Delivery available"] },
  { image: "support", text: "Get more from your computer. Practical diagnostics, repairs and compatible upgrades, explained clearly.", benefits: ["Experienced technicians", "Practical advice"] },
  { image: "maintenance", text: "Care that keeps you working. Planned servicing and maintenance shaped around your equipment and operations.", benefits: ["Preventive maintenance", "Tailored arrangements"] },
  { image: "printers", text: "Keep everyday printing moving. Help with setup, connectivity, servicing and troubleshooting.", benefits: ["Setup assistance", "Ongoing maintenance"] },
  { image: "networking", text: "Connect your team with confidence. Networks and infrastructure planned around how your business works.", benefits: ["Needs-led setup", "Technical support"] },
  { image: "security", text: "A clearer view of what matters. Discuss surveillance options that suit your property and security needs.", benefits: ["Practical guidance", "Site-specific solutions"] },
  { image: "consultancy", text: "A team to turn to. Clear IT advice and hands-on support for everyday issues and bigger technology decisions.", benefits: ["On-site & remote support", "Tailored IT advice"] },
];

export function HomeWhyChooseUs() {
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => setEdges({ start: element.scrollLeft < 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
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
    element.scrollBy({ left: direction * ((card?.offsetWidth ?? 400) + 24), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <section className={styles.section} aria-labelledby="why-service-centre">
      <div className="container-page">
        <div className={styles.heading}>
          <h2 id="why-service-centre">Good tech. People you can count on.</h2>
          <p>From choosing your technology to keeping it working, we’re here to help.</p>
        </div>
        <div ref={rail} id="why-service-cards" className={styles.cards} aria-label="Why choose us for each service">
          {serviceGroups.map((service, index) => {
            const reason = reasons[index];
            return (
              <Link key={service.slug} href={`/services/${service.slug}`} className={`${styles.card} ${index === 0 ? styles.dark : styles.light}`}>
                <Image src={`/images/why-choose-us/${reason.image}-v1.webp`} alt="" fill sizes="(max-width: 767px) 90vw, 50vw" className={styles.photo} />
                <div className={styles.copy}><h3>{service.title}</h3><p>{reason.text}</p></div>
                <span className={styles.arrow} aria-hidden="true"><ArrowRight size={23} /></span>
                <ul className={styles.benefits}>{reason.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
              </Link>
            );
          })}
        </div>
        <div className={styles.navigation}>
          <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-label="Previous service benefits" aria-controls="why-service-cards"><ChevronLeft size={22} aria-hidden="true" /></button>
          <button type="button" onClick={() => move(1)} disabled={edges.end} aria-label="Next service benefits" aria-controls="why-service-cards"><ChevronRight size={22} aria-hidden="true" /></button>
        </div>
        <div className={styles.cta}><Link href="/contact">Talk to Our Team<ArrowRight size={18} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}
