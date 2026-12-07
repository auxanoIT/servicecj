export type EnquiryKind = "purchase" | "repair" | "business";
export type GuideQuestion = { id: string; label: string; options: string[] };
export const enquiryKinds: { id: EnquiryKind; label: string; description: string }[] = [
  { id: "purchase", label: "Buy a laptop or desktop", description: "For yourself, school or your team" },
  { id: "repair", label: "Repair or upgrade a computer", description: "Tell us about your device" },
  { id: "business", label: "Business IT & other services", description: "Maintenance, printers, networks, CCTV and IT support" },
];
export const guideQuestions: Record<EnquiryKind, GuideQuestion[]> = {
  purchase: [
    { id: "device", label: "What would you like to buy?", options: ["Laptop", "Desktop", "Both", "Not sure yet"] },
    { id: "use", label: "What will you mainly use it for?", options: ["Everyday tasks", "School & study", "Work & business", "Design & creative work", "Gaming", "Not sure yet"] },
    { id: "condition", label: "Do you have a condition preference?", options: ["New", "Pre-owned", "Open to either", "I’d like advice"] },
    { id: "budget", label: "What is your budget per computer?", options: ["Under ₦300,000", "₦300,000–₦500,000", "₦500,001–₦800,000", "Above ₦800,000", "Help me decide"] },
  ],
  repair: [
    { id: "device", label: "Which computer needs attention?", options: ["Laptop", "Desktop", "More than one computer", "Not sure"] },
    { id: "issue", label: "What’s the main issue?", options: ["Slow performance", "Won’t turn on", "Screen or physical damage", "Software or error messages", "RAM or storage upgrade", "Something else / not sure"] },
    { id: "goal", label: "What would you like us to do?", options: ["Diagnose & repair", "Upgrade my computer", "Advise on repair or replacement", "Not sure yet"] },
  ],
  business: [
    { id: "service", label: "Which service do you need?", options: ["IT Equipment Maintenance", "Printer & Copier Support", "Networking & IT Infrastructure", "CCTV & Security Solutions", "IT Consultancy & Technical Support", "Data Recovery & Backup", "Multiple services / not sure"] },
    { id: "scope", label: "What are you planning?", options: ["A new installation or setup", "Help with an existing issue", "Ongoing maintenance or support", "An assessment or advice", "Not sure yet"] },
  ],
};
export type GuideDetails = { quantity: string; model: string; location: string; timeline: string; notes: string };
export const emptyGuideDetails: GuideDetails = { quantity: "1", model: "", location: "", timeline: "Not sure yet", notes: "" };
export function buildQuoteMessage(kind: EnquiryKind | null, answers: Record<string, string>, details: GuideDetails, options?: { questions?: GuideQuestion[]; requestLabel?: string }) {
  if (!kind) return "";
  const lines = ["Guided quote request", `Request: ${options?.requestLabel ?? enquiryKinds.find(item => item.id === kind)?.label}`];
  for (const question of options?.questions ?? guideQuestions[kind]) {
    if (answers[question.id]) lines.push(`${question.label} ${answers[question.id]}`);
  }
  if (kind === "purchase") lines.push(`Quantity: ${details.quantity}`);
  if (details.model.trim()) lines.push(`Device model / specifications: ${details.model.trim()}`);
  lines.push(`Location: ${details.location.trim() || "Not provided"}`, `Preferred timeline: ${details.timeline}`);
  if (details.notes.trim()) lines.push(`Additional details: ${details.notes.trim()}`);
  return lines.join("\n");
}
