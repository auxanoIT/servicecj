import { IndustriesPage } from "@/components/site/industries-page";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "IT Solutions by Industry | Service Centre NG",
  description: "Computer sales, networking, maintenance and IT support for offices, schools, hospitality, property managers, project teams and institutions. Discuss your requirements with Service Centre NG.",
  path: "/industries",
  image: "/images/who-we-serve/businesses-corporate-v2.webp",
});

export default function Page() {
  return <IndustriesPage />;
}
