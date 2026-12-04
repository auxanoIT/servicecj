import { serviceGroups } from "./business";

const presentation: Record<string, { text: string; image: string; alt: string; tone: "blue" | "lavender" | "ice" }> = {
  "equipment-supply": {
    text: "New and pre-owned computers, chosen around your needs.",
    image: "/images/hero-services/sales-v1.webp", alt: "Silver laptop and desktop monitor with blue screens", tone: "blue",
  },
  "repairs-maintenance": {
    text: "Diagnosis, repairs and compatible upgrades.",
    image: "/images/hero-services/repairs-v1.webp", alt: "Technician repairing the hardware inside an open laptop", tone: "lavender",
  },
  "upgrades-maintenance": {
    text: "Planned care for your computers and IT equipment.",
    image: "/images/hero-services/maintenance-v1.webp", alt: "Technician inspecting components inside a desktop computer", tone: "lavender",
  },
  "printer-copier-support": {
    text: "Help with printer faults, setup and maintenance.",
    image: "/images/hero-services/printers-v1.webp", alt: "Office multifunction printer and copier", tone: "blue",
  },
  "network-infrastructure": {
    text: "Cabling, Wi-Fi and connections for your space.",
    image: "/images/hero-services/networking-v1.webp", alt: "Network rack with switches and neatly connected blue Ethernet cables", tone: "lavender",
  },
  "cctv-security": {
    text: "Discuss surveillance requirements for your property.",
    image: "/images/hero-services/security-v1.webp", alt: "Dome and bullet CCTV cameras with a network video recorder", tone: "ice",
  },
  "technical-support": {
    text: "Practical guidance and help with everyday IT issues.",
    image: "/images/promos/service-centre-consultation-v1.webp", alt: "IT consultation with a customer at a laptop", tone: "lavender",
  },
};

export const serviceDirectoryCards = serviceGroups.map(group => ({
  slug: group.slug, title: group.title, href: `/services/${group.slug}`, ...presentation[group.slug],
}));

export const servicesDirectoryHero = {
  image: "/images/services/services-directory-hero-v1.webp",
  alt: "Laptop, desktop monitor, printer, Wi-Fi router and CCTV cameras arranged on a pale blue platform",
};

export const servicesDirectoryFaqs = [
  { question: "Can I request more than one service?", answer: "Yes. Include the equipment, locations and support you need in one enquiry. For example, you can discuss computer supply, network setup and maintenance together. We’ll clarify the scope for each part of your request." },
  { question: "Do you help individuals as well as businesses?", answer: "Yes. We welcome enquiries from individuals, home users, businesses, schools and other organisations. Tell us what you need to do, your location and your budget or preferred timing." },
  { question: "Can you work with equipment I already own?", answer: "Yes, subject to its condition, compatibility and the support available for the model. Share the make, model and any symptoms or error messages. A diagnosis or assessment may be needed before the scope and price can be confirmed." },
  { question: "What should I include in my quote request?", answer: "Tell us which service you need, your location and preferred timeline. For purchases, include quantities, intended use, specifications and budget. For repairs or support, include device models, symptoms and any relevant details about your current setup." },
];
