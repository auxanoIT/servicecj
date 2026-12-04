import { ClipboardList, Wrench, Settings, Network, ShieldCheck, Building2, Printer, MessageCircle, Search, CheckCircle2 } from "lucide-react";
import { serviceGroups } from "./business";
import { equipmentSalesOverview } from "./equipment-sales-overview";
import type { ServiceOverviewContent } from "./service-overview-types";
import type { GuideQuestion } from "./quote-guide";

type ServiceSeed = {
  slug: string; headline: string[]; description: string; photo: string; cutout: string;
  guidanceTitle: string; guidance: [string, string][]; guidanceText: string;
  comparisonTitle: string; comparisonIntro: string; arrangements: [string, string][];
  questions: GuideQuestion[]; quoteHeading: string; processTitle: string; steps: [string, string][];
  faqs: [string, string][]; closing: string; provisional?: boolean;
};
const q = (id: string, label: string, options: string[]): GuideQuestion => ({ id, label, options });

const seeds: ServiceSeed[] = [
  {
    slug: "repairs-maintenance", headline: ["Less frustration.", "More from your computer."],
    description: "Computer repairs and compatible upgrades for the faults, slowdowns and software issues getting in your way.", photo: "support", cutout: "repairs",
    guidanceTitle: "Start with what’s happening.", guidance: [
      ["Something has stopped working", "Describe the fault, any error message and when the problem started."],
      ["Your computer feels slow", "Tell us which tasks or applications are affected, so we can discuss diagnosis and suitable options."],
      ["You need more capacity", "Share your device model and the memory or storage upgrade you’re considering."],
    ], guidanceText: "We’ll assess the requirement and explain the proposed work and quote before you decide.",
    comparisonTitle: "A repair or an upgrade?", comparisonIntro: "The right next step depends on the device and what you need from it.", arrangements: [
      ["Repair a fault", "Start with diagnosis. The appropriate repair depends on the issue, device condition and available parts."],
      ["Improve performance", "Discuss compatible RAM, storage or software improvements. Suitability is confirmed for your model."],
    ], questions: [q("device", "Which computer needs attention?", ["Laptop", "Desktop", "Several computers", "Not sure"]), q("issue", "What’s the main issue?", ["Won’t turn on", "Slow performance", "Screen or physical damage", "Software or error messages", "RAM or storage upgrade", "Something else / not sure"])],
    quoteHeading: "Tell us about your computer.", processTitle: "From a fault to a clear next step.", steps: [
      ["Describe the issue", "Share your device model, symptoms and location."], ["Review the assessment", "Discuss the diagnosis, proposed work and quotation."], ["Agree the work", "Confirm parts, timing and arrangements before repairs begin."],
    ], faqs: [
      ["Can you repair my laptop or desktop model?", "Share the brand, exact model and fault. We’ll confirm whether we can assess it and discuss parts availability where relevant."],
      ["Can you quote without seeing the computer?", "Your description helps us understand the issue, but a diagnosis may be needed to confirm the work and price. Ask about any assessment charges before proceeding."],
      ["How long will a repair take?", "Timing depends on diagnosis, the work involved and any replacement parts. Our team will discuss the expected timing for your particular repair."],
      ["Will a RAM or SSD upgrade work with my computer?", "Compatibility varies by model. Send your device details and current specifications so we can confirm suitable upgrade options."],
      ["What should I do before bringing my device?", "Back up important files if you can, note the symptoms and contact our team about what to bring. Mention any data concerns before work is agreed."],
    ], closing: "Let’s work out what your computer needs.",
  },
  {
    slug: "upgrades-maintenance", headline: ["Care for your equipment.", "Plan for the working day."],
    description: "IT equipment maintenance for computers, servers and network hardware, with one-off servicing and corporate arrangements.", photo: "maintenance", cutout: "maintenance",
    guidanceTitle: "Plan the care your setup needs.", guidance: [
      ["Prevent avoidable problems", "Discuss scheduled inspections and servicing for equipment that is currently in use."],
      ["Address an existing fault", "Tell us which equipment is affected and how the issue is disrupting your work."],
      ["Maintain a whole workplace", "Bring your equipment list and discuss a contract shaped around your operations."],
    ], guidanceText: "Maintenance scope and schedules are agreed around your equipment, its condition and your working requirements.",
    comparisonTitle: "One-off servicing or ongoing care?", comparisonIntro: "Choose an arrangement around the equipment you manage.", arrangements: [
      ["A specific maintenance visit", "Discuss servicing, corrective work or equipment relocation for an agreed requirement."],
      ["A maintenance contract", "Discuss a recurring plan. Equipment coverage, visit frequency and service levels are agreed individually."],
    ], questions: [q("equipment", "Which equipment needs maintenance?", ["Computers", "Servers", "Network equipment", "A mix of equipment", "Not sure"]), q("arrangement", "What kind of help do you need?", ["Preventive servicing", "Correct an existing issue", "A maintenance contract", "Equipment relocation", "Advice first"])],
    quoteHeading: "Let’s plan your maintenance.", processTitle: "From your equipment list to a maintenance plan.", steps: [
      ["Share your setup", "Tell us the equipment, location and current concerns."], ["Agree the scope", "Review proposed servicing, schedule and pricing."], ["Arrange the work", "Confirm access, timing and any operational requirements."],
    ], faqs: [
      ["Which IT equipment can you maintain?", "We discuss maintenance for computers, servers and network equipment. Share your equipment list so we can confirm the applicable scope."],
      ["Do you offer corporate maintenance contracts?", "Yes. Monthly, quarterly or annual arrangements can be discussed. Coverage, visit frequency and service levels are agreed for your organisation."],
      ["Are replacement parts included?", "Parts and consumables depend on the agreed scope. Confirm what is included and how additional work or parts will be quoted before approving an arrangement."],
      ["Can maintenance be scheduled around our working hours?", "Share your operating hours and preferred schedule. We’ll discuss the available arrangements and any access requirements."],
      ["Can you help with an office equipment move?", "We can discuss disconnection, relocation, reconnection and workstation setup. Share the equipment list, both locations and your timeline so the scope can be confirmed."],
    ], closing: "Give your equipment a plan for the days ahead.",
  },
  {
    slug: "printer-copier-support", headline: ["Less printing trouble.", "More getting things done."],
    description: "Printer and copier support for setup, connection problems, diagnostics and servicing. Specialised repairs are referred where necessary.", photo: "printers", cutout: "printers",
    guidanceTitle: "Tell us where printing gets stuck.", guidance: [
      ["A new printer to set up", "Share your printer model, computers and whether you need a wired or network connection."],
      ["A connection or software issue", "Describe how the printer is connected and any message shown on the device or computer."],
      ["A fault or servicing need", "Tell us about jams, output problems or other symptoms so we can discuss assessment."],
    ], guidanceText: "The printer model and symptoms help us confirm the support available and whether specialist attention is needed.",
    comparisonTitle: "Getting connected or getting it working?", comparisonIntro: "Different printing problems need different starting points.", arrangements: [
      ["Setup & connectivity", "Installation, configuration and connection troubleshooting for your devices and network."],
      ["Servicing & fault assessment", "Discuss diagnostics and maintenance. Specialised repairs may need referral."],
    ], questions: [q("equipment", "What equipment needs support?", ["Printer", "Copier", "Multifunction device", "Several devices", "Not sure"]), q("issue", "What do you need help with?", ["Initial setup", "Connection problems", "Paper jams or output issues", "Servicing or maintenance", "Equipment supply enquiry", "Something else / not sure"])],
    quoteHeading: "Let’s get the printing details.", processTitle: "From the error message to a practical next step.", steps: [
      ["Share the model & issue", "Include the symptoms, connection type and location."], ["Review support options", "Discuss assessment, servicing or referral if needed."], ["Arrange assistance", "Confirm the work, price and practical arrangements."],
    ], faqs: [
      ["What details should I send about my printer?", "Send the brand, model, symptoms and any error code. Tell us how it connects to your computer or network."],
      ["Can you help a printer connect to our office network?", "We can discuss installation, configuration and connection troubleshooting. Available options depend on the device and network setup."],
      ["Do you handle every type of printer repair?", "We provide diagnostics, troubleshooting and servicing, with specialised repairs referred where necessary. We’ll explain the appropriate next step after reviewing your requirement."],
      ["Can you service several office printers?", "Share a list of models, locations and issues. We’ll confirm the scope and discuss a suitable maintenance arrangement."],
      ["Can you help us choose a printer?", "Yes. Tell us what you print, how many people will use it and your budget. We’ll discuss available equipment and relevant setup requirements."],
    ], closing: "Tell us what’s holding up your printing.",
  },
  {
    slug: "network-infrastructure", headline: ["Connect your people.", "Build around your work."],
    description: "Networking and IT infrastructure for workplace connectivity, from structured cabling and Wi-Fi to servers and troubleshooting.", photo: "networking", cutout: "networking",
    guidanceTitle: "Start with the way your team connects.", guidance: [
      ["A new office or location", "Discuss your floor layout, workstations and the equipment you need to connect."],
      ["An unreliable connection", "Describe the affected areas, devices and when the connection problems occur."],
      ["A growing infrastructure", "Plan routers, switches, firewalls, servers and storage around your requirements."],
    ], guidanceText: "Share your setup and priorities. An assessment may be needed before we confirm the design, equipment and quotation.",
    comparisonTitle: "A new setup or an existing network?", comparisonIntro: "We’ll shape the scope around where you’re starting.", arrangements: [
      ["Design & installation", "Discuss cabling, wireless coverage and equipment configuration for a new or expanded workspace."],
      ["Troubleshooting & maintenance", "Assess connectivity issues and review the network equipment already in place."],
    ], questions: [q("scope", "What is your networking requirement?", ["New network installation", "Structured cabling", "Wi-Fi setup or coverage", "Router, switch or firewall setup", "Servers or storage", "Troubleshooting / not sure"]), q("size", "How many people or workstations are involved?", ["1–5", "6–20", "21–50", "More than 50", "Not sure yet"])],
    quoteHeading: "Tell us about your network.", processTitle: "From your workspace to a connected setup.", steps: [
      ["Describe your requirements", "Share the location, devices and connectivity goals."], ["Review the proposed scope", "Discuss assessment, design, equipment and pricing."], ["Plan implementation", "Agree the work, access and schedule with our team."],
    ], faqs: [
      ["Can you work on an existing network?", "Yes. Share the setup, equipment and issues you’re experiencing. We’ll discuss troubleshooting, maintenance or configuration requirements."],
      ["Will you need to assess our premises?", "Some requirements need a site assessment to understand layout, cabling and equipment. Our team will confirm what is needed before a final scope is agreed."],
      ["Do you provide internet subscriptions?", "This service covers network design, installation, configuration and support. Discuss any internet-provider or subscription requirements separately so the responsibilities are clear."],
      ["Can you configure servers and storage?", "Server installation, configuration and data storage are part of our service scope. Share your requirements and existing equipment so we can discuss a suitable approach."],
      ["How are equipment and installation costs quoted?", "Costs depend on the agreed design, equipment, site conditions and work involved. We’ll discuss the proposed scope and quote before implementation."],
    ], closing: "Let’s plan the connections your team needs.",
  },
  {
    slug: "cctv-security", headline: ["A clearer view.", "A considered setup."],
    description: "Discuss CCTV and surveillance requirements for your home or workplace. Available services and installation scope are confirmed for each enquiry.", photo: "security", cutout: "security", provisional: true,
    guidanceTitle: "Begin with what you need to see.", guidance: [
      ["Your property & coverage", "Share the property type and the areas you want to discuss for camera coverage."],
      ["Your existing system", "Tell us about cameras or recording equipment already installed and any current problems."],
      ["Viewing & maintenance needs", "Discuss how you want to access footage and any ongoing servicing requirements."],
    ], guidanceText: "Detailed CCTV subservices remain subject to confirmation. Our team will confirm availability, suitability and scope before any work is agreed.",
    comparisonTitle: "A new system or a system review?", comparisonIntro: "Tell us what is already in place and what you want to achieve.", arrangements: [
      ["Discuss a new installation", "Share the property layout, areas of interest and budget. Installation availability and scope are confirmed individually."],
      ["Discuss existing equipment", "Ask about fault assessment, maintenance or upgrades. Compatibility and the support available must be confirmed."],
    ], questions: [q("property", "What type of property is involved?", ["Home", "Office", "Shop or commercial property", "Estate or multiple buildings", "Other / not sure"]), q("requirement", "What would you like to discuss?", ["A new CCTV system", "Existing camera problems", "Maintenance or upgrades", "Remote viewing requirements", "Advice first"])],
    quoteHeading: "Let’s understand your security requirements.", processTitle: "From your enquiry to a confirmed scope.", steps: [
      ["Share your requirements", "Describe the property, equipment and coverage needs."], ["Confirm availability & scope", "Discuss assessment, suitability and the proposed quotation."], ["Agree the next step", "Proceed only once the service and arrangements are confirmed."],
    ], faqs: [
      ["Are all the listed CCTV subservices available?", "The detailed CCTV subservices are proposed and subject to confirmation. Contact our team to confirm availability and the scope for your property."],
      ["What should I include in an installation enquiry?", "Share the property type, location, areas you want covered, any existing equipment and your budget or timeline. A site assessment may be needed."],
      ["Can I view cameras remotely?", "Tell us your remote-viewing requirements. We’ll confirm whether the proposed or existing equipment, connectivity and agreed service can support them."],
      ["Can you work with cameras I already own?", "Send the makes, models and a description of the current setup. Compatibility and available support need to be confirmed before work is agreed."],
      ["How much will a CCTV system cost?", "A quote depends on the confirmed scope, equipment, coverage and installation requirements. Our team will discuss these details before you decide."],
    ], closing: "Start with your property. Let’s discuss the options.",
  },
  {
    slug: "technical-support", headline: ["Clear IT advice.", "A practical way forward."],
    description: "IT consultancy and technical support for everyday issues, software setup and bigger decisions about your technology.", photo: "consultancy", cutout: "consultancy",
    guidanceTitle: "Bring the issue. Or the bigger question.", guidance: [
      ["An everyday technical problem", "Tell us what isn’t working, who is affected and what you have already tried."],
      ["A technology decision", "Discuss your existing systems, priorities and the changes you’re considering."],
      ["Support for your organisation", "Explore an arrangement covering the assistance your team needs."],
    ], guidanceText: "We’ll help define the requirement and discuss a suitable scope, whether you need a specific task or ongoing assistance.",
    comparisonTitle: "A specific task or ongoing support?", comparisonIntro: "Agree the assistance that fits your requirements.", arrangements: [
      ["Help with a defined issue", "Discuss software installation, troubleshooting or an infrastructure assessment for a specific requirement."],
      ["Support for your team", "Discuss corporate or managed IT support. Coverage, availability and service levels are agreed individually."],
    ], questions: [q("help", "What do you need support with?", ["Software installation or setup", "Troubleshooting", "IT consultancy", "Infrastructure assessment", "Managed or corporate support", "Not sure yet"]), q("format", "How would you prefer to get help?", ["Remote assistance", "On-site support", "An ongoing arrangement", "Advise me on what’s suitable"])],
    quoteHeading: "What would you like help with?", processTitle: "From your question to a practical plan.", steps: [
      ["Explain the requirement", "Tell us about the issue, systems and priorities."], ["Agree an approach", "Review the scope, support method and quotation."], ["Arrange the support", "Confirm timing, access and responsibilities before work starts."],
    ], faqs: [
      ["Can I get help remotely?", "Remote assistance is available where the issue allows it. Describe the problem so our team can discuss whether remote or on-site support is appropriate."],
      ["Do you offer on-site technical support?", "On-site assistance can be discussed according to your location and requirements. We’ll confirm availability, scope and arrangements before a visit."],
      ["Can you review our existing IT infrastructure?", "Yes. Share your systems and the concerns or decisions you’re facing. We’ll discuss an assessment scope and the information needed."],
      ["Can you provide ongoing support for our staff?", "Corporate and managed IT support arrangements can be discussed. Equipment coverage, service levels and availability are agreed for your organisation."],
      ["What should I send before asking for support?", "Include the affected device or software, a description of the issue, any error message and your location. Avoid sending passwords or other account credentials in your enquiry."],
    ], closing: "Let’s make your next IT decision clearer.",
  },
];

const guidanceIcons = [Search, Settings, Building2];
const serviceIcons = [Wrench, Settings, Printer, Network, ShieldCheck, MessageCircle];
// Explicit selections take priority over the service's general illustration.
// Do not infer artwork from words such as "storage": device upgrades are not network racks.
const subserviceImages: Record<string, { image: string; alt: string }> = {
  "repairs-maintenance/laptop-desktop-repairs": { image: "/images/hero-services/repairs-v1.webp", alt: "Technician repairing a laptop" },
  "repairs-maintenance/computer-upgrades": { image: "/images/subservices/ram-ssd-v1.webp", alt: "Laptop RAM modules, a SATA SSD and an M.2 SSD for memory and storage upgrades" },
  "repairs-maintenance/system-optimisation": { image: "/images/subservices/system-optimisation-v1.webp", alt: "Laptop showing software settings and performance controls" },
  "upgrades-maintenance/server-network-maintenance": { image: "/images/hero-services/networking-v1.webp", alt: "Network rack with switches and cabling for equipment maintenance" },
  "network-infrastructure/data-storage": { image: "/images/subservices/ram-ssd-v1.webp", alt: "Computer memory and solid-state storage components" },
  "technical-support/software-support": { image: "/images/subservices/system-optimisation-v1.webp", alt: "Laptop software settings and configuration controls" },
  "technical-support/troubleshooting": { image: "/images/subservices/system-optimisation-v1.webp", alt: "Laptop illustrating system settings and performance troubleshooting" },
};
export const serviceOverviews: ServiceOverviewContent[] = [equipmentSalesOverview, ...seeds.map((seed, seedIndex) => {
  const group = serviceGroups.find(item => item.slug === seed.slug)!;
  const photo = `/images/why-choose-us/${seed.photo}-v1.webp`;
  const cutout = `/images/hero-services/${seed.cutout}-v1.webp`;
  return {
    slug: seed.slug, title: group.title, seoTitle: `${group.title} in Lagos | Service Centre NG`, description: seed.description,
    headline: seed.headline, hero: { image: photo, alt: `Illustration of ${group.title.toLowerCase()}` },
    benefits: seed.provisional ? ["Requirements review", "Scope confirmed individually", "Quotation before agreement"] : ["Experienced technicians", "Agreed service scope", "Practical technical support"],
    optionsTitle: "What can we help you with?", optionsIntro: seed.provisional ? "Explore the proposed CCTV services, then confirm the scope with our team." : `Explore what’s covered in ${group.title.toLowerCase()}.`,
    categories: group.items.map(item => {
      const artwork = subserviceImages[`${seed.slug}/${item.slug}`] ?? { image: cutout, alt: `Illustration of ${item.title.toLowerCase()}` };
      return { slug: item.slug, title: item.title, text: item.text, ...artwork };
    }),
    categoryIcon: serviceIcons[seedIndex],
    guidance: { image: photo, alt: `Illustration of ${group.title.toLowerCase()} requirements`, title: seed.guidanceTitle, items: seed.guidance.map(([title, text], index) => ({ icon: guidanceIcons[index], title, text })), text: seed.guidanceText, cta: "Discuss My Requirements" },
    comparison: { title: seed.comparisonTitle, intro: seed.comparisonIntro, items: seed.arrangements.map(([title, text]) => ({ title, text, image: cutout, alt: `Illustrative equipment for ${group.title.toLowerCase()}` })) },
    quote: { id: "service-enquiry", kind: seed.slug === "repairs-maintenance" ? "repair" as const : "business" as const, heading: seed.quoteHeading, description: "Share a few details. Review your request before sending it to our team.", questions: seed.questions, image: cutout },
    process: { title: seed.processTitle, intro: "A simple next step, with our team by your side.", items: seed.steps.map(([title, text], index) => ({ icon: [ClipboardList, MessageCircle, CheckCircle2][index], image: index === 0 ? "/images/buying-process/requirements-v1.webp" : cutout, title, text })) },
    faq: { title: "A little clarity before you decide.", intro: `Useful answers about ${group.title.toLowerCase()}.`, items: seed.faqs.map(([question, answer]) => ({ question, answer })) },
    closing: { title: seed.closing, text: "Tell us your requirements. We’ll discuss the options and prepare a quote." }, provisional: seed.provisional,
  };
})];

export function getServiceOverview(slug: string) {
  return serviceOverviews.find(content => content.slug === slug);
}
