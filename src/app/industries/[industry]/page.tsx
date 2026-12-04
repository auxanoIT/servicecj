import {notFound} from 'next/navigation';
import { industryLandings, getIndustryLanding } from '@/data/industry-landings';
import { IndustryLandingPage } from '@/components/site/industry-landing-page';
import { getIndustryArticles } from '@/lib/sanity/industry-articles';
import { buildMetadata } from '@/lib/seo';
export function generateStaticParams(){return industryLandings.map(i=>({industry:i.slug}))}
export async function generateMetadata({params}:{params:Promise<{industry:string}>}) {
  const { industry } = await params;
  const item = getIndustryLanding(industry);
  if (!item) notFound();
  return buildMetadata({
    title: industry === 'businesses' ? 'IT Support & Computer Supply for Businesses | Service Centre NG' : `${item.title} | Service Centre NG`,
    description: item.description,
    path: `/industries/${industry}`,
    image: item.hero.image,
  });
}

export default async function Page({params}:{params:Promise<{industry:string}>}) {
  const {industry}=await params;
  const item=getIndustryLanding(industry);
  if(!item)notFound();
  return <IndustryLandingPage page={item} articles={await getIndustryArticles(industry)} />;
}
