import {
  ArrowRight,
  Laptop,
  Network,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { BrandCarousel } from "@/components/site/brand-carousel";
import { ComputerShowcase } from "@/components/site/computer-showcase";
import { HomeQuoteGuide } from "@/components/site/home-quote-guide";
import { HomeWhyChooseUs } from "@/components/site/home-why-choose-us";
import { HomeFaqAiSeo } from "@/components/site/home-faq-ai-seo";
import { HomeCustomSpecPromo } from "@/components/site/home-custom-spec-promo";
import { HomeServiceHero } from "@/components/site/home-service-hero";
import { PartnerLogoMarquee } from "@/components/site/partner-logo-marquee";
import { HomeServiceProcess } from "@/components/site/home-service-process";
import { UseCaseStrip } from "@/components/site/use-case-strip";
import { Button } from "@/components/ui/button";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export default function HomePage() {
return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <main>
      <HomeServiceHero />

        <PartnerLogoMarquee />

        <ComputerShowcase />

        <HomeQuoteGuide />

        <UseCaseStrip />
        <HomeWhyChooseUs />

        {/* Most popular products temporarily hidden; component retained for later. */}

        <BrandCarousel />

        <HomeCustomSpecPromo />

        <HomeServiceProcess />

<HomeFaqAiSeo />

        <section aria-labelledby="closing-quote-title" className="relative isolate overflow-hidden border-y border-[#194675] bg-[#08234a] text-white">
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
            aria-hidden
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "42px 42px",
            }}
          />

          <div className="container-page grid gap-8 py-12 md:py-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-14">
            <div className="max-w-3xl">
              <h2 id="closing-quote-title" className="text-3xl font-semibold leading-tight md:text-4xl">
                Ready to take the next step?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
                From your next computer to your next IT project, let’s get started. Tell us what you need and request a quote.
              </p>
            </div>

            <div className="flex flex-col items-start gap-5 lg:items-end">
              <div className="flex items-center gap-2" aria-hidden>
                {[Laptop, Wrench, Network, ShieldCheck].map((Icon, index) => (
                  <span
                    key={index}
                    className="grid h-10 w-10 place-items-center rounded-lg border border-[#80c1ff]/25 bg-[#0075ed]/15 text-[#a4d3ff]"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                ))}
              </div>

              <Button
                asChild
                size="lg"
                className="min-h-14 bg-[#0075ed] px-7 text-base text-white shadow-lg shadow-black/10 hover:bg-[#0064cd]"
              >
                <Link href="/contact">
                  Request a Quote
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
</>
  );
}
