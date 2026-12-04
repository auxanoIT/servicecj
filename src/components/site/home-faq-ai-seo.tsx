import { ChevronDown } from "lucide-react";
import { serviceCentreFaqs } from "@/data/service-centre-faqs";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd } from "@/lib/seo";

export function HomeFaqAiSeo() {
  return (
    <section id="frequently-asked-questions" aria-labelledby="service-faq-heading" className="border-t bg-white text-[#08234a]">
      <JsonLd data={faqJsonLd(serviceCentreFaqs)} />
      <div className="container-page py-14 lg:py-18">
        <h2 id="service-faq-heading" className="mx-auto max-w-4xl text-center text-3xl font-semibold tracking-tight md:text-4xl">Your questions, answered.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-7 text-[#506177]">Helpful answers about buying equipment, booking repairs and getting IT support from Service Centre.</p>
        <div className="mt-8 grid items-start gap-4 lg:grid-cols-2">
          {serviceCentreFaqs.map(faq => (
            <details key={faq.question} className="group rounded-xl border border-[#dce5ef] bg-[#f8fbff] p-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}<ChevronDown size={20} className="mt-0.5 shrink-0 text-[#006cdb] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-sm leading-6 text-[#506177]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
