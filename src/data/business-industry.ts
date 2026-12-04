import type { GuideQuestion } from "./quote-guide";

export const officeQuoteQuestions: GuideQuestion[] = [
  { id: "need", label: "What do you need help with?", options: ["A new office setup", "Computers for my team", "Repairs & maintenance", "Network or IT support", "More than one / not sure"] },
  { id: "team", label: "How many people need the technology?", options: ["1–5", "6–20", "21–50", "More than 50", "Not sure yet"] },
];

export const officeScenarios = [
  { title: "Set up a new workspace", need: "A new office setup", text: "Plan the equipment, connections and setup before your team moves in.", image: "/images/who-we-serve/businesses-corporate-v2.webp", alt: "Office technician helping set up a desktop workstation" },
  { title: "Equip more people", need: "Computers for my team", text: "Discuss quantities, specifications and compatibility with your existing setup.", image: "/images/industries/business-team-laptops-v1.webp", alt: "Four business laptops prepared on an office desk for a team" },
  { title: "Improve what you have", need: "Repairs & maintenance", text: "Assess recurring faults, maintenance needs and suitable upgrades.", image: "/images/industries/business-hardware-care-v1.webp", alt: "Technician inspecting an open desktop computer in an office" },
];

export const officeArticlePreviews = [
  { title: "What to include in a business computer brief", image: "/images/industries/business-team-laptops-v1.webp", alt: "Business laptops on a desk" },
  { title: "Planning Wi-Fi for your office layout", image: "/images/categories/wifi-rental.webp", alt: "Wireless router and Wi-Fi equipment" },
  { title: "A practical office IT maintenance checklist", image: "/images/industries/business-hardware-care-v1.webp", alt: "Technician inspecting a desktop computer" },
];

export const officeFaqs = [
  { question: "Can you work with our existing computers and network?", answer: "Share the models, setup and issues you’re experiencing. We’ll confirm the support and scope suitable for your equipment." },
  { question: "Can we discuss an ongoing maintenance arrangement?", answer: "Yes. Tell us about your equipment, location and working requirements. Coverage, schedules and service levels are agreed for your organisation." },
  { question: "What information do you need for a quote?", answer: "Include your team size, location, current equipment and what you need to achieve. For equipment supply, add quantities and preferred specifications. For faults, describe the symptoms and any error messages. Your budget and preferred timeline also help." },
  { question: "Can you supply computers for a new office or a growing team?", answer: "Yes. Share the number of workstations, the software your team uses and your budget. We can discuss laptops, desktops and accessories, with availability and specifications confirmed in your quote." },
  { question: "Should we upgrade our computers or replace them?", answer: "That depends on their condition, specifications and the work they need to handle. Share the models and performance issues so we can assess compatibility and discuss suitable repairs, upgrades or replacements." },
  { question: "Can you help with office Wi-Fi, cabling and printers?", answer: "Yes. Tell us about the layout, number of users, connected devices and any coverage or printing problems. We’ll discuss the network and printer support your setup needs." },
  { question: "Do you offer on-site or remote technical support?", answer: "Both can be discussed. The suitable approach depends on the fault, equipment, location and access requirements. Any visit, remote session and associated charges are agreed before the work starts." },
  { question: "What warranty and after-sales support comes with equipment?", answer: "Terms depend on the product, its condition and the agreed supply arrangement. Ask for the warranty coverage, exclusions and after-sales contact details in writing before ordering." },
  { question: "Can installation be planned around our working hours?", answer: "Share your preferred maintenance window and any access restrictions. We’ll discuss scheduling, likely disruption and what your team needs to prepare; timing is confirmed as part of the agreed scope." },
];
