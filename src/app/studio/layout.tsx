import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Content Studio | Service Centre NG",
  description: "Service Centre NG editorial workspace",
  robots: {
    index: false,
    follow: false
  }
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
