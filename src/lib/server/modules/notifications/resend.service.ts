import { Resend } from "resend";

import LeadMagnetEmail from "@/emails/lead-magnet";
import OrderConfirmationEmail from "@/emails/order-confirmation";
import OrderStatusUpdateEmail from "@/emails/order-status-update";
import { formatNaira } from "@/lib/utils";

let resend: Resend | null = null;

function getResend() {
  if (!process.env.RESEND_API_KEY) return null;
  if (!resend) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }
  return resend;
}

export async function sendOrderConfirmation(params: {
  to: string;
  name: string;
  reference: string;
  total: number;
  trackingUrl?: string;
}) {
  const client = getResend();
  if (!client) return { skipped: true };

  return client.emails.send(
    {
      from: process.env.RESEND_FROM_EMAIL ?? "Service Centre NG <onboarding@resend.dev>",
      to: params.to,
      subject: `Rental request received: ${params.reference}`,
      react: OrderConfirmationEmail(params)
    },
    {
      headers: {
        "Idempotency-Key": `order-confirmation-${params.reference}`
      }
    }
  );
}

export async function sendOrderStatusUpdate(params: {
  to: string;
  name: string;
  reference: string;
  title: string;
  message: string;
  trackingUrl: string;
  idempotencyKey: string;
}) {
  const client = getResend();
  if (!client) return { skipped: true };

  return client.emails.send(
    {
      from: process.env.RESEND_FROM_EMAIL ?? "Service Centre NG <onboarding@resend.dev>",
      to: params.to,
      subject: `${params.title}: ${params.reference}`,
      react: OrderStatusUpdateEmail(params)
    },
    {
      headers: {
        "Idempotency-Key": params.idempotencyKey
      }
    }
  );
}

export async function sendAdminOrderAlert(params: {
  reference: string;
  customerName: string;
  total: number;
  email: string;
  details: string;
}) {
  const client = getResend();
  const adminEmail = process.env.ADMIN_ALERT_EMAIL ?? process.env.CONTACT_ALERT_EMAIL ?? "info@servicecentre.com.ng";
  if (!client || !adminEmail) return { skipped: true };

  return client.emails.send(
    {
      from: process.env.RESEND_FROM_EMAIL ?? "Service Centre NG <onboarding@resend.dev>",
      to: adminEmail,
      replyTo: params.email,
      subject: `New rental order ${params.reference}`,
      text: `${params.customerName} submitted rental order ${params.reference}.\nTotal: ${formatNaira(params.total)}\n\n${params.details}`
    },
    {
      headers: {
        "Idempotency-Key": `admin-order-alert-${params.reference}`
      }
    }
  );
}

export async function sendAdminContactAlert(params: {
  reference: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  const client = getResend();
  const recipient = process.env.CONTACT_ALERT_EMAIL ?? "info@servicecentre.com.ng";
  if (!client) return { skipped: true };
  return client.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? "Service Centre NG <onboarding@resend.dev>",
    to: recipient,
    replyTo: params.email,
    subject: `New quote request: ${params.subject || params.reference}`,
    text: ["Service Centre NG — customer enquiry", `Reference: ${params.reference}`, `Name: ${params.name}`, `Email: ${params.email}`, `Phone: ${params.phone || "Not provided"}`, `Subject: ${params.subject || "General enquiry"}`, "", params.message].join("\n"),
  }, { headers: { "Idempotency-Key": `contact-alert-${params.reference}` } });
}

export async function sendContactAcknowledgement(params: {
  reference: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  const client = getResend();
  if (!client) return { skipped: true };

  const text = [
    `Hi ${params.name},`,
    "",
    "Thanks for contacting Service Centre. We’ve received your enquiry, and our team will review it and get back to you.",
    `Your reference: ${params.reference}`,
    "",
    "Your submitted details",
    `Name: ${params.name}`,
    `Email: ${params.email}`,
    `Phone: ${params.phone || "Not provided"}`,
    `Subject: ${params.subject || "General enquiry"}`,
    "",
    params.message,
    "",
    "Need to add anything? Reply to this email or call 0806 460 0743 / 0803 626 9542.",
    "",
    "Service Centre NG Limited",
    "info@servicecentre.com.ng",
    "Plot 131, Block B, 2nd Floor, Suite 17, Alausa Shopping Mall, Obafemi Awolowo Way, Ikeja, Lagos, Nigeria.",
  ].join("\n");

  return client.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? "Service Centre NG <info@servicecentre.com.ng>",
    to: params.email,
    replyTo: "info@servicecentre.com.ng",
    subject: "We’ve received your enquiry | Service Centre",
    text,
  }, { headers: { "Idempotency-Key": `contact-acknowledgement-${params.reference}` } });
}

export async function sendLeadMagnetEmail(params: {
  to: string;
  name?: string;
  leadCaptureId: string;
  title: string;
  subject: string;
  preview: string;
  pdfUrl: string;
}) {
  const client = getResend();
  if (!client) return { skipped: true };

  return client.emails.send(
    {
      from: process.env.RESEND_FROM_EMAIL ?? "Service Centre NG <onboarding@resend.dev>",
      to: params.to,
      subject: params.subject,
      react: LeadMagnetEmail({
        name: params.name,
        title: params.title,
        preview: params.preview,
        pdfUrl: params.pdfUrl
      })
    },
    {
      headers: {
        "Idempotency-Key": `lead-magnet-${params.leadCaptureId}`
      }
    }
  );
}
