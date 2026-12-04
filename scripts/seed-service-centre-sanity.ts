import { getCliClient } from "sanity/cli";
import { blogClusters } from "../src/data/blog-clusters";
import { officeFaqs } from "../src/data/business-industry";

const projectId = "wuqkv16r";
const client = getCliClient({ apiVersion: "2026-03-01", projectId, dataset: "production", useCdn: false }).withConfig({ perspective: "raw" });
if (client.config().projectId !== projectId || client.config().dataset !== "production") throw new Error("Refusing to seed a different project or dataset");

async function seed() {
  const before = await client.fetch<number>('count(*[!(_id in path("_.**"))])');
  let transaction = client.transaction().createIfNotExists({ _id: "author-service-centre-team", _type: "articleAuthor", name: "Service Centre NG Team", role: "Technology sales and technical support", bio: "Practical guidance from Service Centre NG Limited on choosing, connecting and maintaining technology." });
  for (const cluster of blogClusters) {
    transaction = transaction.createIfNotExists({ _id: `cluster-${cluster.slug}`, _type: "topicCluster", title: cluster.title, slug: { _type: "slug", current: cluster.slug }, description: cluster.description, primaryKeyword: cluster.keyword, services: [cluster.service], readerQuestions: cluster.topics.slice(1), editorialNotes: "Publish the reviewed pillar first, then add supporting articles and link them to that pillar. Verify technical facts, compatibility and all business claims before publishing." });
    for (const [index, title] of cluster.topics.entries()) {
      const slug = title.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const publishedId = `article-${cluster.slug}-${index}`;
      // Do not recreate a draft after an editor has published it.
      if (await client.getDocument(publishedId)) continue;
      transaction = transaction.createIfNotExists({ _id: `drafts.${publishedId}`, _type: "guideArticle", title, slug: { _type: "slug", current: slug }, articleRole: index === 0 ? "pillar" : "supporting", editorialStatus: "draft", topicCluster: { _type: "reference", _ref: `cluster-${cluster.slug}` }, services: [cluster.service], industries: [], author: "Service Centre NG Team", authorProfile: { _type: "reference", _ref: "author-service-centre-team" }, primaryKeyword: index === 0 ? cluster.keyword : title.replace(/\?$/, ""), indexStatus: "index", editorialBrief: `DRAFT BRIEF — not a finished article.\nReader question: ${title}\nCluster: ${cluster.title}\nRole: ${index === 0 ? "Pillar: explain the main topic and link to focused supporting guides." : "Supporting: answer this specific question and link back to the pillar."}\nLead with a direct short answer; use clear headings and practical examples. Check facts, sources, compatibility and any business claims. Add a real excerpt, full body, relevant image with alt text, suitable industry tags and a publication date before publishing.\nRelated service: /services/${cluster.service}`, relatedPages: [{ _key: "service", label: cluster.title, href: `/services/${cluster.service}` }] });
    }
  }
  officeFaqs.forEach((faq, index) => { transaction = transaction.createIfNotExists({ _id: `faq-business-${index}`, _type: "faqItem", ...faq, category: "Business IT support", relatedPage: "/industries/businesses" }); });
  await transaction.commit();
  const counts = await client.fetch('{"clusters":count(*[_type=="topicCluster"]),"draftArticles":count(*[_type=="guideArticle" && _id in path("drafts.**")]),"publishedArticles":count(*[_type=="guideArticle" && !(_id in path("drafts.**"))]),"authors":count(*[_type=="articleAuthor"]),"faqs":count(*[_type=="faqItem"])}');
  console.log(JSON.stringify({ projectId, dataset: "production", documentsBefore: before, ...counts, note: "Existing documents are preserved; article briefs remain drafts." }, null, 2));
}
seed().catch(() => { console.error("Service Centre seed failed. Check project access and validation; no credential values are logged."); process.exitCode = 1; });
