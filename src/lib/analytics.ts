export const UMAMI_WEBSITE_ID = "f97f1fe1-931e-49d3-8ab5-7ac09d3eb588";
export const UMAMI_SCRIPT_URL = "https://cloud.umami.is/script.js";
export const ANALYTICS_DOMAINS = "resolutehomeshsv.com,www.resolutehomeshsv.com";

export type AnalyticsEvent = "generate_lead" | "phone_click" | "email_click";
export type AnalyticsPreference = "enabled" | "disabled" | "browser-disabled" | "storage-unavailable";

const LEGACY_CHOICE_KEY = "resolute-homes.analytics-consent";
const UMAMI_OPT_OUT_KEY = "umami.disabled";
const PREFERENCE_EVENT = "resolute:analytics-preference";

declare global {
  interface Window {
    umami?: { track: (event: AnalyticsEvent) => unknown };
  }
}

export function isLiveWebsite(): boolean {
  return typeof window !== "undefined" &&
    ANALYTICS_DOMAINS.split(",").includes(window.location.hostname);
}

export function getAnalyticsPreference(): AnalyticsPreference {
  if (typeof window === "undefined") return "storage-unavailable";
  const browser = window.navigator as Navigator & { globalPrivacyControl?: boolean };
  if (browser.doNotTrack === "1" || browser.globalPrivacyControl === true) return "browser-disabled";

  try {
    if (window.localStorage.getItem(UMAMI_OPT_OUT_KEY) !== null ||
        window.localStorage.getItem(LEGACY_CHOICE_KEY) === "denied") {
      return "disabled";
    }
    return "enabled";
  } catch {
    // If we can't read a visitor's privacy preference, do not load analytics.
    return "storage-unavailable";
  }
}

export function subscribeAnalyticsPreference(onChange: () => void): () => void {
  window.addEventListener(PREFERENCE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(PREFERENCE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function setAnalyticsOptOut(disabled: boolean): boolean {
  try {
    if (disabled) {
      // Umami's documented tracker opt-out setting also stops automatic pageview tracking.
      window.localStorage.setItem(UMAMI_OPT_OUT_KEY, "1");
      window.localStorage.setItem(LEGACY_CHOICE_KEY, "denied");
    } else {
      window.localStorage.removeItem(UMAMI_OPT_OUT_KEY);
      window.localStorage.removeItem(LEGACY_CHOICE_KEY);
    }
    window.dispatchEvent(new Event(PREFERENCE_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function canTrackAnalytics(): boolean {
  return isLiveWebsite() && getAnalyticsPreference() === "enabled";
}

export function clearLegacyGoogleCookies(): void {
  if (!isLiveWebsite()) return;
  try {
    const names = document.cookie.split(";").map((cookie) => cookie.trim().split("=")[0])
      .filter((name) => name === "_ga" || name.startsWith("_ga_"));
    for (const name of names) {
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=resolutehomeshsv.com`;
    }
  } catch {
    // Browsers may block access to cookies entirely.
  }
}

// These fixed event names contain no contact form values or visitor identifiers.
export function trackAnalyticsEvent(event: AnalyticsEvent): void {
  if (!canTrackAnalytics()) return;
  try {
    void Promise.resolve(window.umami?.track(event)).catch(() => {
      // Analytics must never interfere with an inquiry or navigation.
    });
  } catch {
    // A blocked or failed tracking script must not break the site.
  }
}
