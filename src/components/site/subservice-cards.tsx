"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import styles from "./subservice-cards.module.css";

export function SubserviceCards({ count, children }: { count: number; children: ReactNode }) {
  const id = useId();
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const scrollable = count > 4;
  useEffect(() => {
    const element = rail.current;
    if (!element || !scrollable) return;
    const update = () => setEdges({ start: element.scrollLeft < 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => { observer.disconnect(); element.removeEventListener("scroll", update); };
  }, [scrollable, count]);
  const move = (direction: number) => {
    const element = rail.current;
    const first = element?.querySelector<HTMLElement>("a");
    if (!element || !first) return;
    element.scrollBy({ left: direction * (first.offsetWidth + 18), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return <div className={styles.wrapper}>
    <div ref={rail} id={id} className={scrollable ? styles.rail : styles.grid} style={{ "--card-count": count } as CSSProperties} aria-label="Subservices">{children}</div>
    {scrollable && <div className={styles.navigation}>
      <p>Scroll to see more services</p>
      <div className={styles.arrows}>
        <button type="button" disabled={edges.start} onClick={() => move(-1)} aria-label="Previous subservices" aria-controls={id}><ChevronLeft size={21} aria-hidden /></button>
        <button type="button" disabled={edges.end} onClick={() => move(1)} aria-label="Next subservices" aria-controls={id}><ChevronRight size={21} aria-hidden /></button>
      </div>
    </div>}
  </div>;
}
