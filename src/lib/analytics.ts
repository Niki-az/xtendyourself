// Fires a GA4 event if (and only if) analytics is actually loaded on the page.
// Safe to call unconditionally — it's a no-op when NEXT_PUBLIC_GA_ID is unset.
export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === "function") {
    gtag("event", eventName, params);
  }
}
