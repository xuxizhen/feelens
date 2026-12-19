"use client";
import { useEffect } from "react";

type EventName = "referral_click" | "fee_compare_complete" | "invite_copy_success";

// Explicit parameter allowlist keeps codes, rates and amounts in the browser.
export function trackAction(
  event: EventName,
  exchange: string,
  placement: string,
  language: string,
) {
  try {
    if (localStorage.getItem("feelens-analytics") !== "granted" || !window.gtag) return false;
    window.gtag("event", event, { exchange, placement, language });
    return true;
  } catch {
    // Analytics must not block calculation, clipboard access or navigation.
    return false;
  }
}

export function trackReferral(
  exchange: string,
  placement: string,
  language: string,
) {
  trackAction("referral_click", exchange, placement, language);
}

export default function ReferralTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.(
        "a[data-exchange][data-placement]",
      );
      if (!link) return;
      trackReferral(
        link.getAttribute("data-exchange") || "",
        link.getAttribute("data-placement") || "",
        link.getAttribute("data-language") || "",
      );
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
