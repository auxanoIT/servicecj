"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import type { IndustryLanding } from "@/data/industry-landings";
import { HomeQuoteGuide, type QuotePrefill } from "./home-quote-guide";
import styles from "./business-industry-page.module.css";

export function IndustryEnquiry({ page }: { page: IndustryLanding }) {
  const sequence = useRef(0);
  const [prefill, setPrefill] = useState<QuotePrefill>();
  return <>
    <section id="office-scenarios" className={styles.section} aria-labelledby="scenarios-title"><div className={styles.container}>
      <div className={styles.heading}><h2 id="scenarios-title">{page.scenarios.title}</h2><p>{page.scenarios.intro}</p></div>
      <div className={styles.scenarios}>{page.scenarios.items.map(item => <a href="#office-enquiry" key={item.title} className={styles.scenario} onClick={event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        setPrefill({ questionId: "need", answer: item.need, requestId: ++sequence.current });
      }}>
        <div className={styles.scenarioImage}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 600px) 95vw, (max-width: 1000px) 45vw, 390px" /></div>
        <div className={styles.scenarioCopy}><div><h3>{item.title}</h3><ArrowRight size={19} aria-hidden /></div><p>{item.text}</p></div>
      </a>)}</div>
    </div></section>
    <HomeQuoteGuide id="office-enquiry" initialKind="business" requestLabel={page.title} headingText={page.enquiry.heading} description={page.enquiry.description} customQuestions={page.enquiry.questions} visualPoints={page.enquiry.points} prefill={prefill} />
  </>;
}
