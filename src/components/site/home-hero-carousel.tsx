"use client";

import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./home-hero-carousel.module.css";

const heroSlides = [
  {
    title: ["Your next laptop", "starts here."],
    body: "New and pre-owned laptops for work, school and everyday life.",
    cta: "Get a Quote",
    explore: "Explore Laptops",
    href: "/services/equipment-supply",
    image: "/images/menu-equipment.webp",
    alt: "Laptop and computer equipment on a desk"
  },
  {
    title: ["Get back to", "what matters."],
    body: "Laptop or desktop trouble? Let’s get it working for you again.",
    cta: "Request a Repair",
    explore: "Explore Repairs",
    href: "/services/repairs-maintenance",
    image: "/images/menu-repairs.webp",
    alt: "Technician repairing a laptop"
  },
  {
    title: ["Keep your business", "connected."],
    body: "Reliable networks, maintained equipment and support for your team.",
    cta: "Get a Quote",
    explore: "Explore IT Support",
    href: "/services/technical-support",
    image: "/images/menu-corporate.webp",
    alt: "Technician maintaining business network equipment"
  }
];

export function HomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const selectSlide = (index: number) =>
    setActiveIndex((index + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    if (isPaused) return;

    // Restart the full reading interval after automatic or manual navigation.
    const timeout = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % heroSlides.length);
    }, 8000);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, isPaused]);

  return (
    <section className={styles.section} aria-label="Service Centre highlights" aria-roledescription="carousel">
      <div className="container-page pt-5 md:pt-8">
        <div className={styles.stage}>
          <div className={styles.track}>
            {heroSlides.map((slide, index) => {
              const Heading = index === 0 ? "h1" : "h2";
              return (
                <article key={slide.href} className={`${styles.slide} ${activeIndex === index ? styles.active : ""}`} aria-hidden={activeIndex !== index} inert={activeIndex !== index}>
                  <div className={styles.photo}>
                    <Image src={slide.image} alt={slide.alt} fill priority={index === 0} quality={85} sizes="(min-width: 1280px) 1180px, 100vw" className={styles.image} />
                  </div>
                  <div className={styles.content}>
                    <Heading className={styles.heading}>{slide.title[0]}<br />{slide.title[1]}</Heading>
                    <p className={styles.description}>{slide.body}</p>
                    <div className={styles.actions}>
                      <Link href="/contact" className={styles.primary}>{slide.cta}<ArrowUpRight size={17} aria-hidden /></Link>
                      <Link href={slide.href} className={styles.explore}>{slide.explore}<ArrowRight size={17} aria-hidden /></Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className={styles.controls}>
            <div className={styles.dots} aria-label="Choose a banner">
              {heroSlides.map((slide, index) => (
                <button key={slide.href} type="button" onClick={() => selectSlide(index)} className={styles.dot} aria-label={slide.title.join(" ")} aria-pressed={activeIndex === index}><span /></button>
              ))}
            </div>
            <div className={styles.arrows}>
              <button type="button" onClick={() => setIsPaused((paused) => !paused)} className={styles.arrow} aria-label={isPaused ? "Resume automatic banners" : "Pause automatic banners"}>{isPaused ? <Play size={17} aria-hidden /> : <Pause size={17} aria-hidden />}</button>
              <button type="button" onClick={() => selectSlide(activeIndex - 1)} className={styles.arrow} aria-label="Previous banner"><ChevronLeft size={19} aria-hidden /></button>
              <button type="button" onClick={() => selectSlide(activeIndex + 1)} className={styles.arrow} aria-label="Next banner"><ChevronRight size={19} aria-hidden /></button>
            </div>
          </div>
          <span className="sr-only" aria-live={isPaused ? "polite" : "off"} aria-atomic="true">{heroSlides[activeIndex].title.join(" ")}</span>
        </div>
      </div>
    </section>
  );
}
