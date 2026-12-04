import assert from "node:assert/strict";
import { test } from "node:test";
import { industryArticlesQuery, selectIndustryArticles, type IndustryArticleDocument } from "./industry-articles";
import { evaluate, parse } from "groq-js";
import { buildQuoteMessage, emptyGuideDetails } from "../../data/quote-guide";
import { officeQuoteQuestions, officeScenarios } from "../../data/business-industry";

const now = new Date("2026-12-04T10:00:00Z");
const base: IndustryArticleDocument = { _id: "post-1", title: "Office guide", slug: "office-guide", excerpt: "Useful advice", publishedAt: "2026-12-01T10:00:00Z", industries: ["businesses"], bodyLength: 2 };

test("related articles exclude drafts, future content, empty articles and unrelated sectors", () => {
  const documents = [base, { ...base, _id: "drafts.post-2" }, { ...base, _id: "future", publishedAt: "2026-12-05T10:00:00Z" }, { ...base, _id: "empty", bodyLength: 0 }, { ...base, _id: "school", industries: ["education"] }, { ...base, _id: "undated", publishedAt: undefined }];
  assert.deepEqual(selectIndustryArticles(documents, "businesses", now).map(item => item.slug), ["office-guide"]);
});
test("newly published matching articles replace previews in newest-first order with a three-card limit", () => {
  const documents = [1, 2, 3, 4].map(day => ({ ...base, _id: `post-${day}`, slug: `office-guide-${day}`, publishedAt: `2026-12-0${day}T08:00:00Z` }));
  assert.deepEqual(selectIndustryArticles(documents, "businesses", now).map(item => item.slug), ["office-guide-4", "office-guide-3", "office-guide-2"]);
});
test("existing related-page links work, unsafe slugs are rejected, and absent images stay neutral", () => {
  const linked = { ...base, industries: [], relatedPages: [{ href: "/industries/businesses" }], image: "https://unapproved.example/image.jpg" };
  const result = selectIndustryArticles([linked, { ...base, _id: "bad", slug: "../bad" }], "businesses", now);
  assert.equal(result.length, 1);
  assert.equal(result[0].image, undefined);
});
test("office quote includes the industry and office-specific answers", () => {
  const message = buildQuoteMessage("business", { need: "A new office setup", team: "6–20" }, { ...emptyGuideDetails, location: "Ikeja", notes: "Moving in next month" }, { questions: officeQuoteQuestions, requestLabel: "Businesses & Corporate Offices" });
  assert.ok(message.includes("Request: Businesses & Corporate Offices"));
  assert.ok(message.includes("A new office setup"));
  assert.ok(message.includes("6–20"));
  assert.ok(message.includes("Moving in next month"));
});

test("each office scenario selects a distinct valid need that reaches the quote", () => {
  const needs = officeQuoteQuestions.find(question => question.id === "need")!;
  assert.equal(new Set(officeScenarios.map(scenario => scenario.need)).size, 3);
  for (const scenario of officeScenarios) {
    assert.ok(needs.options.includes(scenario.need), scenario.title);
    const message = buildQuoteMessage("business", { need: scenario.need, team: "6–20" }, { ...emptyGuideDetails, location: "Abuja" }, { questions: officeQuoteQuestions, requestLabel: "Businesses & Corporate Offices" });
    assert.ok(message.includes(scenario.need), scenario.title);
    assert.ok(message.includes("6–20"));
  }
});

test("the actual Sanity query selects published matching articles", async () => {
  const document = { _id: "published-business", _type: "guideArticle", title: "Business guide", slug: { current: "business-guide" }, excerpt: "Office advice", publishedAt: "2026-12-01T08:00:00Z", industries: ["businesses"], body: [{ _type: "block", children: [{ _type: "span", text: "Guide content" }] }] };
  const dataset = [document,
    { ...document, _id: "drafts.hidden" },
    { ...document, _id: "future", publishedAt: "2026-12-05T08:00:00Z" },
    { ...document, _id: "unrelated", industries: ["education"] },
    { ...document, _id: "legacy-linked", industries: [], relatedPages: [{ href: "/industries/businesses" }] },
  ];
  const result = await evaluate(parse(industryArticlesQuery), { dataset, params: { industry: "businesses", path: "/industries/businesses", limit: 3 }, timestamp: now });
  const documents = await result.get();
  assert.deepEqual(documents.map((item: { _id: string }) => item._id).sort(), ["legacy-linked", "published-business"]);
  assert.equal(selectIndustryArticles(documents, "businesses", now).length, 2);
});
