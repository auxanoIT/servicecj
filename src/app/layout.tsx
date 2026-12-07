import type { Metadata, Viewport } from "next";


import "./globals.css";

import { AppShell } from "@/components/app-shell";
import { buildMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Laptop Sales & Repairs in Nigeria | Service Centre NG Limited",
    description:
      "Shop new and pre-owned laptops and desktops, request computer repairs, and plan IT support. Visit Service Centre NG Limited in Ikeja, Lagos or request a quote.",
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
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
