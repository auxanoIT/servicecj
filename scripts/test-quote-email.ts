import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { sendAdminContactAlert } from "../src/lib/server/modules/notifications/resend.service";

async function main() {
  if (!process.argv.includes("--send")) throw new Error("Pass --send to store and email one clearly labelled test enquiry.");
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL || !process.env.CONTACT_ALERT_EMAIL) {
    throw new Error("Configure RESEND_API_KEY, RESEND_FROM_EMAIL and CONTACT_ALERT_EMAIL first.");
  }
  const db = new PrismaClient();
  try {
    const input = {
      name: "Service Centre website test",
      email: process.env.CONTACT_ALERT_EMAIL,
      subject: `TEST — quote notification ${new Date().toISOString()}`,
      message: "This is an authorised website setup test, not a customer quotation. It checks enquiry storage and the Resend notification to the Service Centre inbox. No action or quotation is required.",
    };
    const saved = await db.contactSubmission.create({ data: input });
    const result = await sendAdminContactAlert({ reference: saved.id, ...input });
    if ("skipped" in result || result.error) {
      console.log(JSON.stringify({ stored: true, reference: saved.id, emailAccepted: false, reason: "skipped" in result ? "not_configured" : result.error?.name }));
      process.exitCode = 1;
      return;
    }
    const exists = await db.contactSubmission.count({ where: { id: saved.id } });
    console.log(JSON.stringify({ stored: exists === 1, reference: saved.id, emailAccepted: true, messageId: result.data?.id, recipient: input.email }));
  } finally {
    await db.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(JSON.stringify({ failed: true, errorType: error instanceof Error ? error.name : "UnknownError" }));
  process.exitCode = 1;
});
