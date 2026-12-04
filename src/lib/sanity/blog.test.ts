import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluate, parse } from "groq-js";
import { blogClustersQuery, clusterArticlesQuery, resourceArticlesQuery } from "./blog";
import { guideArticleQuery } from "./queries";
import { blogClusters } from "../../data/blog-clusters";
import { serviceGroups } from "../../data/business";

const now = new Date("2026-12-04T12:00:00Z");
const cluster = { _id: "cluster-computers", _type: "topicCluster", title: "Computer buying", slug: { current: "computer-buying" }, description: "Computer advice", services: ["equipment-supply"] };
const article = { _id: "article-1", _type: "guideArticle", title: "Choosing a computer", slug: { current: "choosing-a-computer" }, excerpt: "Practical buying advice", publishedAt: "2026-12-01T10:00:00Z", articleRole: "pillar", topicCluster: { _type: "reference", _ref: cluster._id }, quickAnswer: "Start with your applications.", services: ["equipment-supply"], body: [{ _type: "block", children: [{ _type: "span", text: "Reviewed content" }] }] };
async function query(source: string, dataset: unknown[], params: Record<string, unknown> = {}) {
  return (await evaluate(parse(source), { dataset, params, timestamp: now })).get();
}
test("seven editorial clusters map to actual Service Centre services and 28 distinct briefs", () => {
  assert.equal(blogClusters.length, 7);
  assert.equal(new Set(blogClusters.map(item => item.slug)).size, 7);
  const services = new Set(serviceGroups.map(item => item.slug));
  for (const item of blogClusters) { assert.ok(services.has(item.service)); assert.equal(item.topics.length, 4); }
  assert.equal(new Set(blogClusters.flatMap(item => [...item.topics])).size, 28);
});
test("cluster lists count only published, indexable, dated articles with bodies", async () => {
  const docs = [cluster, article, { ...article, _id: "drafts.hidden" }, { ...article, _id: "future", publishedAt: "2027-01-01T10:00:00Z" }, { ...article, _id: "empty", body: [] }, { ...article, _id: "noindex", indexStatus: "noindex" }];
  const result = await query(blogClustersQuery, docs);
  assert.equal(result[0].articleCount, 1);
  const articles = await query(clusterArticlesQuery, docs, { cluster: "computer-buying" });
  assert.deepEqual(articles.map((item: { slug: string }) => item.slug), ["choosing-a-computer"]);
});
test("direct article queries hide drafts and future content and resolve cluster/author fields", async () => {
  const docs = [cluster, { _id: "author-team", _type: "articleAuthor", name: "Service Centre NG Team" }, { ...article, authorProfile: { _type: "reference", _ref: "author-team" } }];
  const result = await query(guideArticleQuery, docs, { slug: article.slug.current });
  assert.equal(result.topicCluster.slug, "computer-buying");
  assert.equal(result.author, "Service Centre NG Team");
  assert.equal(result.quickAnswer, "Start with your applications.");
  for (const hidden of [{ ...article, _id: "drafts.only" }, { ...article, publishedAt: "2027-01-01T10:00:00Z" }, { ...article, body: [] }]) {
    assert.equal(await query(guideArticleQuery, [cluster, hidden], { slug: article.slug.current }), null);
  }
});

test("resource library returns more than twelve published articles with topic and service fields", async () => {
  const published = Array.from({ length: 18 }, (_, index) => ({ ...article, _id: `article-${index}`, slug: { current: `computer-guide-${index}` } }));
  const docs = [cluster, ...published, { ...article, _id: "drafts.hidden" }, { ...article, _id: "future", publishedAt: "2027-01-01T10:00:00Z" }, { ...article, _id: "empty", body: [] }, { ...article, _id: "hidden", indexStatus: "noindex" }];
  const result = await query(resourceArticlesQuery, docs);
  assert.equal(result.length, 18);
  assert.ok(result.every((item: { topicSlug: string; services: string[] }) => item.topicSlug === "computer-buying" && item.services.includes("equipment-supply")));
});
