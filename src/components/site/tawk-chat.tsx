"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MessageCircle } from "lucide-react";

type ChatApi = { maximize?: () => void; onLoad?: () => void };

/** Public visitor support only; never pass account details to the widget. */
export function TawkChat() {
  const pathname = usePathname();
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/studio")) return null;

  function openChat() {
    const chatWindow = window as Window & { Tawk_API?: ChatApi };
    chatWindow.Tawk_API ??= {};
    chatWindow.Tawk_API.onLoad = () => {
      setReady(true);
      chatWindow.Tawk_API?.maximize?.();
    };
    setRequested(true);
  }

  return (
    <>
    {!ready && <button type="button" onClick={openChat} disabled={requested && !failed} className="fixed bottom-5 right-5 z-40 flex min-h-12 items-center gap-2 rounded-full bg-[#08234a] px-5 py-3 text-sm font-semibold text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4" aria-live="polite"><MessageCircle size={20} aria-hidden />{failed ? "Chat unavailable — call us" : requested ? "Opening chat…" : "Chat with us"}</button>}
    {failed && <a href="tel:+2348064600743" className="fixed bottom-20 right-5 z-40 rounded bg-white p-3 text-[#08234a] shadow">Call 0806 460 0743</a>}
    {requested && <Script
      id="service-centre-tawk"
      src="https://embed.tawk.to/6b129b5e2278003d056c65fb/1k90atqna"
      strategy="afterInteractive"
      crossOrigin="anonymous"
      onError={() => setFailed(true)}
    />}
    </>
  );
}
