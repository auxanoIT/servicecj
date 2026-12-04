import { getSanityClient } from "./client";
import { indexableGuideFilter } from "./publication";
import { optimiseSanityImageUrl } from "../site-config";

export type IndustryArticle = { title: string; slug: string; excerpt: string; image?: string; imageAlt?: string };
export type IndustryArticleDocument = {
  _id?: string; title?: string; slug?: string; excerpt?: string; publishedAt?: string;
  industries?: string[]; relatedPages?: { href?: string }[]; image?: string; imageAlt?: string; bodyLength?: number;
};

export function selectIndustryArticles(documents: IndustryArticleDocument[], industry?: string, now = new Date(), limit = 3): IndustryArticle[] {
  return documents.filter(doc => {
    if (!doc._id || doc._id.startsWith("drafts.") || !doc.title?.trim() || !doc.excerpt?.trim() || !doc.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(doc.slug) || !doc.bodyLength) return false;
    const timestamp = Date.parse(doc.publishedAt ?? "");
    if (!Number.isFinite(timestamp) || timestamp > now.getTime()) return false;
    return !industry || doc.industries?.includes(industry) || doc.relatedPages?.some(page => page.href === `/industries/${industry}`);
  }).sort((a, b) => Date.parse(b.publishedAt!) - Date.parse(a.publishedAt!)).slice(0, limit).map(doc => ({
    title: doc.title!, slug: doc.slug!, excerpt: doc.excerpt!,
    image: doc.image?.startsWith("https://cdn.sanity.io/images/") ? optimiseSanityImageUrl(doc.image, 1200) : undefined,
    imageAlt: doc.imageAlt,
  }));
}

export const industryArticlesQuery = `*[
    ${indexableGuideFilter}
    && ($industry == null || $industry in industries || $path in relatedPages[].href)
  ] | order(publishedAt desc)[0...12]{
    _id, title, "slug": slug.current, excerpt, publishedAt, industries,
    relatedPages[]{href}, "bodyLength": count(body),
    "image": coalesce(coverImage.asset->url, body[_type == "image"][0].asset->url),
    "imageAlt": coalesce(coverImage.alt, body[_type == "image"][0].alt)
  }`;

export async function getIndustryArticles(industry?: string, limit = 3): Promise<IndustryArticle[]> {
  const client = getSanityClient();
  if (!client) return [];

  try {
    const docs = await client.fetch<IndustryArticleDocument[]>(industryArticlesQuery, { industry: industry ?? null, path: industry ? `/industries/${industry}` : null }, {
      perspective: "published", next: { revalidate: 300, tags: ["sanity-pages", "sanity-guides", "sanity-industry-articles"] },
    });
    return selectIndustryArticles(docs, industry, new Date(), limit);
  } catch {
    console.error("Unable to load published industry articles from Sanity");
    return [];
  }
}
