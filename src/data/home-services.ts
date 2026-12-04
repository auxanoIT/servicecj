import { serviceGroups } from "./business";

const serviceCopy: Record<string, { lead: string; description: string; ctaLabel: string; imageSrc?: string; imageAlt: string }> = {
  "equipment-supply": {
    lead: "Buying for yourself or equipping a team?",
    description: "New and pre-owned laptops and desktops, computer accessories and storage devices. Individual and bulk supply for homes, offices and schools.",
    ctaLabel: "View Laptops & Desktops",
    imageAlt: "Laptops, a desktop computer and a printer in a modern workspace"
  },
  "repairs-maintenance": {
    lead: "Slow, faulty or ready for an upgrade?",
    description: "Laptop and desktop diagnostics, hardware repairs, RAM and SSD upgrades, software installation and performance improvements.",
    ctaLabel: "View Repairs & Upgrades",
    imageAlt: "Technician diagnosing and repairing a laptop"
  },
  "upgrades-maintenance": {
    lead: "Routine servicing or a maintenance contract?",
    description: "Preventive and corrective maintenance for computers, servers and network equipment, plus corporate maintenance contracts and IT equipment relocation.",
    ctaLabel: "View IT Maintenance",
    imageAlt: "Technician inspecting laptop hardware during maintenance"
  },
  "printer-copier-support": {
    lead: "Printer problems holding up your work?",
    description: "Printer and copier diagnostics, servicing, setup and connection troubleshooting. Specialised repairs are referred where necessary.",
    ctaLabel: "View Printer Support",
    imageSrc: "/images/categories/printer.webp",
    imageAlt: "Office printer ready for setup and technical support"
  },
  "network-infrastructure": {
    lead: "Setting up a network or fixing connection issues?",
    description: "Network design, structured cabling, Wi-Fi, router and switch configuration, firewalls, servers and data storage. Troubleshooting and maintenance for existing networks.",
    ctaLabel: "View Networking Solutions",
    imageAlt: "IT technician configuring equipment in a network rack"
  },
  "cctv-security": {
    lead: "Planning security for your home or workplace?",
    description: "Discuss CCTV cameras, surveillance systems and your installation or maintenance requirements. Available services and scope are confirmed before work is agreed.",
    ctaLabel: "View CCTV & Security",
    imageAlt: "CCTV cameras and surveillance equipment"
  },
  "technical-support": {
    lead: "Need a technical fix or an IT plan?",
    description: "IT consultancy, infrastructure assessments, software installation and troubleshooting. On-site, remote and managed support arrangements for your team.",
    ctaLabel: "View IT Support",
    imageSrc: "/images/services/technical-support.webp",
    imageAlt: "Technician reviewing IT infrastructure with a diagnostic tablet"
  }
};

export const homeServiceSection = {
  title: "What can we help you with?",
  description: "Select a service to see what’s covered.",
  items: serviceGroups.map((group) => ({
    id: group.slug,
    title: group.title,
    imageSrc: serviceCopy[group.slug].imageSrc ?? group.image,
    lead: serviceCopy[group.slug].lead,
    description: serviceCopy[group.slug].description,
    imageAlt: serviceCopy[group.slug].imageAlt,
    ctaLabel: serviceCopy[group.slug].ctaLabel,
    ctaHref: `/services/${group.slug}`
  }))
};
