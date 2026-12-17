import assert from "node:assert/strict";
import test from "node:test";
import * as api from "../src/lib/analytics.ts";

function setup({ hostname = "www.resolutehomeshsv.com", oldChoice, disabled, dnt, gpc, blockStorage = false } = {}) {
  const storage = new Map();
  const events = [];
  const cookieWrites = [];
  if (oldChoice) storage.set("resolute-homes.analytics-consent", oldChoice);
  if (disabled) storage.set("umami.disabled", "1");
  globalThis.window = Object.assign(new EventTarget(), {
    location: { hostname },
    navigator: { doNotTrack: dnt, globalPrivacyControl: gpc },
    localStorage: {
      getItem: (key) => {
        if (blockStorage) throw new Error("Storage unavailable");
        return storage.get(key) ?? null;
      },
      setItem: (key, value) => {
        if (blockStorage) throw new Error("Storage unavailable");
        storage.set(key, value);
      },
      removeItem: (key) => storage.delete(key),
    },
    umami: { track: (...args) => events.push(args) },
  });
  globalThis.document = {
    get cookie() { return "_ga=abc; _ga_TJVKH2LLRH=xyz; unrelated_cookie=123"; },
    set cookie(value) { cookieWrites.push(value); },
  };
  return { storage, events, cookieWrites };
}

test("uses the correct cookieless tracker and domain configuration", () => {
  assert.equal(api.UMAMI_WEBSITE_ID, "f97f1fe1-931e-49d3-8ab5-7ac09d3eb588");
  assert.equal(api.UMAMI_SCRIPT_URL, "https://cloud.umami.is/script.js");
  assert.equal(api.ANALYTICS_DOMAINS, "resolutehomeshsv.com,www.resolutehomeshsv.com");
});

test("new visitors with no opt-out are measured without a prompt; events contain only fixed names", () => {
  const { events, storage } = setup();
  assert.equal(api.getAnalyticsPreference(), "enabled");
  assert.equal(api.canTrackAnalytics(), true);
  for (const event of ["generate_lead", "phone_click", "email_click"]) api.trackAnalyticsEvent(event);
  assert.deepEqual(events, [["generate_lead"], ["phone_click"], ["email_click"]]);
  assert.equal(storage.size, 0);
});

test("existing Google Analytics declined preference remains respected", () => {
  const { events } = setup({ oldChoice: "denied" });
  assert.equal(api.canTrackAnalytics(), false);
  api.trackAnalyticsEvent("generate_lead");
  assert.deepEqual(events, []);
});

test("visitor can disable tracking from the privacy policy and later re-enable it", () => {
  const { storage, events } = setup();
  assert.equal(api.setAnalyticsOptOut(true), true);
  assert.equal(storage.get("umami.disabled"), "1");
  assert.equal(api.canTrackAnalytics(), false);
  api.trackAnalyticsEvent("phone_click");
  assert.equal(events.length, 0);
  assert.equal(api.setAnalyticsOptOut(false), true);
  assert.equal(storage.has("umami.disabled"), false);
  assert.equal(api.canTrackAnalytics(), true);
  api.trackAnalyticsEvent("email_click");
  assert.deepEqual(events, [["email_click"]]);
});

test("advanced browser privacy signals and blocked storage stop analytics", () => {
  for (const options of [{ dnt: "1" }, { gpc: true }, { blockStorage: true }, { disabled: true }]) {
    const { events } = setup(options);
    assert.equal(api.canTrackAnalytics(), false);
    api.trackAnalyticsEvent("phone_click");
    assert.deepEqual(events, []);
  }
});

test("does not collect preview or local traffic", () => {
  for (const hostname of ["localhost", "resolute-homes.vercel.app"]) {
    const { events } = setup({ hostname });
    assert.equal(api.canTrackAnalytics(), false);
    api.trackAnalyticsEvent("generate_lead");
    assert.deepEqual(events, []);
  }
});

test("legacy analytics cookies are removed without deleting unrelated cookies", () => {
  const { cookieWrites } = setup();
  api.clearLegacyGoogleCookies();
  assert(cookieWrites.some((entry) => entry.startsWith("_ga=;")));
  assert(cookieWrites.some((entry) => entry.startsWith("_ga_TJVKH2LLRH=;")));
  assert(cookieWrites.every((entry) => !entry.startsWith("unrelated_cookie")));
});

test("blocked or failed tracking cannot break the contact form", () => {
  setup();
  window.umami = undefined;
  assert.doesNotThrow(() => api.trackAnalyticsEvent("generate_lead"));
  window.umami = { track: () => { throw new Error("Tracker failure"); } };
  assert.doesNotThrow(() => api.trackAnalyticsEvent("generate_lead"));
  window.umami = { track: () => Promise.reject(new Error("Network failure")) };
  assert.doesNotThrow(() => api.trackAnalyticsEvent("generate_lead"));
});
