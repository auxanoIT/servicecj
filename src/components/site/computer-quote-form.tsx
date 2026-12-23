"use client";

import { useState, type FormEvent } from "react";
import Script from "next/script";
import styles from "./computer-sales-landing.module.css";

const configuredId = process.env.NEXT_PUBLIC_SERVICE_CENTRE_GA4_ID ??
  (process.env.NODE_ENV === "production" ? "G-85LW86W5JK" : "");
const measurementId = /^G-[A-Z0-9]+$/.test(configuredId) ? configuredId : "";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function ComputerQuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        name: data.get("name"), email: data.get("email"), phone: data.get("phone"), subject: "Laptop & desktop computer quote",
        message: `Device: ${data.get("device")}\nBudget: ${data.get("budget") || "Not specified"}\nRequirements: ${data.get("requirements")}`,
      }) });
      if (!response.ok) { const result = await response.json().catch(() => null); throw new Error(result?.error?.message || "We couldn’t send your request. Please try again or call our team."); }
      setStatus("success");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to send your request."); setStatus("error"); return; }
    if (measurementId) {
      window.gtag?.("event", "generate_lead", { send_to: measurementId, form_name: "computer_quote" });
    }
  }
  if (status === "success") return <div className={styles.success} role="status"><h3>Your quote request is in.</h3><p>Our team will review your requirements and contact you using the details you provided.</p></div>;
  return <form onSubmit={submit} className={styles.form}>
    {measurementId && <>
      <Script id="computer-quote-analytics">{`
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
        window.gtag("js", new Date());
        window.gtag("config", "${measurementId}");
      `}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} />
    </>}
    <fieldset><legend>Laptop or desktop?</legend><div className={styles.choices}>{["Laptop", "Desktop", "Help me choose"].map(value => <label key={value}><input type="radio" name="device" value={value} required />{value}</label>)}</div></fieldset>
    <label>Budget <span>(optional)</span><input name="budget" placeholder="Your preferred budget in ₦" maxLength={100} /></label>
    <label>What will you use it for?<textarea name="requirements" placeholder="Your software, quantity, location and preferred timeline" minLength={10} maxLength={4000} required rows={3} /></label>
    <div className={styles.formRow}><label>Your name<input name="name" autoComplete="name" maxLength={120} required /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength={40} required /></label></div>
    <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
    {status === "error" && <p role="alert" className={styles.error}>{error}</p>}
    <button className={styles.button} disabled={status === "sending"} type="submit">{status === "sending" ? "Sending…" : "Request My Quote"}</button>
    <p className={styles.call}>Prefer to talk? <a href="tel:+2348064600743">0806 460 0743</a></p>
  </form>;
}
