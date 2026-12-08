import type { Metadata } from "next";

import { getSiteUrl } from "@/lib/utils";
import { site, canonicalUrl, isSiteIndexable, businessHoursSpecification } from "@/lib/site-config";

type SeoOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  openGraphType?: "website" | "article";
  publishedTime?: string;
};

export function buildMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex,
  openGraphType = "website",
  publishedTime
}: SeoOptions): Metadata {
  const siteUrl = site.url;
  const canonical = canonicalUrl(path);
  const ogImage = image
    ? new URL(image, siteUrl).toString()
    : new URL("/opengraph-image", siteUrl).toString();

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical
    },
    robots: (noIndex || !isSiteIndexable()) ? { index: false, follow: true } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Service Centre NG Limited",
      images: [{ url: ogImage, alt: title, ...(!image ? { width: 1200, height: 630 } : {}) }],
      locale: "en_NG",
      ...(openGraphType === "article"
        ? { type: "article" as const, ...(publishedTime ? { publishedTime } : {}) }
        : { type: "website" as const })
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage]
    }
  };
}

export function organizationJsonLd(){const siteUrl='https://servicecentre.com.ng';return {'@context':'https://schema.org','@type':['Organization','ComputerStore'],'@id':siteUrl+'/#organization',name:'Service Centre NG Limited',url:siteUrl,logo:new URL('/brand/service-centre-refined-v1.png',siteUrl).toString(),email:'info@servicecentre.com.ng',telephone:'+2348064600743',openingHoursSpecification:businessHoursSpecification,address:{'@type':'PostalAddress',streetAddress:'Plot 131, Block B, 2nd Floor, Suite 17, Alausa Shopping Mall, Obafemi Awolowo Way',addressLocality:'Ikeja',addressRegion:'Lagos',addressCountry:'NG'},areaServed:'Nigeria',contactPoint:{'@type':'ContactPoint',contactType:'sales and technical support',email:'info@servicecentre.com.ng',telephone:'+2348064600743',areaServed:'NG'}}}
export function websiteJsonLd(){return {'@context':'https://schema.org','@type':'WebSite','@id':'https://servicecentre.com.ng/#website',name:'Service Centre NG Limited',url:'https://servicecentre.com.ng',inLanguage:'en-NG',publisher:{'@id':'https://servicecentre.com.ng/#organization'}}}

export function productJsonLd(product: {
  name: string;
  description: string;
  image: string;
  categorySlug: string;
  slug: string;
  dailyRate: number;
  availableQty?: number;
  status?: string;
  specs?: { brand?: string };
}) {
  const url = `${getSiteUrl()}/equipment/${product.categorySlug}/${product.slug}`;
  const image = new URL(product.image, getSiteUrl()).toString();
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image,
    url,
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: product.specs?.brand || "Service Centre NG"
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: product.dailyRate,
      availability:
        product.status === "ACTIVE" && (product.availableQty ?? 0) > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      businessFunction: "https://purl.org/goodrelations/v1#LeaseOut",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: product.dailyRate,
        priceCurrency: "NGN",
        unitText: "DAY"
      },
      url
    }
  };
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  path: string;
  author?: string;
  publishedAt?: string;
  image?: string;
}) {
  const siteUrl = site.url;
  const url = new URL(article.path, siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    inLanguage: "en-NG",
    ...(article.image ? { image: new URL(article.image, siteUrl).toString() } : {}),
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    author:
      article.author && article.author !== "Service Centre NG Team"
        ? { "@type": "Person", name: article.author }
        : { "@type": "Organization", name: "Service Centre NG Team", url: siteUrl },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Service Centre NG Limited",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: new URL("/brand/service-centre-horizontal-compact-v2.png", siteUrl).toString()
      }
    }
  };
}

export function faqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.href)
    }))
  };
}

export function serviceJsonLd(service: { title: string; description: string; path: string; image?: string }) {
  return { "@context": "https://schema.org", "@type": "Service", "@id": `${canonicalUrl(service.path)}#service`, name: service.title, serviceType: service.title, description: service.description, url: canonicalUrl(service.path), provider: { "@id": `${site.url}/#organization` }, areaServed: { "@type": "Country", name: "Nigeria" }, ...(service.image ? { image: canonicalUrl(service.image) } : {}) };
}
