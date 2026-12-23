const analyticsId = process.env.NEXT_PUBLIC_SERVICE_CENTRE_GA4_ID ||
  (process.env.NODE_ENV === "production" ? "G-85LW86W5JK" : "");

declare global {
  interface Window {
    dataLayer?: IArguments[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackLead(formName: string, service?: string) {
  if (!analyticsId || typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = window.gtag ?? function () {
    window.dataLayer?.push(arguments);
  };
  window.gtag("event", "generate_lead", {
    send_to: analyticsId,
    form_name: formName,
    ...(service ? { service } : {}),
  });
}
