import type { Metadata, Viewport } from "next";


import "./globals.css";

import { AppShell } from "@/components/app-shell";
import { buildMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import Script from "next/script";

const analyticsId = process.env.NEXT_PUBLIC_SERVICE_CENTRE_GA4_ID ||
  (process.env.NODE_ENV === "production" ? "G-85LW86W5JK" : "");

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
        {analyticsId && <>
          <Script id="service-centre-ga4" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function(){window.dataLayer.push(arguments);}; window.gtag("js", new Date()); window.gtag("config", "${analyticsId}");`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} strategy="afterInteractive" />
        </>}
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
