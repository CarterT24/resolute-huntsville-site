"use client";

import Script from "next/script";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ANALYTICS_DOMAINS,
  UMAMI_SCRIPT_URL,
  UMAMI_WEBSITE_ID,
  canTrackAnalytics,
  clearLegacyGoogleCookies,
  getAnalyticsPreference,
  setAnalyticsOptOut,
  subscribeAnalyticsPreference,
  trackAnalyticsEvent,
} from "@/lib/analytics";

export function AnalyticsPreferencesButton() {
  const preference = useSyncExternalStore(subscribeAnalyticsPreference, getAnalyticsPreference, () => null);
  const [error, setError] = useState(false);

  if (preference === null) return null;
  if (preference === "browser-disabled" || preference === "storage-unavailable") {
    return <p className="text-sm">Analytics is disabled based on your browser privacy settings.</p>;
  }

  const changePreference = () => {
    if (setAnalyticsOptOut(preference === "enabled")) {
      // Reload so an already-loaded tracker is removed when opting out.
      window.location.reload();
    } else {
      setError(true);
    }
  };

  return (
    <div className="space-y-2">
      <button
        type="button"
        className="rounded-full border border-[#8c6a43] px-4 py-2 text-sm font-semibold text-[#1f1a17] hover:bg-[#f3ede3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        onClick={changePreference}
      >
        {preference === "enabled" ? "Disable website analytics" : "Enable website analytics"}
      </button>
      {error && <p role="status" className="text-sm text-[#5b5148]">Your browser prevented this preference from being saved.</p>}
    </div>
  );
}

export function Analytics() {
  const preference = useSyncExternalStore(subscribeAnalyticsPreference, getAnalyticsPreference, () => null);

  useEffect(() => {
    clearLegacyGoogleCookies();
    const trackContactClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const href = event.target.closest("a[href]")?.getAttribute("href")?.toLowerCase();
      if (href?.startsWith("tel:")) trackAnalyticsEvent("phone_click");
      if (href?.startsWith("mailto:")) trackAnalyticsEvent("email_click");
    };

    document.addEventListener("click", trackContactClick, true);
    return () => document.removeEventListener("click", trackContactClick, true);
  }, []);

  // No popup, no consent cookie, and no analytics from preview/development hosts.
  if (preference !== "enabled" || !canTrackAnalytics()) return null;

  return (
    <Script
      id="resolute-umami-analytics"
      src={UMAMI_SCRIPT_URL}
      strategy="afterInteractive"
      data-website-id={UMAMI_WEBSITE_ID}
      data-domains={ANALYTICS_DOMAINS}
      data-do-not-track="true"
      data-exclude-search="true"
      data-exclude-hash="true"
    />
  );
}
