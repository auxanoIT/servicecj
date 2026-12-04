import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {source:"/services/technical-support/installation-relocation",destination:"/services/upgrades-maintenance/installation-relocation",permanent:true},
      {source:"/services/cctv-security/cctv-security-solutions",destination:"/services/cctv-security",permanent:true},
      {"source":"/services/enterprise-it","destination":"/services/technical-support","permanent":true},
      {"source":"/services/equipment-supply/printers","destination":"/services/printer-copier-support/printers","permanent":true},
      {"source":"/services/repairs-maintenance/printer-repairs","destination":"/services/printer-copier-support/printer-repairs","permanent":true},
      {"source":"/services/repairs-maintenance/printer-setup","destination":"/services/printer-copier-support/printer-setup","permanent":true},
      {"source":"/services/upgrades-maintenance/computer-upgrades","destination":"/services/repairs-maintenance/computer-upgrades","permanent":true},
      {"source":"/services/upgrades-maintenance/system-optimisation","destination":"/services/repairs-maintenance/system-optimisation","permanent":true},
      {"source":"/services/enterprise-it/corporate-support","destination":"/services/technical-support/corporate-support","permanent":true},
      {"source":"/services/enterprise-it/maintenance-arrangements","destination":"/services/upgrades-maintenance/maintenance-arrangements","permanent":true},
      {"source":"/services/enterprise-it/installation-relocation","destination":"/services/upgrades-maintenance/installation-relocation","permanent":true},

    ];
  },
  async headers() {
    return [
      {
        source: "/((?!admin|studio|api|cart|checkout|payment|track).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" }
        ]
      },
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400"
          }
        ]
      },
      {
        source: "/robots.txt",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400"
          }
        ]
      }
    ];
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb"
    }
  },
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io"
      },
      {
        protocol: "https",
        hostname: "rent.itshop.ng"
      },
      {
        protocol: "https",
        hostname: "assets.rent.itshop.ng"
      }
    ]
  }
};

export default nextConfig;
