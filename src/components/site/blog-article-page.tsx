import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { GuideArticleBody } from "@/components/seo/guide-article-body";
import { serviceGroups } from "@/data/business";
import { industries } from "@/data/industries";
import type { SanityGuideArticle } from "@/lib/sanity/queries";
import type { ClusterArticle } from "@/lib/sanity/blog";

export function BlogArticlePage({ article, related }: { article: SanityGuideArticle; related: ClusterArticle[] }) {
  const services = serviceGroups.filter(item => article.services?.includes(item.slug));
  const audiences = industries.filter(item => article.industries?.includes(item.slug));
  const links = article.relatedPages.filter(item => /^\/(?!\/)/.test(item.href));
  return <main className="container-page py-12 text-[#08234a] md:py-16">
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: article.title, description: article.excerpt, ...(article.coverImage?.url ? { image: article.coverImage.url } : {}), author: { "@type": "Organization", name: article.author ?? "Service Centre NG Team" }, publisher: { "@id": "https://servicecentre.ng/#organization" }, datePublished: article.publishedAt, mainEntityOfPage: `https://servicecentre.ng/guides/${article.slug}` }} />
    {article.faqs.length > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: article.faqs.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }} />}
    <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-sm text-[#41536c]"><Link className="underline underline-offset-4" href="/resources/insights">Insights</Link>{article.topicCluster && <><span aria-hidden>/</span><Link className="underline underline-offset-4" href={`/resources/insights/${article.topicCluster.slug}`}>{article.topicCluster.title}</Link></>}</nav>
    <article className="mx-auto max-w-3xl">
      <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">{article.title}</h1>
      <p className="mt-5 text-lg leading-8 text-[#41536c]">{article.excerpt}</p>
      <p className="mt-5 text-sm text-[#41536c]">By {article.author ?? "Service Centre NG Team"}{article.publishedAt && <> · <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" }).format(new Date(article.publishedAt))}</time></>}</p>
      {article.coverImage?.url && <Image src={article.coverImage.url} alt={article.coverImage.alt ?? ""} width={1440} height={960} sizes="(min-width: 900px) 768px, 95vw" className="mt-8 h-auto w-full rounded-xl" />}
      {article.quickAnswer && <aside aria-label="Short answer" className="mt-8 rounded-xl border-l-4 border-[#0075ed] bg-[#edf5ff] p-6 text-lg leading-8">{article.quickAnswer}</aside>}
      <div className="mt-10"><GuideArticleBody value={article.body} /></div>
      {article.faqs.length > 0 && <section className="mt-12" aria-labelledby="article-questions"><h2 id="article-questions" className="text-2xl font-semibold">Questions about this topic</h2><div className="mt-5 divide-y divide-[#d6e2ef]">{article.faqs.map(item => <details key={item.question} className="py-4"><summary className="cursor-pointer font-semibold">{item.question}</summary><p className="mt-3 leading-8 text-[#41536c]">{item.answer}</p></details>)}</div></section>}
      {(services.length > 0 || audiences.length > 0 || links.length > 0) && <section className="mt-12 rounded-xl bg-[#edf5ff] p-6"><h2 className="text-2xl font-semibold">Put this advice into practice.</h2><ul className="mt-5 grid gap-3">{services.map(item => <li key={item.slug}><Link className="font-medium underline underline-offset-4" href={`/services/${item.slug}`}>{item.title}</Link></li>)}{audiences.map(item => <li key={item.slug}><Link className="font-medium underline underline-offset-4" href={`/industries/${item.slug}`}>{item.title}</Link></li>)}{links.filter(link => !services.some(item => link.href === `/services/${item.slug}`) && !audiences.some(item => link.href === `/industries/${item.slug}`)).map(link => <li key={link.href}><Link className="font-medium underline underline-offset-4" href={link.href}>{link.label}</Link></li>)}</ul></section>}
    </article>
    {related.length > 0 && <section className="mx-auto mt-16 max-w-5xl" aria-labelledby="related-reading"><h2 id="related-reading" className="text-3xl font-semibold">Keep exploring this topic.</h2><div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{related.map(item => <Link key={item.slug} href={`/guides/${item.slug}`} className="rounded-xl border border-[#d6e2ef] p-6 hover:border-[#0075ed]"><h3 className="text-xl font-semibold">{item.title}</h3><p className="mt-3 leading-7 text-[#41536c]">{item.excerpt}</p></Link>)}</div></section>}
  </main>;
}
