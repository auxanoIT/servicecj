"use client";

import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackLead } from "@/lib/analytics";

type ContactFormProps = {
  defaultSubject?: string;
  defaultMessage?: string;
  guided?: boolean;
  embedded?: boolean;
  onSuccess?: () => void;
};

export function ContactForm({ defaultSubject = "", defaultMessage = "", guided = false, embedded = false, onSuccess }: ContactFormProps) {
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [message, setMessage] = useState(defaultMessage);
  const [subject, setSubject] = useState(defaultSubject);
  useEffect(() => { setMessage(defaultMessage); }, [defaultMessage]);
  useEffect(() => { setSubject(defaultSubject); }, [defaultSubject]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "submitting") return;
    setState("submitting");
    setError("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries()))
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setState("error");
        setError(data?.error?.message ?? "Unable to send message");
        return;
      }

      form.reset();
      trackLead("contact_quote");
      setMessage("");
      setSubject("");
      setState("success");
      onSuccess?.();
    } catch {
      setState("error");
      setError("We couldn’t send your request. Please check your connection and try again. Your details are still here.");
    }
  }

  if (state === "success") return <div role="status" className="rounded-xl border border-[#bedbcf] bg-[#f1faf6] p-6 text-[#134b36]"><CheckCircle2 className="mb-3 h-7 w-7" aria-hidden /><h4 className="text-xl font-semibold">Your quote request is in.</h4><p className="mt-2 text-sm leading-6">Thank you. Our team will review your requirements and contact you using the details you provided.</p></div>;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border bg-card p-5 shadow-sm md:p-8"
    >
      {!embedded && <div className="border-b pb-6">
        <p className="text-sm font-semibold text-[#006cdb]">Quote request</p>
        <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
          {guided ? "Your details & request" : "Tell us what you need"}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          {guided ? "Check your answers below and tell us how to reach you." : "Tell us about your purchase, repair or IT requirements. We’ll review the details and get in touch."}
        </p>
      </div>}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            className="h-12 bg-background"
            maxLength={120}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="h-12 bg-background"
            maxLength={254}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+234"
            className="h-12 bg-background"
            maxLength={40}
            required={guided}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="subject">Subject</Label>
          <Input
            id="subject"
            name="subject"
            value={subject}
            onChange={event => setSubject(event.target.value)}
            maxLength={200}
            placeholder="What is this request about?"
            className="h-12 bg-background"
          />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="company">Company / organisation (optional)</Label>
          <Input id="company" name="company" autoComplete="organization" maxLength={200} placeholder="Your company or organisation" className="h-12 bg-background" />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="message">{guided ? "Your request — review or edit" : "Message"}</Label>
          <Textarea
            id="message"
            name="message"
            value={message}
            onChange={event => setMessage(event.target.value)}
            maxLength={10000}
            placeholder="Tell us what you need, your location and any relevant device or project details."
            className="min-h-40 resize-y bg-background"
            required
          />
        </div>
      </div>

      {state === "error" ? (
        <p
          role="alert"
          className="mt-5 border border-[#fecdd3] bg-[#fff1f2] px-4 py-3 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-5 text-muted-foreground">
          Your contact details and request go to the Service Centre NG team so we can respond to your enquiry.
        </p>
        <Button
          type="submit"
          size="lg"
          className="min-w-40 bg-[#006cdb] hover:bg-[#005fc4] sm:self-end"
          disabled={state === "submitting"}
        >
          {state === "submitting" ? (
            <Loader2 className="animate-spin" aria-hidden />
          ) : null}
          {state === "submitting" ? "Sending…" : "Send Quote Request"}
          {state !== "submitting" ? <ArrowRight aria-hidden /> : null}
        </Button>
      </div>
    </form>
  );
}
