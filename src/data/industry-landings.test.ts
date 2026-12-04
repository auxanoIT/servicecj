import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { industryLandings, getIndustryLanding } from "./industry-landings";
import { industries } from "./industries";
import { serviceGroups } from "./business";
import { buildQuoteMessage, emptyGuideDetails } from "./quote-guide";
import { selectIndustryArticles } from "../lib/sanity/industry-articles";

test("all seven existing industry routes have a complete landing page", () => {
  assert.deepEqual(industryLandings.map(item => item.slug), industries.map(item => item.slug));
  assert.equal(getIndustryLanding("missing-industry"), undefined);
  assert.equal(new Set(industryLandings.map(item => item.hero.title)).size, 7);
  assert.equal(new Set(industryLandings.map(item => item.hero.image)).size, 7);
  for (const page of industryLandings) {
    assert.ok(page.description.length > 70, page.slug);
    assert.equal(page.challenges.items.length, 3);
    assert.equal(page.solutions.items.length, 4);
    assert.equal(page.scenarios.items.length, 3);
    assert.equal(page.steps.items.length, 3);
    assert.equal(page.insights.previews.length, 3);
    assert.ok(page.faqs.length >= 8, page.slug);
    assert.equal(new Set(page.faqs.map(item => item.question)).size, page.faqs.length);
    for (const faq of page.faqs) assert.ok(faq.answer.length > 80, `${page.slug}: ${faq.question}`);
  }
});

test("each industry uses existing image assets and registered service links", () => {
  const services = new Set(serviceGroups.map(item => `/services/${item.slug}`));
  for (const page of industryLandings) {
    const images = [page.hero.image, page.hero.mobileImage, page.solutions.image, ...page.scenarios.items.map(item => item.image), ...page.insights.previews.map(item => item.image)].filter(Boolean) as string[];
    for (const image of images) assert.ok(existsSync(join(process.cwd(), "public", image)), `${page.slug}: ${image}`);
    for (const item of page.solutions.items) assert.ok(services.has(item.href), `${page.slug}: ${item.href}`);
    assert.ok(page.hero.alt.length > 20);
  }
});

test("scenario selections and audience answers reach the correct industry's quote", () => {
  for (const page of industryLandings) {
    const [need, audience] = page.enquiry.questions;
    assert.equal(need.id, "need");
    assert.equal(new Set(page.scenarios.items.map(item => item.need)).size, 3);
    for (const scenario of page.scenarios.items) {
      assert.ok(need.options.includes(scenario.need), `${page.slug}: ${scenario.title}`);
      const message = buildQuoteMessage("business", { need: scenario.need, [audience.id]: audience.options[1] }, { ...emptyGuideDetails, location: "Abuja", notes: "Please discuss the requirements" }, { questions: page.enquiry.questions, requestLabel: page.title });
      assert.ok(message.includes(`Request: ${page.title}`));
      assert.ok(message.includes(scenario.need));
      assert.ok(message.includes(audience.options[1]));
      assert.ok(message.includes("Abuja"));
      assert.ok(message.includes("Please discuss the requirements"));
    }
  }
});

test("Sanity related articles stay within the selected industry", () => {
  const docs = industryLandings.map(page => ({ _id: page.slug, title: `${page.title} guide`, slug: `${page.slug}-guide`, excerpt: "Published planning advice", industries: [page.slug], publishedAt: "2026-12-01T08:00:00Z", bodyLength: 2 }));
  for (const page of industryLandings) {
    assert.deepEqual(selectIndustryArticles(docs, page.slug, new Date("2026-12-04T08:00:00Z")).map(item => item.slug), [`${page.slug}-guide`]);
  }
});
