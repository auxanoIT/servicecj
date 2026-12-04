import { Phone } from "lucide-react";
import Link from "next/link";

import { BusinessNavigation } from "@/components/site/business-navigation";
import { ServiceSearch } from "@/components/site/service-search";
import { SiteLogo } from "@/components/site/site-logo";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="container-page flex min-h-[92px] flex-wrap items-center justify-between gap-4 py-3 lg:flex-nowrap">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Service Centre home">
          <SiteLogo priority />
        </Link>

        <a
          href="tel:+2348064600743"
          className="hidden shrink-0 items-center gap-3 text-sm font-medium xl:flex"
        >
          <Phone className="h-8 w-8" aria-hidden />
          <span className="leading-tight">
            <span className="block text-xs text-muted-foreground">Speak to our team</span>
            <span className="block text-base font-semibold">0806 460 0743</span>
          </span>
        </a>

        <div className="order-3 w-full lg:order-none lg:flex lg:flex-1 lg:justify-center">
          <ServiceSearch />
        </div>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <Button asChild>
            <Link href="/contact">Request a Quote</Link>
          </Button>
        </div>

        <BusinessNavigation mobile />
      </div>
      <BusinessNavigation />
    </header>
  );
}
