import { PolicyPageTemplate } from "@/components/site/policy-page-template";
import { getFallbackPolicyPage } from "@/lib/policies";

import { buildMetadata } from "@/lib/seo";

const slug = "privacy-policy";
const fallback = getFallbackPolicyPage(slug);

export async function generateMetadata() {
  if (!fallback) return {};
  const page = fallback;
  return buildMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: `/${slug}`,
    noIndex: page.noIndex
  });
}

export default async function PrivacyPolicyPage() {
  if (!fallback) return null;
  const page = fallback;
  return <PolicyPageTemplate page={page} />;
}
