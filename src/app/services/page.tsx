import { ServicesDirectory } from "@/components/site/services-directory";
import { servicesDirectoryHero } from "@/data/services-directory";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Computer Sales, Repairs & IT Services | Service Centre NG",
  description: "Find laptop and desktop sales, computer repairs, maintenance, printer support, networking, CCTV and practical IT advice. Explore services and request a quote.",
  path: "/services",
  image: servicesDirectoryHero.image,
});

export default function Services() { return <ServicesDirectory />; }
