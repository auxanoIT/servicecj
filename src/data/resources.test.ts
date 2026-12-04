import assert from "node:assert/strict";
import { test } from "node:test";
import { faqGroups, filterResourceArticles, resourceTopics, searchText } from "./resources";
import { serviceCentreFaqs } from "./service-centre-faqs";
import { prepareArticleReading } from "../lib/resource-reading";
import type { GuideBodyBlock } from "../lib/sanity/queries";

test("resource topics retain enabled routes and merge custom published collections", () => {
  const topics = resourceTopics([{ slug: "buying-computers", title: "Published buying guides", description: "From Sanity", services: ["equipment-supply"], articleCount: 4 }, { slug: "workplace", title: "Workplace", description: "Advice", services: [], articleCount: 1 }]);
  assert.equal(topics.length, 7);
  assert.equal(topics.find(topic => topic.slug === "buying-computers")?.articleCount, 4);
  assert.equal(topics.find(topic => topic.slug === "buying-computers")?.title, "Published buying guides");
  assert.ok(topics.some(topic => topic.slug === "workplace"));
});
test("removed maintenance collection stays hidden even when present in Sanity", () => {
  const topics = resourceTopics([{ slug: "it-equipment-maintenance", title: "Maintenance", description: "Existing collection", services: ["upgrades-maintenance"], articleCount: 4 }]);
  assert.ok(!topics.some(topic => topic.slug === "it-equipment-maintenance"));
});
test("search combines all words with the selected topic and handles punctuation", () => {
  const articles = [
    { title: "RAM or SSD?", excerpt: "Upgrade a slow laptop", slug: "ram-ssd", topicSlug: "computer-repairs-upgrades" },
    { title: "Laptop buying", excerpt: "RAM and storage specifications", slug: "laptop-buying", services: ["equipment-supply"] },
    { title: "Office Wi-Fi", excerpt: "Improve coverage", slug: "office-wifi", topicSlug: "networking-infrastructure" },
  ];
  const topics = resourceTopics([]);
  assert.deepEqual(filterResourceArticles(articles, "LAPTOP ram", "", topics).map(article => article.slug), ["ram-ssd", "laptop-buying"]);
  assert.deepEqual(filterResourceArticles(articles, "laptop", "buying-computers", topics).map(article => article.slug), ["laptop-buying"]);
  assert.deepEqual(filterResourceArticles(articles, "Wi-Fi", "networking-infrastructure", topics).map(article => article.slug), ["office-wifi"]);
  assert.equal(filterResourceArticles(articles, "nonexistent", "", topics).length, 0);
  assert.equal(searchText("  Wi-Fi & café! "), "wi fi cafe");
});
test("every existing FAQ appears once in the resource page's search groups", () => {
  const questions = faqGroups.flatMap(group => group.faqs.map(faq => faq.question));
  assert.equal(questions.length, serviceCentreFaqs.length);
  assert.equal(new Set(questions).size, questions.length);
  assert.deepEqual([...questions].sort(), serviceCentreFaqs.map(faq => faq.question).sort());
});
test("article contents create distinct anchors for repeated headings without changing source content", () => {
  const body: GuideBodyBlock[] = [
    { _type: "block", _key: "first", style: "h2", markDefs: [], children: [{ _type: "span", _key: "one", text: "Choose your computer", marks: [] }] },
    { _type: "block", _key: "second", style: "normal", markDefs: [], children: [{ _type: "span", _key: "two", text: "Practical advice", marks: [] }] },
    { _type: "block", _key: "third", style: "h2", markDefs: [], children: [{ _type: "span", _key: "three", text: "Choose your computer", marks: [] }] },
  ];
  const reading = prepareArticleReading(body);
  assert.equal(reading.sections.length, 2);
  assert.equal(new Set(reading.sections.map(section => section.id)).size, 2);
  assert.equal(reading.headingAnchors.first, reading.sections[0].id);
  assert.equal(reading.headingAnchors.third, reading.sections[1].id);
  assert.deepEqual(reading.body, body);
});
