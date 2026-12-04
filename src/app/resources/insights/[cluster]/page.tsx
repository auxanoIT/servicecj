import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogClusters, getClusterArticles } from "@/lib/sanity/blog";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ cluster: string }> }) {
  const { cluster } = await params;
  const item = (await getBlogClusters()).find(item => item.slug === cluster);
  return item ? buildMetadata({ title: `${item.title} Guides | Service Centre NG`, description: item.description, path: `/resources/insights/${cluster}`, noIndex: item.articleCount === 0 }) : {};
}
export default async function ClusterPage({ params }: { params: Promise<{ cluster: string }> }) {
  const { cluster } = await params;
  const item = (await getBlogClusters()).find(item => item.slug === cluster);
  if (!item) notFound();
  const articles = await getClusterArticles(cluster);
  const pillars = articles.filter(article => article.articleRole === "pillar");
  const supporting = articles.filter(article => article.articleRole !== "pillar");
  return <main className="container-page py-14 text-[#08234a] md:py-20">
    <nav aria-label="Breadcrumb" className="mb-8 text-sm"><Link className="underline underline-offset-4" href="/resources/insights">Insights</Link><span aria-hidden> / </span><span>{item.title}</span></nav>
    <h1 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-5xl">{item.title}</h1>
    <p className="mt-5 max-w-3xl text-lg leading-8 text-[#41536c]">{item.description}</p>
    {!articles.length && <div className="mt-10 rounded-xl bg-[#edf5ff] p-8"><h2 className="text-2xl font-semibold">Our guides for this topic are on the way.</h2><p className="mt-3 leading-7">Have a question now? <Link className="font-semibold underline" href="/contact">Ask our team</Link>.</p></div>}
    {[["Start with the complete guide", pillars], ["Explore specific questions", supporting]].map(([heading, items]) => (items as typeof articles).length > 0 && <section className="mt-12" key={heading as string}><h2 className="text-2xl font-semibold">{heading as string}</h2><div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{(items as typeof articles).map(article => <Link key={article.slug} href={`/guides/${article.slug}`} className="rounded-xl border border-[#d6e2ef] p-6 hover:border-[#0075ed]"><h3 className="text-xl font-semibold">{article.title}</h3><p className="mt-3 text-sm leading-7 text-[#41536c]">{article.excerpt}</p><span className="mt-5 inline-block font-semibold text-[#0063cb]">Read guide →</span></Link>)}</div></section>)}
    <Link href="/contact" className="mt-12 inline-flex rounded-lg bg-[#0075ed] px-6 py-3 font-semibold text-white hover:bg-[#005fc5]">Discuss Your Requirements</Link>
  </main>;
}
