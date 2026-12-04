import { BriefcaseBusiness, ClipboardList, GraduationCap, Laptop, Palette, Truck } from "lucide-react";
import type { ServiceOverviewContent } from "./service-overview-types";
import { serviceGroups } from "./business";

const categoryArtwork = [
  { slug: "laptops-desktops", title: "Laptops & desktops", image: "/images/hero-services/sales-v1.webp", alt: "Silver laptop and desktop computer with blue screens" },
  { slug: "accessories-storage", title: "Accessories & storage", image: "/images/subservices/keyboard-transparent-v1.webp", alt: "External computer keyboard" },
  { slug: "networking-equipment", title: "Networking & IT equipment", image: "/images/hero-services/networking-v1.webp", alt: "Network rack with switches and structured cabling" },
  { slug: "bulk-equipment-supply", title: "Bulk equipment supply", image: "/images/subservices/laptop-transparent-v1.webp", alt: "Laptop computer for individual or bulk supply enquiries" },
];
const categories = serviceGroups.find(group => group.slug === "equipment-supply")!.items.map(item => {
  const artwork = categoryArtwork.find(card => card.slug === item.slug);
  return { slug: item.slug, title: item.title, text: item.text, image: artwork?.image, alt: artwork?.alt };
});
const uses = [
  { icon: GraduationCap, title: "Everyday & study", text: "Documents, browsing, video calls and the applications your course requires." },
  { icon: BriefcaseBusiness, title: "Office & business", text: "Your daily software, multitasking, connectivity and workspace requirements." },
  { icon: Palette, title: "Creative & demanding work", text: "Compare processor, graphics, memory and storage against your software’s requirements." },
];
const journey = [
  { icon: ClipboardList, image: "/images/buying-process/requirements-v1.webp", title: "Share your requirements", text: "Tell us what you need and how you’ll use it." },
  { icon: Laptop, image: "/images/showcase/laptop-v1.webp", title: "Review your options", text: "Discuss available specifications, pricing and terms with our team." },
  { icon: Truck, image: "/images/buying-process/delivery-v1.webp", title: "Collection or delivery", text: "Confirm the available arrangements for your location." },
];
const faqs = [
  { question: "What should I send to get a quote?", answer: "Tell us what you’ll use the computer for, your budget, quantity and location. Include any preferred model or specifications. If you’re unsure, use the short guide above—we’ll work through the options with you." },
  { question: "Can you help if I don’t know which specifications I need?", answer: "Yes. Share the software you use and the tasks you need to do. We’ll help you compare suitable specifications and available computers, so you can make an informed choice." },
  { question: "What should I confirm before buying a pre-owned computer?", answer: "Ask about the exact model, specifications, physical condition, battery condition for laptops, included accessories and any warranty offered. Confirm these details for the particular device before placing your order." },
  { question: "What warranty and after-sales support can I expect?", answer: "Warranty options and coverage vary by device. We’ll confirm the applicable terms for your chosen computer before you order. For help after purchase, contact our team with your purchase and device details so we can explain the available next steps." },
  { question: "Can you supply several computers for a business or school?", answer: "Yes. Send your quantity, required software, preferred specifications and timeline. We’ll confirm available options and prepare a quote for your business, school or organisation." },
  { question: "Can I arrange collection or delivery?", answer: "Discuss collection with our team at Alausa Shopping Mall, Ikeja, or share your location for delivery options. We’ll confirm the arrangements, any delivery cost and the expected timing before you proceed." },
];

export const equipmentSalesOverview: ServiceOverviewContent = {
  "slug": "equipment-supply",
  "title": "Laptop & Desktop Sales",
  "seoTitle": "Laptop & Desktop Sales in Lagos | Service Centre NG",
  "description": "New and pre-owned laptops and desktops for home, school and business.",
  "headline": [
    "For your everyday work.",
    "For your next big idea."
  ],
  "hero": {
    "image": "/images/promos/service-centre-consultation-v1.webp",
    "alt": "Technology specialist and customer discussing a laptop in a computer showroom"
  },
  "benefits": [
    "Warranty options",
    "Delivery available",
    "After-sales support"
  ],
  "optionsTitle": "What are you looking for?",
  "optionsIntro": "Choose a subservice to see what’s included.",
  "categories": categories,
  "guidance": {
    "items": uses,
    "image": "/images/promos/service-centre-consultation-v1.webp",
    "alt": "Customer and technology specialist comparing laptop specifications",
    "title": "Choose around what you do.",
    "text": "Tell us the software you use, your budget and how you work. We’ll help you compare suitable specifications.",
    "cta": "Help Me Choose"
  },
  "comparison": {
    "title": "New or pre-owned?",
    "intro": "Two options. Choose what works for you.",
    "items": [
      {
        "title": "New",
        "text": "A fresh start with a new device. Confirm specifications and warranty terms before ordering.",
        "image": "/images/showcase/laptop-v1.webp",
        "alt": "Illustrative laptop for a new computer enquiry"
      },
      {
        "title": "Pre-owned",
        "text": "A budget-conscious option. Ask about condition, specifications and the warranty offered.",
        "image": "/images/hero-services/sales-v1.webp",
        "alt": "Illustrative computers for a pre-owned equipment enquiry"
      }
    ]
  },
  "quote": {
    "id": "find-your-computer",
    "kind": "purchase",
    "heading": "Not sure which computer fits?",
    "description": "A few answers can help us get your quote started."
  },
  "process": {
    "items": journey,
    "title": "From your brief to your next computer.",
    "intro": "A simple next step, with our team by your side."
  },
  "faq": {
    "items": faqs,
    "title": "A little clarity before you choose.",
    "intro": "Answers to the questions that matter before you buy."
  },
  "closing": {
    "title": "What does your next computer need to do?",
    "text": "Tell us your requirements. Let’s put a quote together."
  }
};
