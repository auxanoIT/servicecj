"use client";

import { ArrowRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import styles from "./computer-showcase.module.css";

const showcaseItems = [
  { image: "laptop", alt: "Silver laptop with a blue screen, representing laptop sales" },
  { image: "desktop", alt: "Desktop computer, monitor, keyboard and mouse, representing desktop sales" },
  { image: "keyboard", alt: "Slim external wireless keyboard for laptop and desktop use" },
  { image: "mouse", alt: "Navy ergonomic wireless mouse" },
  { image: "repair", alt: "Laptop with its internal components exposed, representing computer repairs" },
  { image: "parts", alt: "RAM, SSD, cooling fan and precision tool, representing computer upgrades" },
  { image: "charger-hub", alt: "USB-C laptop charger, cable and multiport hub" }
];

export function ComputerShowcase() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={styles.section} aria-labelledby="computer-showcase-title">
      <div className={`container-page ${styles.content}`}>
        <h2 id="computer-showcase-title" className={styles.heading}>
          Laptop &amp; desktop sales.<br />
          <span>Upgrade, customize, and repair.</span>
        </h2>
        <p className={styles.description}>New and pre-owned computers, upgrades and repairs—all in one place.</p>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/services/equipment-supply">Explore Laptops &amp; Desktops<ArrowRight size={18} aria-hidden /></Link>
          <Link className={styles.secondary} href="/services/repairs-maintenance">Explore Repairs<ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>

      <div className={styles.viewport}>
        <div className={styles.track} style={{ animationPlayState: paused ? "paused" : "running" }}>
          {[0, 1].map((copy) => (
            <div key={copy} className={styles.group} aria-hidden={copy === 1 ? true : undefined}>
              {showcaseItems.map((item) => (
                <div className={`${styles.item} ${item.image === "mouse" ? styles.smallAccessory : ["keyboard", "charger-hub"].includes(item.image) ? styles.accessory : ""}`} key={item.image}>
                  <Image
                    src={`/images/showcase/${item.image}-v1.webp`}
                    alt={copy === 0 ? item.alt : ""}
                    width={960}
                    height={960}
                    loading="eager"
                    sizes={item.image === "mouse" ? "(max-width: 639px) 160px, 220px" : ["keyboard", "charger-hub"].includes(item.image) ? "(max-width: 639px) 220px, (max-width: 1023px) 300px, 340px" : "(max-width: 639px) 260px, (max-width: 1023px) 340px, 440px"}
                    className={styles.image}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
        <button
          type="button"
          className={styles.pause}
          aria-label={paused ? "Play product showcase" : "Pause product showcase"}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={19} aria-hidden /> : <Pause size={19} aria-hidden />}
        </button>
      </div>

    </section>
  );
}
