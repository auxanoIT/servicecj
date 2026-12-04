import { notFound } from "next/navigation";
import { SubserviceLanding } from "@/components/site/subservice-landing";
import { getSubserviceLanding, subserviceLandings } from "@/data/subservice-landings";
import { buildMetadata } from "@/lib/seo";

type Params = Promise<{ service: string; subservice: string }>;
export function generateStaticParams() {
  return subserviceLandings.map(item => ({ service: item.groupSlug, subservice: item.slug }));
}
export async function generateMetadata({ params }: { params: Params }) {
  const { service, subservice } = await params;
  const content = getSubserviceLanding(service, subservice);
  if (!content) notFound();
  return buildMetadata({ title: `${content.title} in Lagos | Service Centre NG`, description: content.description, path: `/services/${service}/${subservice}`, image: content.photo.image });
}
export default async function Page({ params }: { params: Params }) {
  const { service, subservice } = await params;
  const content = getSubserviceLanding(service, subservice);
  if (!content) notFound();
  return <SubserviceLanding content={content} />;
}
