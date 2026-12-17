"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ANALYTICS_PREFERENCES_EVENT,
  getAnalyticsChoice,
  setAnalyticsChoice,
  subscribeAnalyticsChoice,
  syncAnalyticsConsent,
  trackAnalyticsEvent,
} from "@/lib/analytics";

export function AnalyticsPreferencesButton() {
  return (
    <button
      type="button"
      className="text-sm underline underline-offset-4 hover:text-[#1f1a17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      onClick={() => window.dispatchEvent(new Event(ANALYTICS_PREFERENCES_EVENT))}
    >
      Analytics preferences
    </button>
  );
}

export function Analytics() {
  const choice = useSyncExternalStore(subscribeAnalyticsChoice, getAnalyticsChoice, () => null);
  const [showPreferences, setShowPreferences] = useState(false);

  useEffect(() => {
    if (choice) syncAnalyticsConsent(choice);
  }, [choice]);

  useEffect(() => {
    const open = () => setShowPreferences(true);
    const trackContactClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const href = event.target.closest("a[href]")?.getAttribute("href")?.toLowerCase();
      if (href?.startsWith("tel:")) trackAnalyticsEvent("phone_click");
      if (href?.startsWith("mailto:")) trackAnalyticsEvent("email_click");
    };

    window.addEventListener(ANALYTICS_PREFERENCES_EVENT, open);
    document.addEventListener("click", trackContactClick, true);
    return () => {
      window.removeEventListener(ANALYTICS_PREFERENCES_EVENT, open);
      document.removeEventListener("click", trackContactClick, true);
    };
  }, []);

  if (!choice || (choice !== "unset" && !showPreferences)) return null;

  const accept = (preference: "granted" | "denied") => {
    setAnalyticsChoice(preference);
    setShowPreferences(false);
  };

  return (
    <aside
      aria-label="Analytics cookie preferences"
      className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl border border-[#e6dac9] bg-[#fcfaf6] p-5 text-[#1f1a17] shadow-[0_10px_40px_rgba(54,37,20,0.15)] sm:left-auto sm:max-w-md"
    >
      <h2 className="text-base font-semibold">Analytics cookies</h2>
      <p className="mt-2 text-sm leading-6 text-[#5b5148]">
        We use optional analytics cookies to understand how our website is used. You can allow or decline them and change your choice anytime.{" "}
        <Link href="/privacy" className="underline underline-offset-2">Privacy policy</Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          className="rounded-full border border-[#1f1a17] px-4 py-2.5 text-sm font-semibold hover:bg-[#f3ede3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={() => accept("denied")}
        >
          Decline
        </button>
        <button
          type="button"
          className="rounded-full border border-[#1f1a17] px-4 py-2.5 text-sm font-semibold hover:bg-[#f3ede3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={() => accept("granted")}
        >
          Allow analytics
        </button>
      </div>
    </aside>
  );
}
