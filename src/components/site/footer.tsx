import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { SiteLogo } from "@/components/site/site-logo";
import { BusinessHours } from "@/components/site/business-hours";
import { serviceGroups } from "@/data/business";

const footerSections = [
 { title: "Our services", links: serviceGroups.map(service => ({ href: `/services/${service.slug}`, label: service.title })) },
 { title: "Service Centre", links: [{ href: "/", label: "Home" }, { href: "/services", label: "All services" }, { href: "/industries", label: "Who we serve" }, { href: "/contact", label: "Request a quote" }] },
 { title: "Resources", links: [{ href: "/resources", label: "Resource centre" }, { href: "/resources/insights", label: "Insights & guides" }, { href: "/faq", label: "Frequently asked questions" }] },
];

export function SiteFooter() {
  return (
    <footer id="site-footer" className="border-t border-[#d6e2ef] bg-white text-[#08234a] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#006cdb]">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[1.4fr_2fr]">
        <div>
          <Link href="/" className="inline-flex" aria-label="Service Centre home">
            <SiteLogo />
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            Computers for your next step. Repairs and practical IT support for your home, team or workspace.
          </p>
          <address className="mt-5 flex max-w-md items-start gap-3 text-sm not-italic leading-6 text-muted-foreground">
            <MapPin
              className="mt-0.5 h-5 w-5 shrink-0 text-[#006cdb]"
              aria-hidden
            />
            <span>
              Plot 131, Block B, 2nd Floor, Suite 17, Alausa Shopping Mall, Obafemi Awolowo Way,
              Ikeja, Lagos, Nigeria.
            </span>
          </address>
          <div className="mt-4 grid gap-3 text-sm text-[#41536c]">
            <div className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#006cdb]" aria-hidden /><div className="flex flex-wrap gap-x-4 gap-y-2"><a href="tel:+2348064600743" className="hover:text-[#006cdb] hover:underline">0806 460 0743</a><a href="tel:+2348036269542" className="hover:text-[#006cdb] hover:underline">0803 626 9542</a></div></div>
            <a href="mailto:info@servicecentre.com.ng" className="flex w-fit items-center gap-3 break-all hover:text-[#006cdb] hover:underline"><Mail className="h-5 w-5 shrink-0 text-[#006cdb]" aria-hidden />info@servicecentre.com.ng</a>
            <BusinessHours />
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {footerSections.map((section) => (
            <nav key={section.title} aria-label={`Footer: ${section.title}`}>
              <h2 className="text-sm font-semibold">{section.title}</h2>
              <ul className="mt-3 grid gap-2 text-sm text-[#41536c]">
                {section.links.map((link) => (
                  <li key={link.href}><Link
                    href={link.href}
                    className="inline-block py-1 hover:text-[#006cdb] hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t py-4">
        <div className="container-page flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            &copy; {new Date().getFullYear()} Service Centre NG Limited. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2"><Link href="/privacy-policy" className="hover:text-[#006cdb] hover:underline">Privacy policy</Link><Link href="/" className="hover:text-[#006cdb] hover:underline">servicecentre.com.ng</Link></div>
        </div>
      </div>
    </footer>
  );
}
