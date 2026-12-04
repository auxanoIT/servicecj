import { serviceOverviews } from "../data/service-overviews";
import { subserviceLandings } from "../data/subservice-landings";
import { industryLandings } from "../data/industry-landings";
import { servicesDirectoryHero } from "../data/services-directory";
import { resourceHeroImage } from "../data/resources";

export type SearchPage = { path: string; images: string[]; title?: string; description?: string; lastModified?: string };
function localImages(values: (string | undefined)[]) { return [...new Set(values.filter((value): value is string => !!value && (value.startsWith("/images/") || value.startsWith("/brand/"))))]; }
export const staticSearchPages: SearchPage[] = [
  { path: "/", images: localImages(["/images/hero-services/sales-v1.webp", "/images/hero-services/repairs-v1.webp", "/images/hero-services/maintenance-v1.webp", "/images/hero-services/printers-v1.webp", "/images/hero-services/networking-v1.webp", "/images/hero-services/security-v1.webp", "/images/hero-services/consultancy-v1.webp", "/images/promos/service-centre-consultation-v1.webp"]) },
  { path: "/services", images: localImages([servicesDirectoryHero.image, ...serviceOverviews.map(page => page.categories[0]?.image)]) },
  { path: "/industries", images: localImages(industryLandings.map(page => page.solutions.image)) },
  { path: "/contact", images: ["/images/contact/service-adviser-v1.webp"] },
  { path: "/faq", images: [] }, { path: "/privacy-policy", images: [] },
  { path: "/resources", images: [resourceHeroImage] }, { path: "/resources/insights", images: [resourceHeroImage] },
  ...serviceOverviews.map(page => ({ path: `/services/${page.slug}`, title: page.seoTitle, description: page.description, images: localImages([page.hero.image, page.guidance.image, page.quote.image, ...page.categories.map(item => item.image), ...page.comparison.items.map(item => item.image), ...page.process.items.map(item => item.image)]) })),
  ...subserviceLandings.map(page => ({ path: `/services/${page.groupSlug}/${page.slug}`, title: `${page.title} | Service Centre NG`, description: page.description, images: localImages([page.photo.image, page.image, ...(page.slug === "laptops-desktops" ? ["/images/promos/service-centre-consultation-v1.webp", "/images/who-we-serve/individuals-home-v2.webp", "/images/who-we-serve/businesses-v1.webp", "/images/computer-sales/creative-v1.webp"] : []), ...subserviceLandings.filter(item => item.groupSlug === page.groupSlug && item.slug !== page.slug).map(item => item.image)]) })),
  ...industryLandings.map(page => ({ path: `/industries/${page.slug}`, title: `${page.title} | Service Centre NG`, description: page.description, images: localImages([page.hero.image, page.hero.mobileImage, page.solutions.image, ...page.scenarios.items.map(item => item.image), ...page.insights.previews.map(item => item.image)]) })),
];
staticSearchPages[0].images = localImages([
  ...staticSearchPages[0].images,
  ...["laptop", "desktop", "keyboard", "mouse", "repair", "parts", "charger-hub"].map(name => `/images/showcase/${name}-v1.webp`),
  ...["choosing", "support", "maintenance", "printers", "networking", "security", "consultancy"].map(name => `/images/why-choose-us/${name}-v1.webp`),
  ...industryLandings.map(page => page.solutions.image),
]);
