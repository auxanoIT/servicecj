import { serviceGroups } from "./business";
import { getServiceOverview } from "./service-overviews";
import { subserviceArtwork } from "./subservice-artwork";

// Each brief defines the outcome and the details needed to scope this particular service.
const briefs: Record<string, [string, string, string]> = {
  "laptops-desktops": ["Your next computer. Chosen around you.", "Your software, budget, quantity and preferred device.", "Available models, specifications, condition and warranty options."],
  "accessories-storage": ["The little things. A better working day.", "The device you use, the accessories you need and your connection types.", "Compatible peripherals, storage capacity, ports and power requirements."],
  "networking-equipment": ["The right equipment. A connected workplace.", "Your existing network, equipment list and the capacity you need.", "Suitable routers, switches, storage and related IT equipment."],
  "bulk-equipment-supply": ["Equip your team. Plan your next project.", "Your quantity, specifications, location and your supply requirements.", "Availability, equipment condition, duration where applicable and delivery terms."],
  "laptop-desktop-repairs": ["Computer trouble? Let’s find the next step.", "Your exact device model, symptoms and when the fault started.", "Diagnosis, repair options, parts availability and expected timing."],
  "computer-upgrades": ["More room. More from your computer.", "Your device model, current RAM and storage, and the applications you use.", "Compatible memory and storage options, installation and any data-transfer requirements."],
  "system-optimisation": ["A smoother working day starts here.", "Your operating system, affected applications and performance concerns.", "Software configuration, system optimisation and appropriate installation options."],
  "preventive-maintenance": ["Care today. A better-prepared tomorrow.", "Your equipment list, current condition and preferred servicing schedule.", "Inspection and servicing tasks, visit frequency and agreed equipment coverage."],
  "corrective-maintenance": ["A fault to address. A plan to move forward.", "The affected equipment, symptoms and impact on your operations.", "Assessment, proposed corrective work and any replacement-part requirements."],
  "maintenance-arrangements": ["Ongoing care for the technology you rely on.", "Your organisation’s equipment, sites, working hours and support priorities.", "Covered equipment, scheduled visits, exclusions and individually agreed service levels."],
  "hardware-maintenance": ["Give your computers the care they need.", "Your laptop and desktop models, quantities and maintenance concerns.", "Hardware inspection, servicing and any faults needing separate corrective work."],
  "server-network-maintenance": ["Care for the systems behind your team.", "Your server and network inventory, configuration and current concerns.", "Maintenance scope, access arrangements, service windows and required follow-up."],
  "installation-relocation": ["A new workspace. An organised technology move.", "Your equipment inventory, both locations and moving timeline.", "Disconnection, movement, reconnection and workstation setup responsibilities."],
  "printers": ["Printing equipment that fits your workload.", "Your printing volume, colour requirements, connectivity and budget.", "Available printer options, specifications and installation requirements."],
  "printer-repairs": ["Printing problems? Let’s work through them.", "Your printer or copier model, error messages and output problems.", "Diagnostics, servicing and whether specialised repair referral is required."],
  "printer-setup": ["Connect your printer. Get on with your day.", "Your printer model, operating systems and wired or wireless connection.", "Installation, configuration and connectivity troubleshooting for your setup."],
  "network-setup": ["Build connections around your business.", "Your premises, users, devices and connectivity requirements.", "Network design, equipment, installation and configuration scope."],
  "structured-cabling": ["Organised cabling. A clearer connection.", "Your floor layout, connection points and current cabling arrangement.", "Cable routes, connection points, installation requirements and testing scope."],
  "wireless-networks": ["Wi-Fi planned for the way you work.", "Your space, user numbers, coverage gaps and existing equipment.", "Access point placement, configuration and coverage requirements."],
  "router-switch-configuration": ["Get your network equipment working together.", "Your router and switch models, network layout and configuration goals.", "Device configuration, connectivity and agreed network settings."],
  "firewall-configuration": ["A considered approach to network protection.", "Your firewall model, network environment and access requirements.", "Installation, configuration and agreed access policies; no system can eliminate every risk."],
  "servers-storage": ["Set up your server around your operations.", "Your applications, user requirements and existing infrastructure.", "Server installation, configuration and agreed integration requirements."],
  "data-storage": ["Make room for what your business needs.", "Your capacity, access, performance and existing storage requirements.", "Suitable storage devices and configuration, with backup requirements discussed separately."],
  "network-maintenance": ["Find the issue. Restore the connection.", "Affected devices, connection symptoms and recent network changes.", "Troubleshooting, equipment assessment and agreed maintenance work."],
  "camera-installation": ["Plan a clearer view of your property.", "Your property layout, location and areas you want to monitor.", "Proposed camera positions, equipment and installation scope, subject to confirmation."],
  "ip-surveillance": ["Connected surveillance. Planned around your site.", "Your camera requirements, network setup and recording needs.", "Proposed IP camera, recording and connectivity arrangements, subject to confirmation."],
  "residential-cctv": ["A clearer view of the place you call home.", "Your home layout, access points and surveillance priorities.", "Proposed residential camera coverage and installation arrangements, subject to confirmation."],
  "commercial-cctv": ["Visibility for the spaces your business uses.", "Your site layout, operating hours and monitoring requirements.", "Proposed commercial camera coverage, recording and access arrangements, subject to confirmation."],
  "remote-monitoring": ["Discuss a view beyond your premises.", "Your existing camera system, internet connection and remote-viewing requirements.", "Proposed remote viewing and access options; live staffed monitoring is not assumed."],
  "cctv-maintenance": ["Get more clarity from your existing system.", "Your CCTV models, recording setup and current faults or upgrade needs.", "Proposed maintenance, compatibility and upgrade options, subject to confirmation."],
  "it-consultancy": ["Clearer advice. A more informed IT decision.", "Your business goals, current technology and decisions you need help with.", "Priorities, suitable options and the agreed advisory deliverables."],
  "corporate-support": ["Practical IT help for your working day.", "Your team size, equipment, sites and recurring technical issues.", "Hardware, software and infrastructure support within an agreed scope."],
  "remote-onsite-support": ["Technical help where your team works.", "Your premises, affected equipment and issue or installation requirements.", "Visit availability, site access, proposed work and any additional equipment."],
  "remote-support": ["A practical next step, wherever you work.", "Your device, operating system and a description of the issue—never passwords.", "Whether remote assistance is appropriate and the access you approve for the session."],
  "software-support": ["Get your software ready for the work ahead.", "Your software, operating system, device specifications and valid licence details.", "Compatibility, installation, configuration and troubleshooting requirements."],
  "data-recovery-backup": ["Important files. A practical next step.", "Your device or storage type, what happened and the files you need. Do not send private files or passwords in your enquiry.", "Assessment, feasible recovery options and suitable backup arrangements. Recovery depends on the condition of the storage device and cannot be guaranteed."],
  "infrastructure-assessment": ["Understand your setup. Plan what comes next.", "Your equipment, network environment and operational concerns.", "An agreed assessment scope, findings and practical recommendations."],
  "managed-support": ["Support shaped around your organisation.", "Your sites, systems, working hours and ongoing support needs.", "Coverage, responsibilities, escalation arrangements and individually agreed service levels."],
  "troubleshooting": ["Something’s not right. Let’s investigate.", "Your symptoms, error messages and recent changes. Do not send passwords or sensitive files.", "Assessment, troubleshooting and appropriate next steps for software or malware issues."],
};

export const subserviceLandings = serviceGroups.flatMap(group => group.items.map(item => {
  const overview = getServiceOverview(group.slug)!;
  const brief = briefs[item.slug];
  if (!brief) throw new Error(`Missing landing-page brief: ${group.slug}/${item.slug}`);
  const artwork = subserviceArtwork[`${group.slug}/${item.slug}`];
  if (!artwork) throw new Error(`Missing artwork: ${group.slug}/${item.slug}`);
  const provisional = group.slug === "cctv-security";
  return {
    groupSlug: group.slug, groupTitle: group.title, slug: item.slug, title: item.title,
    headline: brief[0], description: item.text, requirements: brief[1], scope: brief[2],
    overview, image: artwork.image, imageAlt: artwork.alt,
    photo: artwork, provisional,
    faqs: [
      { question: `What should I share about ${item.title.toLowerCase()}?`, answer: brief[1] },
      { question: "What will my quotation cover?", answer: `${brief[2]} Our team will confirm availability, the proposed scope, any assessment charges and costs before you approve.` },
      ...(item.slug === "data-recovery-backup" ? [
        { question: "Can lost files always be recovered?", answer: "Recovery depends on what happened, the storage device’s condition and whether the data remains accessible. An assessment is needed before options, costs or timing can be confirmed; successful recovery cannot be guaranteed." },
        { question: "Can you help set up backups?", answer: "Yes. Tell us which devices and files you need to protect, where you want to keep backups and how often the files change. We’ll discuss suitable backup arrangements and the agreed setup scope." },
        { question: "Should I upload my files with the enquiry?", answer: "No. Describe the device and issue without sending passwords or private files. Our team will explain any access or equipment arrangements needed for an assessment." },
      ] : overview.faq.items.slice(0, 3)),
    ],
  };
}));

export function getSubserviceLanding(group: string, slug: string) {
  return subserviceLandings.find(item => item.groupSlug === group && item.slug === slug);
}
