"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/** Public visitor support only; never pass account details to the widget. */
export function TawkChat() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/studio")) return null;

  return (
    <Script
      id="service-centre-tawk"
      src="https://embed.tawk.to/6b129b5e2278003d056c65fb/1k90atqna"
      strategy="lazyOnload"
      crossOrigin="anonymous"
    />
  );
}
