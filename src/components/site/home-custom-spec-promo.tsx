import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const whatsappHref =
  "https://wa.me/2348064600743?text=Hello%20Service%20Centre%20NG%2C%20I%20would%20like%20to%20discuss%20my%20equipment%20or%20IT%20requirements.";

export function HomeCustomSpecPromo() {
  return (
    <section className="bg-white py-10 md:py-14" aria-labelledby="custom-requirements-title">
      <div className="container-page">
      <div className="grid overflow-hidden rounded-2xl bg-[#08234a] text-white md:grid-cols-2 md:items-stretch">
        <div className="relative aspect-[3/2] min-h-64 overflow-hidden bg-[#123c6b] md:aspect-auto">
          <Image
            src="/images/promos/service-centre-consultation-v1.webp"
            alt="Technology specialist discussing laptop specifications with a customer"
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col items-start justify-center p-7 md:p-10 lg:p-12">
          <h2 id="custom-requirements-title" className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            Have something specific in mind?<br /><span className="text-[#80c1ff]">Let’s talk.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#d6e5f7]">
            Send your specifications, equipment list or project brief. Our team will confirm what’s available and put together a quote.
          </p>
          <Button asChild size="lg" className="mt-7 min-h-12 rounded-lg bg-[#0075ed] px-6 text-white hover:bg-[#0064cd]">
            <a href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden />
              Chat on WhatsApp
              <ArrowRight aria-hidden />
            </a>
          </Button>
          <Link href="/contact?enquiry=custom-requirements" className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Prefer a form? Send your requirements<ArrowRight size={16} aria-hidden /></Link>
        </div>
      </div>
      </div>
    </section>
  );
}
