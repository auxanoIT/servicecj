import assert from "node:assert/strict";
import { test } from "node:test";
import { buildQuoteMessage, emptyGuideDetails, guideQuestions } from "./quote-guide";
import { parseContactSubmission } from "../lib/contact-validation";

test("each enquiry branch includes its answers and details in the quote", () => {
  for (const kind of ["purchase", "repair", "business"] as const) {
    const answers = Object.fromEntries(guideQuestions[kind].map(question => [question.id, question.options[0]]));
    const message = buildQuoteMessage(kind, answers, { ...emptyGuideDetails, quantity: "12", location: "Ikeja, Lagos", model: "HP ProBook", notes: "Please call after 2pm" });
    for (const question of guideQuestions[kind]) assert.ok(message.includes(`${question.label} ${answers[question.id]}`));
    assert.ok(message.includes("Location: Ikeja, Lagos"));
    assert.ok(message.includes("Please call after 2pm"));
    assert.equal(message.includes("Quantity: 12"), kind === "purchase");
  }
});
test("changing branches excludes answers from the previous branch", () => {
  const message = buildQuoteMessage("business", { condition: "Pre-owned", budget: "Under ₦300,000", service: "Networking & IT Infrastructure" }, emptyGuideDetails);
  assert.ok(message.includes("Networking & IT Infrastructure"));
  assert.ok(!message.includes("Pre-owned"));
  assert.ok(!message.includes("₦300,000"));
  assert.equal(buildQuoteMessage(null, {}, emptyGuideDetails), "");
});
test("submission retains contact details, company and the complete answer summary", () => {
  const message = buildQuoteMessage("repair", { device: "Laptop", issue: "Won’t turn on" }, { ...emptyGuideDetails, location: "Yaba" });
  const parsed = parseContactSubmission({ name: " Test Customer ", email: "customer@example.com", phone: "08000000000", company: "Example Company", subject: "Repair quote", message });
  assert.equal(parsed.name, "Test Customer");
  assert.equal(parsed.phone, "08000000000");
  assert.ok(parsed.message.startsWith("Company / organisation: Example Company"));
  assert.ok(parsed.message.includes(message));
});
test("invalid or excessively long submissions are rejected before storage or email", () => {
  const base = { name: "Customer", email: "customer@example.com", message: "Repair request" };
  assert.throws(() => parseContactSubmission({ ...base, email: "bad-address" }));
  assert.throws(() => parseContactSubmission({ ...base, name: "  " }));
  assert.throws(() => parseContactSubmission({ ...base, message: "x".repeat(10001) }));
});
