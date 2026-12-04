import fs from "node:fs/promises";
import { staticSearchPages } from "../src/lib/seo-page-inventory";
import { blogClusters } from "../src/data/blog-clusters";
import { isResourceTopicVisible } from "../src/data/resource-topic-visibility";

const base = process.argv.find(arg => arg.startsWith("--base="))?.slice(7) ?? "http://localhost:3100";
const decode = (value: string) => value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
function attributes(tag: string) { return Object.fromEntries([...tag.matchAll(/([\w:-]+)=["']([^"']*)["']/g)].map(match => [match[1], decode(match[2])])); }
async function main() {
const sitemapResponse = await fetch(`${base}/sitemap.xml`, { signal: AbortSignal.timeout(60000) });
if (!sitemapResponse.ok) throw new Error(`Sitemap returned ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
const mapped = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(decode(match[1])).pathname));
const paths = [...new Set([...staticSearchPages.map(page => page.path), ...mapped, ...blogClusters.filter(topic => isResourceTopicVisible(topic.slug)).map(topic => `/resources/insights/${topic.slug}`)])];
const results: { path: string; status: number; title?: string; description?: string; canonical?: string; robots?: string; h1s?: number; schemas?: number; missingImages?: string[]; brokenLinks?: string[]; issues: string[] }[] = [];
const queue = [...paths];
let completed = 0;
await Promise.all(Array.from({ length: 3 }, async () => {
  while (queue.length) {
    const path = queue.shift()!;
    const issues: string[] = [];
    try {
      const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(60000), redirect: "manual" });
      const html = await response.text();
      const links = [...html.matchAll(/<link\b[^>]*>/g)].map(match => attributes(match[0]));
      const metas = [...html.matchAll(/<meta\b[^>]*>/g)].map(match => attributes(match[0]));
      const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
      const description = metas.find(tag => tag.name === "description")?.content;
      const canonical = links.find(tag => tag.rel === "canonical")?.href;
      const robots = metas.find(tag => tag.name === "robots")?.content;
      const content = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, "");
      const h1s = (content.match(/<h1\b/g) ?? []).length;
      const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
      for (const schema of schemas) { try { JSON.parse(schema[1]); } catch { issues.push("Invalid structured-data JSON"); } }
      if (response.status !== 200) issues.push(`HTTP ${response.status}`);
      if (!title) issues.push("Missing title");
      if (!description) issues.push("Missing description");
      if (!canonical || new URL(canonical).toString() !== new URL(path, "https://servicecentre.com.ng").toString()) issues.push("Canonical mismatch");
      if (h1s !== 1) issues.push(`${h1s} H1 headings`);
      const brokenLinks = [...new Set([...content.matchAll(/<a\b[^>]*>/g)].map(match => attributes(match[0]).href).filter((href): href is string => !!href && href.startsWith("/")).map(href => new URL(href, base).pathname).filter(href => !paths.includes(href) && !/^\/(admin|studio)(\/|$)/.test(href)))];
      if (brokenLinks.length) issues.push("Internal links outside current routes");
      const missingImages: string[] = [];
      for (const match of content.matchAll(/<img\b[^>]*>/g)) {
        const tag = attributes(match[0]);
        if (!tag.src) continue;
        const url = new URL(tag.src, base);
        const file = url.pathname === "/_next/image" ? url.searchParams.get("url") : url.pathname;
        if (file?.startsWith("/images/") || file?.startsWith("/brand/")) {
          if (!(await fs.stat(`public${decodeURIComponent(file)}`).catch(() => null))) missingImages.push(file);
        }
      }
      if (missingImages.length) issues.push("Missing local image assets");
      results.push({ path, status: response.status, title, description, canonical, robots, h1s, schemas: schemas.length, brokenLinks, missingImages, issues });
    } catch (error) { results.push({ path, status: 0, issues: [(error as Error).message] }); }
    if (++completed % 10 === 0) console.log(`Checked ${completed}/${paths.length} pages`);
  }
}));
const titles = new Map<string, string[]>();
for (const result of results) if (result.title) titles.set(result.title, [...titles.get(result.title) ?? [], result.path]);
for (const duplicates of titles.values()) if (duplicates.length > 1) for (const path of duplicates) results.find(result => result.path === path)!.issues.push("Duplicate page title");
const report = { checkedAt: new Date().toISOString(), base, pages: results.length, sitemapPages: mapped.size, sitemapHasImageNamespace: sitemap.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'), sitemapImageEntries: (sitemap.match(/<image:loc>/g) ?? []).length, failed: results.filter(result => result.issues.length).length, results: results.sort((a, b) => a.path.localeCompare(b.path)) };
await fs.writeFile("docs/SEO-CRAWL.json", `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ pages: report.pages, failed: report.failed, sitemapImages: report.sitemapImageEntries, imageNamespace: report.sitemapHasImageNamespace }));
if (report.failed || !report.sitemapHasImageNamespace) process.exitCode = 1;
}
main().catch(error => { console.error(`Search audit failed: ${(error as Error).message}`); process.exitCode = 1; });
