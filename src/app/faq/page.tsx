import { JsonLd } from "@/components/json-ld";
import { ResourceFaqPage } from "@/components/site/resource-faq-page";
import { serviceCentreFaqs } from "@/data/service-centre-faqs";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Frequently Asked Questions | Service Centre NG", description: "Answers about laptop and desktop sales, repairs, printers, networking, CCTV, maintenance, delivery and IT support from Service Centre NG.", path: "/faq" });
export default function FaqPage() {
  return <><JsonLd data={faqJsonLd(serviceCentreFaqs)} /><ResourceFaqPage /></>;
}
