"use client";

import { ArrowLeft, ArrowRight, Check, Laptop, Monitor, Wrench } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { buildQuoteMessage, emptyGuideDetails, enquiryKinds, guideQuestions, type EnquiryKind, type GuideDetails, type GuideQuestion } from "@/data/quote-guide";
import styles from "./home-quote-guide.module.css";

export type QuotePrefill = { questionId: string; answer: string; requestId: number };
type QuoteGuideProps = { initialKind?: EnquiryKind; id?: string; headingText?: string; description?: string; customQuestions?: GuideQuestion[]; requestLabel?: string; imageSrc?: string; visualPoints?: string[]; prefill?: QuotePrefill };

export function HomeQuoteGuide({ initialKind, id = "our-services", headingText, description, customQuestions, requestLabel, imageSrc, visualPoints, prefill }: QuoteGuideProps = {}) {
  const [kind, setKind] = useState<EnquiryKind | null>(initialKind ?? null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [details, setDetails] = useState<GuideDetails>({ ...emptyGuideDetails });
  const [step, setStep] = useState(initialKind ? 1 : 0);
  const [submitted, setSubmitted] = useState(false);
  const [formVersion, setFormVersion] = useState(0);
  const submittedRef = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const questions = kind ? customQuestions ?? guideQuestions[kind] : [];
  const detailsStep = questions.length + 1;
  const reviewStep = detailsStep + 1;
  const review = step === reviewStep && kind !== null;
  const question = step > 0 && step < detailsStep ? questions[step - 1] : null;
  const title = submitted ? "Request received" : review ? "Review your request" : step === 0 ? "What do you need help with?" : step === detailsStep ? "A few final details" : question?.label;
  const summary = buildQuoteMessage(kind, answers, details, { questions, requestLabel });
  useEffect(() => {
    if (!prefill || !initialKind) return;
    const available = customQuestions ?? guideQuestions[initialKind];
    const index = available.findIndex(question => question.id === prefill.questionId && question.options.includes(prefill.answer));
    if (index < 0) return;
    setKind(initialKind);
    setAnswers(previous => ({ ...previous, [prefill.questionId]: prefill.answer }));
    setStep(index + 1);
    if (submittedRef.current) {
      setSubmitted(false);
      submittedRef.current = false;
      setFormVersion(value => value + 1);
    }
    const frame = requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [prefill, initialKind, customQuestions]);
  useEffect(() => {
    if (started.current) {
      heading.current?.focus({ preventScroll: true });
      if (window.matchMedia("(max-width: 900px)").matches) {
        heading.current?.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }
    started.current = true;
  }, [step, submitted]);
  const chooseKind = (next: EnquiryKind) => {
    if (kind !== next) { setAnswers({}); setDetails({ ...emptyGuideDetails }); }
    setKind(next);
  };
  const next = (event: FormEvent) => { event.preventDefault(); setStep(value => value + 1); };
  const changeDetail = (key: keyof GuideDetails, value: string) => setDetails(previous => ({ ...previous, [key]: value }));

  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={`${styles.layout} ${visualPoints ? styles.compactLayout : ""}`}>
        <div className={styles.visual}>
          <div className={styles.visualCopy}>
            <h2 id={`${id}-title`}>{headingText ?? <>Let’s find what<br />works for you.</>}</h2>
            <p>{description ?? <>Answer a few quick questions.<br />We’ll take it from there.</>}</p>
          </div>
          {visualPoints ? <ul className={styles.visualPoints}>{visualPoints.map(point => <li key={point}><Check size={19} aria-hidden />{point}</li>)}</ul> : <><div className={styles.product}><Image src={imageSrc ?? "/images/hero-services/sales-v1.webp"} alt="" fill sizes="(min-width: 900px) 420px, 280px" /></div><div className={styles.visualFooter}><Laptop size={19} aria-hidden /><Monitor size={19} aria-hidden /><Wrench size={19} aria-hidden /><span>{initialKind ? "Your requirements. A clear next step." : "Sales. Repairs. Business IT."}</span></div></>}
        </div>
        <div className={styles.questionnaire}>
          <div className={styles.stepInfo}><span>{review ? "Your quote request" : "Your requirements"}</span><span>{step === 0 ? "Get started" : `Step ${step + (initialKind ? 0 : 1)} of ${reviewStep + (initialKind ? 0 : 1)}`}</span></div>
          <div className={styles.progress} aria-hidden><span style={{ width: `${step === 0 ? 8 : (step / reviewStep) * 100}%` }} /></div>
          <h3 ref={heading} tabIndex={-1} className={styles.question} aria-live="polite">{title}</h3>
          {!review && <form onSubmit={next}>
            {step === 0 && <fieldset className={styles.options}><legend className={styles.srOnly}>What do you need help with?</legend>{enquiryKinds.map(item => <label key={item.id} className={`${styles.option} ${kind === item.id ? styles.selected : ""}`}><input type="radio" name="enquiry-kind" value={item.id} checked={kind === item.id} onChange={() => chooseKind(item.id)} required /><span><strong>{item.label}</strong><small>{item.description}</small></span>{kind === item.id && <Check size={18} aria-hidden />}</label>)}</fieldset>}
            {question && <fieldset key={question.id} className={`${styles.options} ${styles.choiceGrid}`}><legend className={styles.srOnly}>{question.label}</legend>{question.options.map(option => <label key={option} className={`${styles.option} ${answers[question.id] === option ? styles.selected : ""}`}><input type="radio" name={question.id} value={option} checked={answers[question.id] === option} onChange={() => setAnswers(previous => ({ ...previous, [question.id]: option }))} required /><span>{option}</span>{answers[question.id] === option && <Check size={18} aria-hidden />}</label>)}</fieldset>}
            {step === detailsStep && <div className={styles.details}>
              {kind === "purchase" && <label>How many computers?<input type="number" min="1" max="10000" step="1" required value={details.quantity} onChange={event => changeDetail("quantity", event.target.value)} /></label>}
              <label>{kind === "repair" ? "Device brand & model (optional)" : kind === "business" ? "Equipment or setup details (optional)" : "Preferred model or specifications (optional)"}<input maxLength={250} value={details.model} onChange={event => changeDetail("model", event.target.value)} placeholder={kind === "repair" ? "e.g. HP ProBook 450; not sure is fine" : kind === "business" ? "e.g. equipment models or number of workstations" : "e.g. 16GB RAM, 512GB SSD"} /></label>
              <label>City or area<input required maxLength={150} autoComplete="address-level2" value={details.location} onChange={event => changeDetail("location", event.target.value)} placeholder="e.g. Ikeja, Lagos" /></label>
              <label>When do you need it?<select value={details.timeline} onChange={event => changeDetail("timeline", event.target.value)}>{["Not sure yet", "As soon as possible", "Within a week", "Within a month", "Planning ahead"].map(value => <option key={value}>{value}</option>)}</select></label>
              <label className={styles.full}>Anything else? (optional)<textarea maxLength={2000} rows={3} value={details.notes} onChange={event => changeDetail("notes", event.target.value)} placeholder="Describe the fault, your project or any other requirements." /></label>
            </div>}
            <div className={styles.actions}>{step > (initialKind ? 1 : 0) && <button className={styles.back} type="button" onClick={() => setStep(value => value - 1)}><ArrowLeft size={17} aria-hidden />Back</button>}<button className={styles.continue} type="submit" disabled={step === 0 ? !kind : question ? !answers[question.id] : false}>{step === detailsStep ? "Review My Request" : "Continue"}<ArrowRight size={17} aria-hidden /></button></div>
          </form>}
          <div hidden={!review}>
            {!submitted && <><p className={styles.reviewIntro}>Your answers are included below. Edit your request, add your contact details and send it when you’re ready.</p><button className={styles.back} type="button" onClick={() => setStep(detailsStep)}><ArrowLeft size={17} aria-hidden />Edit answers</button></>}
            <ContactForm key={formVersion} defaultSubject={kind ? `Quote request: ${requestLabel ?? enquiryKinds.find(item => item.id === kind)?.label}` : ""} defaultMessage={summary} guided onSuccess={() => { submittedRef.current = true; setSubmitted(true); }} />
          </div>
          {!review && <p className={styles.footnote}>Not sure? Choose the closest answer. Nothing is sent until you review and submit.</p>}
        </div>
      </div>
    </section>
  );
}
