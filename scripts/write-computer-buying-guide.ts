import { createReadStream, readFileSync } from "node:fs";
import { createClient } from "@sanity/client";
import { loadEnvConfig } from "@next/env";
import { indexableGuideFilter } from "../src/lib/sanity/publication";

const projectId = "wuqkv16r";
const dataset = "production";
const id = "drafts.article-buying-computers-0";
const session = JSON.parse(readFileSync(".sanity/service-centre-cli.json", "utf8"));
if (!session.authToken) throw new Error("Service Centre Sanity session is unavailable");
const client = createClient({ apiVersion: "2026-03-01", projectId, dataset, useCdn: false, perspective: "raw", token: session.authToken });
if (client.config().projectId !== projectId || client.config().dataset !== dataset) throw new Error("Unexpected Sanity destination");

async function run() {
  if (process.argv.includes("--publish")) {
    const publishedId = id.replace(/^drafts\./, "");
    const draft = await client.getDocument<{ _rev: string; title: string; slug?: { current?: string }; body?: unknown[]; excerpt?: string; coverImage?: { asset?: { _ref?: string }; alt?: string } }>(id);
    if (draft) {
      if (draft.title !== "How to choose a laptop or desktop for your needs" || !draft.slug?.current || !draft.body?.length || !draft.excerpt || !draft.coverImage?.asset?._ref || !draft.coverImage.alt) throw new Error("Article draft is incomplete or does not match the requested article");
      const ready = await client.patch(id).ifRevisionId(draft._rev).set({ editorialStatus: "ready", publishedAt: new Date().toISOString() }).commit();
      await client.action({ actionType: "sanity.action.document.publish", draftId: id, publishedId, ifDraftRevisionId: ready._rev });
    }
    const publicClient = createClient({ projectId, dataset, apiVersion: "2026-03-01", useCdn: false, perspective: "published" });
    const live = await publicClient.fetch(`*[_id == $id && ${indexableGuideFilter}][0]{title,"slug":slug.current,publishedAt,"bodyBlocks":count(body),"faqs":count(faqs),"cover":coverImage.asset->metadata.dimensions}`, { id: publishedId });
    if (!live) throw new Error("Article could not be verified in the public published feed");
    console.log(JSON.stringify({ projectId, dataset, published: true, ...live, path: `/guides/${live.slug}` }, null, 2));
    loadEnvConfig(process.cwd());
    if (process.env.SANITY_REVALIDATE_SECRET) {
      try {
        const response = await fetch("http://localhost:3100/api/revalidate/sanity", { method: "POST", headers: { "Content-Type": "application/json", "x-sanity-secret": process.env.SANITY_REVALIDATE_SECRET }, body: JSON.stringify({ _type: "guideArticle" }), signal: AbortSignal.timeout(15000) });
        console.log(response.ok ? "Website cache refresh requested." : "Website cache will refresh on its normal interval.");
      } catch { console.log("Website cache will refresh on its normal interval."); }
    }
    return;
  }
  if (!process.argv.includes("--save")) {
    const documents = await client.fetch('*[_type == "guideArticle" && (_id in $ids || title == $title)]{_id,_rev,title,slug,editorialStatus,articleRole,topicCluster,excerpt,"bodyLength":count(body),"bodyText":body[_type=="block"].children[].text,coverImage}', { ids: [id, id.replace(/^drafts\./, "")], title: "How to choose a laptop or desktop for your needs" });
    console.log(JSON.stringify({ projectId, dataset, documents }, null, 2));
    return;
  }
  const article = JSON.parse(readFileSync("content/articles/choose-laptop-or-desktop.json", "utf8"));
  const existing = await client.getDocument<{ _id: string; _rev: string; body?: unknown[] }>(id);
  if (!existing) throw new Error("Expected article draft not found; refusing to create a duplicate");
  if (existing.body?.length) throw new Error("Draft already has body content; inspect before replacing editorial work");
  const { expectedRevision, ...fields } = article;
  if (!expectedRevision || existing._rev !== expectedRevision) throw new Error("Draft changed since inspection; refusing to overwrite it");
  const cover = await client.assets.upload("image", createReadStream("public/images/resources/choose-laptop-desktop-cover-v1.webp"), { filename: "choose-laptop-desktop-service-centre-16x9.webp" });
  fields.coverImage = { _type: "image", asset: { _type: "reference", _ref: cover._id }, alt: "An open laptop beside a desktop monitor, tower, keyboard and mouse on a desk with a notebook" };
  await client.patch(id).ifRevisionId(expectedRevision).set(fields).commit();
  const verified = await client.getDocument<{ title: string; editorialStatus: string; body: unknown[]; faqs: unknown[]; coverImage?: { asset?: { _ref?: string } } }>(id);
  if (!verified?.body.length || verified.coverImage?.asset?._ref !== cover._id) throw new Error("Saved draft verification failed");
  console.log(JSON.stringify({ projectId, dataset, draftId: id, title: verified.title, editorialStatus: verified.editorialStatus, bodyBlocks: verified.body.length, faqs: verified.faqs.length, coverDimensions: cover.metadata.dimensions, published: false }, null, 2));
}

run().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message.replace(/Bearer\s+\S+/gi, "Bearer [redacted]") : "Unable to update article draft");
  process.exitCode = 1;
});
