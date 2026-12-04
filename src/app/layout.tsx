import type { Metadata, Viewport } from "next";


import "./globals.css";

import { AppShell } from "@/components/app-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  ...buildMetadata({
    title: "Laptop Sales & Computer Repairs in Lagos | Service Centre NG",
    description:
      "Buy a new or pre-owned laptop, arrange computer repairs or upgrades, and get practical IT support in Alausa, Ikeja, Lagos. Request a quotation.",
    path: "/"
  }),
  icons: {
    icon: [{ url: "/brand/service-centre-symbol-transparent-v2.png", type: "image/png" }],
    shortcut: "/brand/service-centre-symbol-transparent-v2.png",
    apple: [{url:"/brand/service-centre-symbol-transparent-v2.png",type:"image/png"}]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08234a"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://cdn.sanity.io" />

      </head>
      <body className="min-h-screen antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
