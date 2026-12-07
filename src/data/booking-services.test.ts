import assert from "node:assert/strict";
import { test } from "node:test";
import { bookingServices, buildBookingMessage, serviceForRequest } from "./booking-services";
import { parseContactSubmission } from "../lib/contact-validation";

test("all seven service requests retain selected answers, requirements and contact details through backend validation", () => {
  assert.equal(bookingServices.length, 7);
  for (const service of bookingServices) {
    const answers = Object.fromEntries(service.fields.map(field => [field.id, field.options?.[0] ?? (field.type === "number" ? "12" : "Specific equipment details")]));
    const message = buildBookingMessage(service.id, answers, "Please discuss our installation before quoting.", "Abuja", "Within a month", "Corporate project");
    const parsed = parseContactSubmission({ name: "Test Customer", email: "customer@example.com", phone: "08000000000", company: "Example Ltd", subject: `Quote request: ${service.label}`, message });
    for (const field of service.fields) assert.ok(parsed.message.includes(`${field.label}: ${answers[field.id]}`));
    for (const expected of [service.label, "Location: Abuja", "Within a month", "Corporate project", "Please discuss our installation before quoting.", "Example Ltd"]) assert.ok(parsed.message.includes(expected));
    assert.equal(parsed.email, "customer@example.com");
    assert.equal(parsed.phone, "08000000000");
  }
});

test("switching services does not send fields from the previous service", () => {
  const message = buildBookingMessage("printer-copier-support", { budget: "₦500,000", quantity: "100", device: "LaserJet", help: "Repair / diagnosis" }, "Paper keeps jamming", "Ikeja", "Not sure yet");
  assert.ok(message.includes("LaserJet"));
  assert.ok(!message.includes("₦500,000"));
  assert.ok(!message.includes("Quantity:"));
  assert.throws(() => buildBookingMessage("unknown", {}, "Test request", "Ikeja", ""));
});

test("existing service links preselect the correct form", () => {
  assert.equal(serviceForRequest("printer-copier-support"), "printer-copier-support");
  assert.equal(serviceForRequest("server-network-maintenance"), "upgrades-maintenance");
  assert.equal(serviceForRequest("CCTV camera installation"), "cctv-security");
  assert.equal(serviceForRequest("computer-upgrades"), "repairs-maintenance");
  assert.equal(serviceForRequest("technical-support"), "technical-support");
  assert.equal(serviceForRequest("data-recovery-backup"), "technical-support");
});

test("data recovery and backup enquiries retain the selected IT support requirement", () => {
  const support = bookingServices.find(service => service.id === "technical-support")!;
  assert.ok(support.fields.find(field => field.id === "help")?.options?.includes("Data Recovery & Backup"));
  const message = buildBookingMessage("technical-support", { help: "Data Recovery & Backup" }, "External drive files are inaccessible", "Ikeja", "Within a week");
  assert.ok(message.includes("Support requirement: Data Recovery & Backup"));
  assert.ok(message.includes("External drive files are inaccessible"));
});
