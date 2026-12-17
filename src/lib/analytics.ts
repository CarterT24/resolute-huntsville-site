export const GA_MEASUREMENT_ID = "G-TJVKH2LLRH";

export type AnalyticsChoice = "granted" | "denied" | "unset";
export type AnalyticsEvent = "generate_lead" | "phone_click" | "email_click";

const CHOICE_KEY = "resolute-homes.analytics-consent";
const CHOICE_EVENT = "resolute:analytics-consent";
export const ANALYTICS_PREFERENCES_EVENT = "resolute:analytics-preferences";
const DISABLE_KEY = "ga-disable-G-TJVKH2LLRH";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    "ga-disable-G-TJVKH2LLRH"?: boolean;
  }
}

let fallbackChoice: AnalyticsChoice = "unset";
let storageOverride: AnalyticsChoice | null = null;
let appliedChoice: AnalyticsChoice = "unset";
let initialized = false;

export function getAnalyticsChoice(): AnalyticsChoice {
  if (typeof window === "undefined") return "unset";
  if (storageOverride) return storageOverride;
  try {
    const saved = window.localStorage.getItem(CHOICE_KEY);
    return saved === "granted" || saved === "denied" ? saved : "unset";
  } catch {
    // The current preference still works when storage is unavailable.
    return fallbackChoice;
  }
}

export function subscribeAnalyticsChoice(onChange: () => void): () => void {
  window.addEventListener(CHOICE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHOICE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function isLiveWebsite(): boolean {
  return typeof window !== "undefined" &&
    ["www.resolutehomeshsv.com", "resolutehomeshsv.com"].includes(window.location.hostname);
}

const deniedConsent = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

function clearAnalyticsCookies(): void {
  const names = document.cookie.split(";").map((cookie) => cookie.trim().split("=")[0])
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; Path=/`;
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=resolutehomeshsv.com`;
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${window.location.hostname}`;
  }
}

// Basic consent mode: the external script is never requested until analytics is allowed.
export function syncAnalyticsConsent(choice: AnalyticsChoice): void {
  if (!isLiveWebsite() || choice === appliedChoice) return;
  appliedChoice = choice;

  if (choice !== "granted") {
    window[DISABLE_KEY] = true;
    if (initialized) window.gtag?.("consent", "update", deniedConsent);
    clearAnalyticsCookies();
    return;
  }

  window[DISABLE_KEY] = false;
  const grantedConsent = { ...deniedConsent, analytics_storage: "granted" };
  if (initialized) {
    window.gtag?.("consent", "update", grantedConsent);
    return;
  }
  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // Match Google's documented command queue structure.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag("consent", "default", deniedConsent);
  window.gtag("consent", "update", grantedConsent);
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.id = "resolute-google-analytics";
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export function setAnalyticsChoice(choice: Exclude<AnalyticsChoice, "unset">): void {
  fallbackChoice = choice;
  try {
    window.localStorage.setItem(CHOICE_KEY, choice);
    storageOverride = null;
  } catch {
    // A blocked local storage preference lasts for this page session.
    storageOverride = choice;
  }
  syncAnalyticsConsent(choice);
  window.dispatchEvent(new Event(CHOICE_EVENT));
}

// Only these fixed event names are permitted; no visitor-supplied values are passed.
export function trackAnalyticsEvent(event: AnalyticsEvent): void {
  if (!isLiveWebsite() || getAnalyticsChoice() !== "granted") return;
  try {
    syncAnalyticsConsent("granted");
    window.gtag?.("event", event);
  } catch {
    // Analytics must never interfere with a contact action.
  }
}
