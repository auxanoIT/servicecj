import { notFound } from "next/navigation";
import { ServiceOverview } from "@/components/site/service-overview";
import { getServiceOverview, serviceOverviews } from "@/data/service-overviews";
import { buildMetadata } from "@/lib/seo";
import { serviceSeoTitles } from "@/data/seo-titles";

export function generateStaticParams() {
  return serviceOverviews.map(content => ({ service: content.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const content = getServiceOverview(service);
  if (!content) notFound();
  return buildMetadata({ title: serviceSeoTitles[content.slug] ?? content.seoTitle, description: content.description, path: "/services/" + content.slug, image: content.hero.image });
}

export default async function Page({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const content = getServiceOverview(service);
  if (!content) notFound();
  return <ServiceOverview content={content} />;
}
