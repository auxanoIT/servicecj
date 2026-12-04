import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { serviceGroups } from "./business";
import { getServiceOverview, serviceOverviews } from "./service-overviews";
import { buildQuoteMessage, emptyGuideDetails, guideQuestions } from "./quote-guide";

test("all seven service overviews include every existing subservice", () => {
  assert.equal(serviceOverviews.length, 7);
  assert.equal(new Set(serviceOverviews.map(item => item.slug)).size, 7);
  for (const group of serviceGroups) {
    const content = getServiceOverview(group.slug);
    assert.ok(content);
    assert.equal(content.title, group.title);
    assert.deepEqual(content.categories.map(item => item.slug), group.items.map(item => item.slug));
    assert.deepEqual(content.categories.map(item => item.title), group.items.map(item => item.title));
    assert.ok(content.categories.every(item => item.text));
    assert.ok(content.categories.every(item => item.image), `${group.title} subservices need image cards`);
    assert.equal(content.comparison.items.length, 2);
    assert.equal(content.process.items.length, 3);
    assert.ok(content.faq.items.length >= 5);
    assert.ok(content.headline.every(line => !line.includes("Lagos")));
    for (const image of [content.hero.image, content.guidance.image, ...content.comparison.items.map(item => item.image), ...content.process.items.map(item => item.image), ...content.categories.flatMap(item => item.image ? [item.image] : [])]) {
      assert.ok(existsSync(join(process.cwd(), "public", image)), `Missing ${image}`);
    }
  }
  assert.equal(getServiceOverview("does-not-exist"), undefined);
});

test("each overview quote preserves its service label and every custom answer", () => {
  for (const content of serviceOverviews) {
    const questions = content.quote.questions ?? guideQuestions[content.quote.kind];
    const answers = Object.fromEntries(questions.map(question => [question.id, question.options[0]]));
    const message = buildQuoteMessage(content.quote.kind, answers, { ...emptyGuideDetails, location: "Ikeja" }, { questions, requestLabel: content.title });
    assert.ok(message.includes(`Request: ${content.title}`));
    for (const question of questions) assert.ok(message.includes(`${question.label} ${answers[question.id]}`));
    assert.ok(message.includes("Location: Ikeja"));
    if (content.quote.kind !== "purchase") assert.ok(!message.includes("Quantity:"));
  }
});

test("sales refinements and CCTV qualification remain in the shared content", () => {
  const sales = getServiceOverview("equipment-supply")!;
  assert.deepEqual(sales.headline, ["For your everyday work.", "For your next big idea."]);
  assert.equal(sales.comparison.title, "New or pre-owned?");
  assert.equal(sales.quote.id, "find-your-computer");
  const cctv = getServiceOverview("cctv-security")!;
  assert.equal(cctv.provisional, true);
  assert.ok(cctv.faq.items.some(item => item.answer.includes("subject to confirmation")));
});

test("RAM and software services use their specific illustrations, never a network rack", () => {
  const repairs = getServiceOverview("repairs-maintenance")!;
  const upgrades = repairs.categories.find(item => item.slug === "computer-upgrades")!;
  const software = repairs.categories.find(item => item.slug === "system-optimisation")!;
  assert.equal(upgrades.image, "/images/subservices/ram-ssd-v1.webp");
  assert.match(upgrades.alt!, /RAM modules/);
  assert.equal(software.image, "/images/subservices/system-optimisation-v1.webp");
  assert.notEqual(software.image, repairs.categories[0].image);
  const businessStorage = getServiceOverview("network-infrastructure")!.categories.find(item => item.slug === "data-storage")!;
  assert.notEqual(businessStorage.image, upgrades.image);
  assert.match(businessStorage.alt!, /NAS/);
});
