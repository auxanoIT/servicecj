import type { MetadataRoute } from "next";

import { site, isSiteIndexable } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = site.url;
  if (!isSiteIndexable()) return { rules: [{ userAgent: "*", disallow: "/" }], sitemap: `${baseUrl}/sitemap.xml` };

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/",
          "/studio",
          "/cart",
          "/checkout",
          "/payment/",
          "/track/",
          "/api/"
        ]
      }
    ],
    sitemap: `${baseUrl}/sitemap.xml`
  };
}
