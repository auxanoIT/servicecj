"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";

type ChatApi = {
  autoStart?: boolean;
  maximize?: () => void;
  minimize?: () => void;
  showWidget?: () => void;
  hideWidget?: () => void;
  start?: (options?: { showWidget: boolean }) => void;
  shutdown?: () => void;
  getStatus?: () => string;
  onLoad?: () => void;
};

/** Public visitor support only; never pass account details to the widget. */
export function TawkChat() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/studio")) return null;
  return <PublicVisitorChat />;
}

function PublicVisitorChat() {
  const [initialized, setInitialized] = useState(false);
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const openRequested = useRef(false);

  useEffect(() => {
    const chatWindow = window as Window & { Tawk_API?: ChatApi };
    const api = chatWindow.Tawk_API ??= {};
    let active = true;
    api.autoStart = true;
    const onLoad = () => {
      if (!active) return;
      setReady(true);
      api.showWidget?.();
      if (openRequested.current) api.maximize?.();
      else api.minimize?.();
    };
    api.onLoad = onLoad;
    // Register the callback before loading the embed, including on a fast connection.
    setInitialized(true);
    // Next.js may have already loaded the embed before a return from a private page.
    if (["online", "away", "offline"].includes(api.getStatus?.() ?? "")) {
      api.start?.({ showWidget: true });
      onLoad();
    }
    return () => {
      active = false;
      if (api.onLoad === onLoad) api.onLoad = undefined;
      api.hideWidget?.();
      api.shutdown?.();
    };
  }, []);

  function openChat() {
    const chatWindow = window as Window & { Tawk_API?: ChatApi };
    openRequested.current = true;
    chatWindow.Tawk_API?.maximize?.();
    setRequested(true);
  }

  return (
    <>
    {!ready && !failed && <button type="button" onClick={openChat} disabled={requested} className="fixed bottom-5 right-5 z-40 flex min-h-12 items-center gap-2 rounded-full bg-[#08234a] px-5 py-3 text-sm font-semibold text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4" aria-live="polite"><MessageCircle size={20} aria-hidden />{requested ? "Opening chat…" : "Chat with us"}</button>}
    {failed && <a href="tel:+2348064600743" className="fixed bottom-5 right-5 z-40 rounded-full bg-[#08234a] px-5 py-3 text-sm font-semibold text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4">Chat unavailable — call 0806 460 0743</a>}
    {initialized && <Script
      id="service-centre-tawk"
      src="https://embed.tawk.to/6b129b5e2278003d056c65fb/1k90atqna"
      strategy="afterInteractive"
      crossOrigin="anonymous"
      onError={() => setFailed(true)}
    />}
    </>
  );
}
