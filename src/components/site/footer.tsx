import { MapPin } from "lucide-react";
import Link from "next/link";

import { SiteLogo } from "@/components/site/site-logo";

const footerSections = [
 { title: "Our services", links: [
 { href: "/services/equipment-supply", label: "Laptop & desktop sales" },
 { href: "/services/repairs-maintenance", label: "Computer repairs & upgrades" },
 { href: "/services/upgrades-maintenance", label: "IT equipment maintenance" },
 { href: "/services/printer-copier-support", label: "Printer & copier support" },
 { href: "/services/network-infrastructure", label: "Networking & IT infrastructure" },
 { href: "/services/cctv-security", label: "CCTV & security solutions" },
 { href: "/services/technical-support", label: "IT consultancy & support" },
 ] },
 { title: "Company", links: [{ href: "/industries", label: "Who we serve" }, { href: "/contact", label: "Contact our team" }] },
 { title: "Resources", links: [{ href: "/resources/insights", label: "Insights & guides" }, { href: "/faq", label: "FAQs" }, { href: "/privacy-policy", label: "Privacy policy" }] },
];

export function SiteFooter() {
  return (
    <footer id="site-footer" className="border-t bg-card">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[1.4fr_2fr]">
        <div>
          <Link href="/" className="inline-flex" aria-label="Service Centre home">
            <SiteLogo variant="full" />
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            Laptops, computer repairs and IT support for individuals, businesses and organisations. Reliable solutions. Professional support.
          </p>
          <address className="mt-5 flex max-w-md items-start gap-3 text-sm not-italic leading-6 text-muted-foreground">
            <MapPin
              className="mt-0.5 h-5 w-5 shrink-0 text-primary"
              aria-hidden
            />
            <span>
              Plot 131, Block B, 2nd Floor, Suite 17, Alausa Shopping Mall, Obafemi Awolowo Way,
              Ikeja, Lagos, Nigeria.
            </span>
          </address>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {footerSections.map((section) => (
            <div key={section.title}>
              <p className="text-sm font-semibold">{section.title}</p>
              <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t py-4">
        <div className="container-page flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            &copy; {new Date().getFullYear()} Service Centre NG Limited. All rights reserved.
          </span>
          <span>servicecentre.ng</span>
        </div>
      </div>
    </footer>
  );
}
