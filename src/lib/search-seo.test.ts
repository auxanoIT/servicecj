import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { evaluate, parse } from "groq-js";
import { resolveSitemap } from "next/dist/build/webpack/loaders/metadata/resolve-route-data";
import { buildSearchSitemap } from "./search-sitemap";
import { staticSearchPages } from "./seo-page-inventory";
import { canonicalUrl, isSiteIndexable, optimiseSanityImageUrl } from "./site-config";
import { sitemapArticlesQuery } from "./sanity/blog";
import { serviceGroups } from "../data/business";
import { industryLandings } from "../data/industry-landings";
import { serviceSeoTitles, industrySeoTitles } from "../data/seo-titles";

test("the search inventory covers every current service, subservice and industry once", () => {
  const paths = new Set(staticSearchPages.map(page => page.path));
  assert.equal(paths.size, staticSearchPages.length);
  for (const group of serviceGroups) {
    assert.ok(paths.has(`/services/${group.slug}`));
    for (const child of group.items) assert.ok(paths.has(`/services/${group.slug}/${child.slug}`));
  }
  for (const industry of industryLandings) assert.ok(paths.has(`/industries/${industry.slug}`));
  for (const page of staticSearchPages) {
    assert.ok(!/^\/(admin|studio|api|checkout|cart|payment|track)(\/|$)/.test(page.path));
    for (const image of page.images) assert.ok(existsSync(join(process.cwd(), "public", image)), `${page.path}: ${image}`);
  }
});

test("sitemap serialisation has the image namespace and XML-safe CDN image locations", () => {
  const articles = [{ slug: "computer-guide", topicSlug: "buying-computers", updatedAt: "2026-12-04T10:00:00Z", industries: ["businesses"], images: ["https://cdn.sanity.io/images/test/production/photo.jpg", "https://untrusted.example/a.jpg"] }];
  const entries = buildSearchSitemap(articles, [{ title: "Buying computers", slug: "buying-computers", description: "Advice", services: ["equipment-supply"], articleCount: 1 }]);
  const xml = resolveSitemap(entries);
  assert.ok(xml.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'));
  assert.ok(xml.includes("<image:loc>https://servicecentre.com.ng/images/"));
  assert.ok(xml.includes("&amp;fit=max&amp;fm=webp&amp;q=65"));
  assert.ok(!xml.includes("untrusted.example"));
  assert.ok(!xml.includes("localhost"));
  assert.ok(entries.find(page => page.url.endsWith("/industries/businesses"))!.images!.some(url => url.includes("cdn.sanity.io")));
  assert.equal(entries.find(page => page.url.endsWith("/guides/computer-guide"))!.lastModified, "2026-12-04T10:00:00Z");
  assert.ok(entries.find(page => page.url.endsWith("/resources/insights/buying-computers"))!.images!.length > 0);
});

test("hidden, empty and unsafe cluster routes stay out of the sitemap", () => {
  const entries = buildSearchSitemap([{ slug: "../private", images: [] }], [
    { title: "Empty", slug: "empty", description: "", services: [], articleCount: 0 },
    { title: "Hidden", slug: "it-equipment-maintenance", description: "", services: [], articleCount: 2 },
  ]);
  assert.equal(entries.length, staticSearchPages.length);
});

test("indexing respects the launch gate and never enables development or preview indexing", () => {
  assert.equal(isSiteIndexable({ SITE_INDEXABLE: "true", NODE_ENV: "production", VERCEL_ENV: "production" }), true);
  assert.equal(isSiteIndexable({ SITE_INDEXABLE: "true", NODE_ENV: "production", VERCEL_ENV: "preview" }), false);
  assert.equal(isSiteIndexable({ SITE_INDEXABLE: "true", NODE_ENV: "development" }), false);
  assert.equal(isSiteIndexable({ NODE_ENV: "production" }), false);
  assert.equal(canonicalUrl("/services"), "https://servicecentre.com.ng/services");
  const image = new URL(optimiseSanityImageUrl("https://cdn.sanity.io/images/p/production/x.png")!);
  assert.equal(image.searchParams.get("fm"), "webp");
  assert.equal(image.searchParams.get("w"), "1600");
});

test("service and industry search titles are unique, descriptive and short enough to scan", () => {
  const titles = [...Object.values(serviceSeoTitles), ...Object.values(industrySeoTitles)];
  assert.equal(new Set(titles).size, titles.length);
  for (const title of titles) { assert.ok(title.length <= 70, title); assert.ok(title.endsWith("Service Centre NG")); }
});

test("the live sitemap query includes article cover and body images but excludes drafts and future articles", async () => {
  const now = new Date("2026-12-04T12:00:00Z");
  const article = { _id: "published", _type: "guideArticle", title: "Guide", slug: { current: "guide" }, excerpt: "Advice", publishedAt: "2026-12-01T12:00:00Z", coverImage: { asset: { _ref: "image-cover" } }, body: [{ _type: "block", children: [{ text: "Content" }] }, { _type: "image", asset: { _ref: "image-body" } }] };
  const dataset = [article, { ...article, _id: "drafts.hidden" }, { ...article, _id: "future", publishedAt: "2027-01-01T12:00:00Z" }, { _id: "image-cover", url: "https://cdn.sanity.io/images/p/production/cover.webp" }, { _id: "image-body", url: "https://cdn.sanity.io/images/p/production/body.webp" }];
  const result = await (await evaluate(parse(sitemapArticlesQuery), { dataset, timestamp: now })).get();
  assert.equal(result.length, 1);
  assert.deepEqual(result[0].images, ["https://cdn.sanity.io/images/p/production/cover.webp", "https://cdn.sanity.io/images/p/production/body.webp"]);
});
