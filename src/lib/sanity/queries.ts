import { publishedGuideFilter, indexableGuideFilter } from "./publication";
import { optimiseSanityImageUrl } from "../site-config";
import { getSanityClient } from "@/lib/sanity/client";
import type { SeoLandingPage } from "@/lib/catalog";
import type { PolicyPageContent } from "@/lib/policies";
import type { PortableTextBlock as RichPortableTextBlock } from "@portabletext/react";

type PortableTextBlock = {
  style?: string;
  listItem?: string;
  children?: Array<{ text?: string }>;
};

type SanitySeoLandingPage = {
  title?: string;
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  eyebrow?: string;
  h1?: string;
  intro?: string;
  sections?: Array<{ title?: string; body?: PortableTextBlock[] }>;
  faqs?: Array<{ question?: string; answer?: string }>;
  links?: Array<{ href?: string; label?: string }>;
};

export type SanityGuideArticle = {
  updatedAt?: string;
  quickAnswer?: string; metaTitle?: string; metaDescription?: string; indexStatus?: string;
  services?: string[]; industries?: string[];
  topicCluster?: { title: string; slug: string };
  coverImage?: { url: string; alt?: string };
  title: string;
  slug: string;
  excerpt: string;
  body: GuideBodyBlock[];
  primaryKeyword?: string;
  author?: string;
  publishedAt?: string;
  relatedPages: Array<{ href: string; label: string }>;
  faqs: Array<{ question: string; answer: string }>;
};

export type SanityGuideSummary = Pick<SanityGuideArticle, "title" | "slug" | "excerpt">;

export type SanityGuideImage = {
  _type: "image";
  _key: string;
  url: string;
  alt?: string;
  caption?: string;
  dimensions?: {
    width?: number;
    height?: number;
    aspectRatio?: number;
  };
};

export type GuideBodyBlock = RichPortableTextBlock | SanityGuideImage;

export type PublicLeadMagnet = {
  id: string;
  title: string;
  subtitle: string;
  buttonText: string;
  successTitle: string;
  successMessage: string;
  delayHours: number;
  isPreview?: boolean;
};

export type LeadMagnetDelivery = PublicLeadMagnet & {
  emailSubject: string;
  emailPreview: string;
  pdfUrl: string;
  pdfFileName?: string;
};

type SanityPolicyPage = {
  title?: string;
  slug?: string;
  seoTitle?: string;
  seoDescription?: string;
  body?: PortableTextBlock[];
  lastUpdated?: string;
  version?: string;
  indexStatus?: string;
};

function blockText(blocks?: PortableTextBlock[]) {
  return (
    blocks
      ?.map((block) => block.children?.map((child) => child.text).filter(Boolean).join(" "))
      .filter(Boolean)
      .join(" ") ?? ""
  );
}

function portableBlocks(blocks?: PortableTextBlock[]) {
  return (
    blocks
      ?.map((block) => ({
        style: block.style,
        listItem: block.listItem,
        text: block.children?.map((child) => child.text).filter(Boolean).join(" ").trim() ?? ""
      }))
      .filter((block) => Boolean(block.text)) ?? []
  );
}

const activeLeadMagnetQuery = `*[
  _type == "leadMagnet"
  && isActive == true
  && defined(pdfFile.asset)
] | order(_updatedAt desc)[0]{
  "id": _id,
  title,
  subtitle,
  buttonText,
  successTitle,
  successMessage,
  emailSubject,
  emailPreview,
  delayHours,
  "pdfUrl": pdfFile.asset->url,
  "pdfFileName": pdfFile.asset->originalFilename
}`;

function getDevelopmentLeadMagnetMock(): PublicLeadMagnet | null { return null; }

function normalizePublicLeadMagnet(offer: Partial<LeadMagnetDelivery> | null) {
  if (!offer?.id || !offer.title || !offer.subtitle) return null;

  return {
    id: offer.id,
    title: offer.title,
    subtitle: offer.subtitle,
    buttonText: offer.buttonText ?? "Send Me the Guide",
    successTitle: offer.successTitle ?? "Check your email",
    successMessage: offer.successMessage ?? "We sent the download link to your inbox.",
    delayHours: offer.delayHours && offer.delayHours > 0 ? offer.delayHours : 2
  } satisfies PublicLeadMagnet;
}

function normalizeLeadMagnetDelivery(offer: Partial<LeadMagnetDelivery> | null) {
  const publicOffer = normalizePublicLeadMagnet(offer);
  if (!publicOffer || !offer?.pdfUrl) return null;

  return {
    ...publicOffer,
    emailSubject: offer.emailSubject ?? `Your Service Centre NG guide: ${publicOffer.title}`,
    emailPreview: offer.emailPreview ?? "Your Service Centre NG guide is ready to download.",
    pdfUrl: offer.pdfUrl,
    pdfFileName: offer.pdfFileName
  } satisfies LeadMagnetDelivery;
}

export async function getActiveLeadMagnetFromSanity() {
  const client = getSanityClient();
  if (!client) return getDevelopmentLeadMagnetMock();

  try {
    const offer = await client.fetch<
      Partial<LeadMagnetDelivery> | null
    >(activeLeadMagnetQuery, {}, { next: { tags: ["sanity-pages", "sanity-lead-magnet"] } });

    return normalizePublicLeadMagnet(offer) ?? getDevelopmentLeadMagnetMock();
  } catch (error) {
    console.error("Unable to load active lead magnet from Sanity", error);
    return getDevelopmentLeadMagnetMock();
  }
}

export async function getLeadMagnetForDeliveryFromSanity(id: string) {
  const client = getSanityClient();
  if (!client) return null;

  const query = `*[
    _type == "leadMagnet"
    && _id == $id
    && isActive == true
    && defined(pdfFile.asset)
  ][0]{
    "id": _id,
    title,
    subtitle,
    buttonText,
    successTitle,
    successMessage,
    emailSubject,
    emailPreview,
    delayHours,
    "pdfUrl": pdfFile.asset->url,
    "pdfFileName": pdfFile.asset->originalFilename
  }`;

  const offer = await client.fetch<Partial<LeadMagnetDelivery> | null>(
    query,
    { id },
    { cache: "no-store" }
  );

  return normalizeLeadMagnetDelivery(offer);
}

export async function getPublishedIndexableSanityPaths() {
  const client = getSanityClient();
  if (!client) return [];

  const query = `*[
    (_type == "seoLandingPage" || _type == "guideArticle" || _type == "policyPage")
    && defined(slug.current)
    && (indexStatus == "index" || !defined(indexStatus))
  ]{
    _type,
    "slug": slug.current,
    _updatedAt
  }`;

  const pages = await client.fetch<Array<{ _type: string; slug: string; _updatedAt?: string }>>(
    query,
    {},
    { next: { tags: ["sanity-pages"] } }
  );

  return pages.map((page) => ({
    path: page._type === "guideArticle" ? `/guides/${page.slug}` : `/${page.slug}`,
    lastModified: page._updatedAt ? new Date(page._updatedAt) : undefined
  }));
}

export async function getSeoLandingPageFromSanity(slug: string, fallback: SeoLandingPage) {
  const client = getSanityClient();
  if (!client) return fallback;

  const query = `*[
    _type == "seoLandingPage"
    && slug.current == $slug
    && (indexStatus == "index" || !defined(indexStatus))
  ][0]{
    title,
    "slug": slug.current,
    metaTitle,
    metaDescription,
    "eyebrow": hero.eyebrow,
    "h1": hero.heading,
    "intro": hero.body,
    sections[]{ title, body[]{ children[]{ text } } },
    faqs[]{ question, answer },
    "links": internalLinks[]{ href, label }
  }`;

  let page: SanitySeoLandingPage | null;
  try {
    page = await client.fetch<SanitySeoLandingPage | null>(
      query,
      { slug },
      { next: { tags: ["sanity-pages", `sanity-page-${slug}`] } }
    );
  } catch (error) {
    console.error(`Unable to load SEO landing page from Sanity: ${slug}`, error);
    return fallback;
  }

  if (!page) return fallback;

  return {
    ...fallback,
    title: page.title ?? fallback.title,
    metaTitle: page.metaTitle ?? fallback.metaTitle,
    metaDescription: page.metaDescription ?? fallback.metaDescription,
    eyebrow: page.eyebrow ?? fallback.eyebrow,
    h1: page.h1 ?? fallback.h1,
    intro: page.intro ?? fallback.intro,
    sections: page.sections?.length
      ? page.sections
          .map((section) => ({
            title: section.title ?? "",
            body: blockText(section.body)
          }))
          .filter((section) => section.title && section.body)
      : fallback.sections,
    faqs: page.faqs?.length
      ? page.faqs
          .map((faq) => ({
            question: faq.question ?? "",
            answer: faq.answer ?? ""
          }))
          .filter((faq) => faq.question && faq.answer)
      : fallback.faqs,
    links: page.links?.length
      ? page.links
          .map((link) => ({
            href: link.href ?? "",
            label: link.label ?? ""
          }))
          .filter((link) => link.href && link.label)
      : fallback.links
  } satisfies SeoLandingPage;
}

export async function getPolicyPageFromSanity(slug: string, fallback: PolicyPageContent) {
  const client = getSanityClient();
  if (!client) return fallback;

  const query = `*[
    _type == "policyPage"
    && slug.current == $slug
  ][0]{
    title,
    "slug": slug.current,
    seoTitle,
    seoDescription,
    body[]{ style, listItem, children[]{ text } },
    lastUpdated,
    version,
    indexStatus
  }`;

  try {
    const page = await client.fetch<SanityPolicyPage | null>(
      query,
      { slug },
      { next: { tags: ["sanity-pages", `sanity-policy-${slug}`] } }
    );

    if (!page?.title || !page.slug) return fallback;

    const body = portableBlocks(page.body);

    return {
      title: page.title,
      slug: page.slug,
      seoTitle: page.seoTitle ?? fallback.seoTitle,
      seoDescription: page.seoDescription ?? fallback.seoDescription,
      body: body.length ? body : fallback.body,
      lastUpdated: page.lastUpdated ?? fallback.lastUpdated,
      version: page.version ?? fallback.version,
      noIndex: page.indexStatus === "noindex"
    } satisfies PolicyPageContent;
  } catch (error) {
    console.error(`Unable to load policy page from Sanity: ${slug}`, error);
    return fallback;
  }
}

export const guideArticleQuery = `*[
    ${publishedGuideFilter}
    && slug.current == $slug
  ][0]{
    title, "updatedAt": _updatedAt,
    "slug": slug.current,
    excerpt,
    body[]{
      ...,
      _type == "image" => {
        ...,
        "url": asset->url,
        "dimensions": asset->metadata.dimensions
      }
    },
    primaryKeyword, quickAnswer, metaTitle, metaDescription, indexStatus, services, industries,
    "topicCluster": topicCluster->{title, "slug": slug.current},
    "coverImage": coverImage{"url": asset->url, alt},
    "author": coalesce(authorProfile->name, author),
    publishedAt,
    relatedPages[]{ href, label },
    faqs[]{ question, answer }
  }`;

export async function getGuideArticleFromSanity(slug: string) {
  const client = getSanityClient();
  if (!client) return null;



  let guide: {
    updatedAt?: string;
    quickAnswer?: string; metaTitle?: string; metaDescription?: string; indexStatus?: string;
    services?: string[]; industries?: string[]; topicCluster?: { title: string; slug: string }; coverImage?: { url: string; alt?: string };
    title?: string;
    slug?: string;
    excerpt?: string;
    body?: GuideBodyBlock[];
    primaryKeyword?: string;
    author?: string;
    publishedAt?: string;
    relatedPages?: Array<{ href?: string; label?: string }>;
    faqs?: Array<{ question?: string; answer?: string }>;
  } | null;

  try {
    guide = await client.fetch<typeof guide>(
      guideArticleQuery,
      { slug },
      { next: { tags: ["sanity-pages", `sanity-guide-${slug}`] } }
    );
  } catch (error) {
    console.error(`Unable to load guide from Sanity: ${slug}`, error);
    return null;
  }

  if (!guide?.title || !guide.slug || !guide.excerpt) return null;

  return {
    updatedAt: guide.updatedAt,
    title: guide.title,
    slug: guide.slug,
    excerpt: guide.excerpt,
    body: (guide.body ?? []).map(block => block._type === "image" ? { ...block, url: optimiseSanityImageUrl((block as SanityGuideImage).url)! } : block),
    primaryKeyword: guide.primaryKeyword,
    quickAnswer: guide.quickAnswer, metaTitle: guide.metaTitle, metaDescription: guide.metaDescription, indexStatus: guide.indexStatus,
    services: guide.services, industries: guide.industries, topicCluster: guide.topicCluster, coverImage: guide.coverImage?.url ? { ...guide.coverImage, url: optimiseSanityImageUrl(guide.coverImage.url)! } : undefined,
    author: guide.author,
    publishedAt: guide.publishedAt,
    relatedPages:
      guide.relatedPages
        ?.map((link) => ({ href: link.href ?? "", label: link.label ?? "" }))
        .filter((link) => link.href && link.label) ?? [],
    faqs:
      guide.faqs
        ?.map((faq) => ({ question: faq.question ?? "", answer: faq.answer ?? "" }))
        .filter((faq) => faq.question && faq.answer) ?? []
  } satisfies SanityGuideArticle;
}

export async function getPublishedGuideSummariesFromSanity() {
  const client = getSanityClient();
  if (!client) return [];

  const query = `*[
    ${indexableGuideFilter}
  ] | order(coalesce(publishedAt, _createdAt) desc){
    title,
    "slug": slug.current,
    excerpt
  }`;

  try {
    return await client.fetch<SanityGuideSummary[]>(
      query,
      {},
      { next: { tags: ["sanity-pages", "sanity-guides"] } }
    );
  } catch (error) {
    console.error("Unable to load guide summaries from Sanity", error);
    return [];
  }
}
