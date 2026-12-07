export type BookingField = { id: string; label: string; type?: "text" | "number" | "select"; placeholder?: string; options?: string[] };
export const bookingServices: { id: string; label: string; prompt: string; fields: BookingField[] }[] = [
  { id: "equipment-supply", label: "Laptop & desktop sales", prompt: "What will you use the computer for? Add any preferred specifications or accessories.", fields: [
    { id: "device", label: "What would you like to buy?", type: "select", options: ["Laptop", "Desktop", "Both", "Accessories / other equipment", "Help me choose"] },
    { id: "condition", label: "Condition preference", type: "select", options: ["New", "Pre-owned", "Open to either", "I’d like advice"] },
    { id: "quantity", label: "Quantity", type: "number", placeholder: "e.g. 1" },
    { id: "budget", label: "Budget per computer (optional)", placeholder: "e.g. ₦500,000 or help me decide" },
  ] },
  { id: "repairs-maintenance", label: "Computer repairs & upgrades", prompt: "Describe the fault or upgrade you have in mind. Include any error messages or when the issue started.", fields: [
    { id: "device", label: "Device brand & model (if known)", placeholder: "e.g. HP ProBook 450" },
    { id: "help", label: "What needs attention?", type: "select", options: ["Diagnose a fault", "Hardware repair", "RAM / storage upgrade", "Software / performance", "Help me decide"] },
  ] },
  { id: "upgrades-maintenance", label: "IT equipment maintenance", prompt: "Tell us about the equipment, current issues and the maintenance you need.", fields: [
    { id: "help", label: "Maintenance requirement", type: "select", options: ["One-off servicing", "Preventive maintenance", "Corrective maintenance", "Ongoing maintenance contract", "Equipment relocation", "I’d like advice"] },
    { id: "equipment", label: "Equipment & quantity (if known)", placeholder: "e.g. 12 computers and 2 printers" },
  ] },
  { id: "printer-copier-support", label: "Printer & copier support", prompt: "Describe the issue or setup you need. Add any error code or connection details.", fields: [
    { id: "device", label: "Printer / copier model (if known)", placeholder: "e.g. HP LaserJet Pro" },
    { id: "help", label: "Support needed", type: "select", options: ["Repair / diagnosis", "Servicing / maintenance", "Installation / setup", "Network connection", "I’d like advice"] },
  ] },
  { id: "network-infrastructure", label: "Networking & IT infrastructure", prompt: "Tell us about your space, existing setup and what you want the network to do.", fields: [
    { id: "help", label: "Project type", type: "select", options: ["New network installation", "Wi-Fi / coverage", "Structured cabling", "Router / switch / firewall", "Server / storage", "Troubleshooting / maintenance", "Assessment / advice"] },
    { id: "size", label: "Approximate setup size (optional)", placeholder: "e.g. 20 users across two floors" },
  ] },
  { id: "cctv-security", label: "CCTV & security solutions", prompt: "Describe the areas you want to cover or the issue with your existing system. Our team will confirm a suitable scope.", fields: [
    { id: "property", label: "Property type", type: "select", options: ["Home", "Office", "Shop / commercial premises", "School / institution", "Other"] },
    { id: "help", label: "What do you need?", type: "select", options: ["New installation enquiry", "Existing system support", "Maintenance / upgrade", "Assessment / advice"] },
  ] },
  { id: "technical-support", label: "IT consultancy & support", prompt: "What would you like help with? Tell us about your IT needs and the outcome you’re looking for.", fields: [
    { id: "help", label: "Support requirement", type: "select", options: ["IT consultancy / assessment", "On-site technical support", "Remote technical support", "Software setup", "Data Recovery & Backup", "Ongoing / managed IT support", "Help me decide"] },
    { id: "size", label: "Team / equipment size (optional)", placeholder: "e.g. 8 staff and 10 computers" },
  ] },
];

export function serviceForRequest(request = "") {
  const term = request.toLowerCase().replaceAll(/[-_]/g, " ");
  return bookingServices.find(service => term.includes(service.id.replaceAll("-", " ")) || term.includes(service.label.toLowerCase()))?.id
    ?? (/repair|upgrade|fault/.test(term) ? "repairs-maintenance" : /maintenance|relocation/.test(term) ? "upgrades-maintenance" : /printer|copier/.test(term) ? "printer-copier-support" : /network|cabling|wireless|server|firewall/.test(term) ? "network-infrastructure" : /cctv|surveillance|security/.test(term) ? "cctv-security" : /consultancy|support|managed|data recovery|back\s?up/.test(term) ? "technical-support" : "equipment-supply");
}

export function buildBookingMessage(serviceId: string, answers: Record<string, string>, requirements: string, location: string, timeline: string, context = "") {
  const service = bookingServices.find(item => item.id === serviceId);
  if (!service) throw new Error("Please select a service.");
  return [
    `Service: ${service.label}`,
    ...(context ? [`Original enquiry: ${context}`] : []),
    ...service.fields.map(field => `${field.label}: ${answers[field.id]?.trim() || "Not specified"}`),
    `Location: ${location.trim()}`,
    `Preferred timeline: ${timeline || "Not sure yet"}`,
    "", "Requirements:", requirements.trim(),
  ].join("\n");
}
