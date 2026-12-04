import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { HomeFaqAiSeo } from "@/components/site/home-faq-ai-seo";
import { serviceCentreFaqs } from "@/data/service-centre-faqs";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions | Service Centre NG",
  description: "Answers about laptop and desktop sales, computer repairs, printers, networking, CCTV, maintenance, delivery and IT support from Service Centre NG in Ikeja, Lagos.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <main>
      <JsonLd data={faqJsonLd(serviceCentreFaqs)} />
      <HomeFaqAiSeo />
      <div className="container-page pb-16 text-center text-[#08234a]">
        <h2 className="text-2xl font-semibold">Still have a question?</h2>
        <p className="mt-3 text-[#506177]">Tell us what you need and our team will help with the next step.</p>
        <Link href="/contact" className="mt-6 inline-flex rounded-lg bg-[#0075ed] px-6 py-3 font-semibold text-white hover:bg-[#005dc0]">Contact Our Team</Link>
      </div>
    </main>
  );
}
