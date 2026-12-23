"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, CheckCircle2, ChevronDown, Headphones, Laptop, Loader2, Network, Printer, ShieldCheck, Wrench, Settings } from "lucide-react";
import { bookingServices, buildBookingMessage, serviceForRequest } from "@/data/booking-services";
import { trackLead } from "@/lib/analytics";
import styles from "./booking-page.module.css";

const icons = [Laptop, Wrench, Settings, Printer, Network, ShieldCheck, Headphones];
type Draft = { answers: Record<string, string>; requirements: string };
export function BookingForm({ context = "" }: { context?: string }) {
  const [serviceId, setServiceId] = useState(() => serviceForRequest(context));
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === "success") {
      confirmation.current?.focus({ preventScroll: true });
      confirmation.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }, [status]);
  const service = bookingServices.find(item => item.id === serviceId)!;
  const draft = drafts[serviceId] ?? { answers: {}, requirements: "" };
  function answer(id: string, value: string) {
    setDrafts(previous => ({ ...previous, [serviceId]: { ...draft, answers: { ...draft.answers, [id]: value } } }));
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    setStatus("sending"); setError("");
    try {
      const payload = {
        name: String(data.get("name") ?? ""), email: String(data.get("email") ?? ""), phone: String(data.get("phone") ?? ""), company: String(data.get("company") ?? ""),
        subject: `Quote request: ${service.label}`,
        message: buildBookingMessage(serviceId, draft.answers, draft.requirements, String(data.get("location") ?? ""), String(data.get("timeline") ?? ""), context),
      };
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error?.message || "We couldn’t send your enquiry. Please try again or call our team.");
      setReference(result?.submission?.id ?? result?.data?.submission?.id ?? "");
      trackLead("service_booking", service.id);
      setStatus("success");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Please try again."); setStatus("error"); }
  }
  if (status === "success") return <div ref={confirmation} tabIndex={-1} className={`${styles.formCard} ${styles.success}`} role="status"><CheckCircle2 size={44} aria-hidden /><h2>Your enquiry is in.</h2><p>Thank you. Our team will review your requirements and contact you using the details you provided.</p>{reference && <p className={styles.reference}>Your reference: <strong>{reference}</strong></p>}<p>Need to add anything? Email <a href="mailto:info@servicecentre.com.ng">info@servicecentre.com.ng</a> or call <a href="tel:+2348064600743">0806 460 0743</a>.</p><button className={styles.secondaryButton} onClick={() => { setStatus("idle"); setDrafts({}); setReference(""); }}>Send another enquiry</button></div>;

  return <form className={styles.formCard} onSubmit={submit} aria-label="Service enquiry" aria-busy={status === "sending"}>
    <fieldset className={styles.serviceFieldset} disabled={status === "sending"}>
      <legend>What can we help you with?</legend>
      <p className={styles.intro}>Choose a service, then share the details.</p>
      <div className={styles.services}>{bookingServices.map((item, index) => { const Icon = icons[index]; return <label key={item.id} className={`${styles.service} ${serviceId === item.id ? styles.selected : ""}`}>
        <input type="radio" name="service" value={item.id} checked={serviceId === item.id} onChange={() => { setServiceId(item.id); setError(""); }} />
        <Icon size={26} strokeWidth={1.7} aria-hidden /><span>{item.label}</span>{serviceId === item.id && <span className={styles.check}><Check size={13} aria-hidden /></span>}
      </label>; })}</div>
    </fieldset>
    <fieldset className={styles.detailsFieldset} disabled={status === "sending"}>
      <legend>Tell us a little more</legend>
      {context && <p className={styles.context}>About: {context}</p>}
      <div className={styles.fields} key={serviceId} aria-live="polite" aria-atomic="false">
        {service.fields.map(field => <label key={field.id} htmlFor={`booking-${field.id}`}>{field.label}
          {field.type === "select" ? <span className={styles.selectWrap}><select id={`booking-${field.id}`} value={draft.answers[field.id] ?? ""} onChange={event => answer(field.id, event.target.value)}><option value="">Select an option</option>{field.options?.map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={17} aria-hidden /></span>
            : <input id={`booking-${field.id}`} type={field.type ?? "text"} min={field.type === "number" ? 1 : undefined} max={field.type === "number" ? 10000 : undefined} step={field.type === "number" ? 1 : undefined} maxLength={150} placeholder={field.placeholder} value={draft.answers[field.id] ?? ""} onChange={event => answer(field.id, event.target.value)} />}
        </label>)}
        <label className={styles.full} htmlFor="booking-requirements">Your requirements <span className={styles.hint}>{service.prompt}</span><textarea id="booking-requirements" name="requirements" rows={4} minLength={5} maxLength={4000} required value={draft.requirements} onChange={event => setDrafts(previous => ({ ...previous, [serviceId]: { ...draft, requirements: event.target.value } }))} placeholder="Tell us what you need…" /></label>
      </div>
      <div className={styles.fields}>
        <label htmlFor="booking-location">Location<input id="booking-location" name="location" autoComplete="address-level2" maxLength={150} required placeholder="City or area" /></label>
        <label htmlFor="booking-timeline">Preferred timeline<span className={styles.selectWrap}><select id="booking-timeline" name="timeline" defaultValue=""><option value="">Select a timeframe</option>{["As soon as possible", "Within a week", "Within a month", "Planning ahead", "Not sure yet"].map(value => <option key={value}>{value}</option>)}</select><ChevronDown size={17} aria-hidden /></span></label>
      </div>
    </fieldset>
    <fieldset className={styles.contactFieldset} disabled={status === "sending"}>
      <legend>How can we reach you?</legend>
      <div className={styles.fields}>
        <label htmlFor="booking-name">Full name<input id="booking-name" name="name" autoComplete="name" minLength={2} maxLength={120} required /></label>
        <label htmlFor="booking-email">Email address<input id="booking-email" name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label htmlFor="booking-phone">Phone number<input id="booking-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} required /></label>
        <label htmlFor="booking-company">Company / organisation (optional)<input id="booking-company" name="company" autoComplete="organization" maxLength={200} /></label>
      </div>
    </fieldset>
    <p className={styles.privacy}>Your details go to the Service Centre team. We’ll email you a copy of your request. <a href="/privacy-policy">Privacy policy</a></p>
    {error && <p role="alert" className={styles.error}>{error} Your details are still here.</p>}
    <button className={styles.submit} type="submit" disabled={status === "sending"}>{status === "sending" && <Loader2 className="animate-spin" size={20} aria-hidden />}{status === "sending" ? "Sending your enquiry…" : "Send My Enquiry"}</button>
    <p className={styles.note}>Our team will review your request and confirm the next step.</p>
  </form>;
}
