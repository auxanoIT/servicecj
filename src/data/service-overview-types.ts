import type { LucideIcon } from "lucide-react";
import type { EnquiryKind, GuideQuestion } from "./quote-guide";

export type OverviewImage = { image: string; alt: string };
export type ServiceOverviewContent = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  headline: string[];
  hero: OverviewImage;
  benefits: string[];
  optionsTitle: string;
  optionsIntro: string;
  categories: { slug: string; title: string; text?: string; image?: string; alt?: string }[];
  categoryIcon?: LucideIcon;
  guidance: OverviewImage & { title: string; items: { icon: LucideIcon; title: string; text: string }[]; text: string; cta: string };
  comparison: { title: string; intro: string; items: (OverviewImage & { title: string; text: string })[] };
  quote: { id: string; kind: EnquiryKind; heading: string; description: string; questions?: GuideQuestion[]; image?: string };
  process: { title: string; intro: string; items: { icon: LucideIcon; image: string; title: string; text: string }[] };
  faq: { title: string; intro: string; items: { question: string; answer: string }[] };
  closing: { title: string; text: string };
  provisional?: boolean;
};
