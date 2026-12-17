import assert from "node:assert/strict";
import test from "node:test";

let instance = 0;
async function setup({ hostname = "www.resolutehomeshsv.com", savedChoice, blockStorage = false } = {}) {
  const scripts = [];
  const cookieWrites = [];
  const storage = new Map();
  if (savedChoice) storage.set("resolute-homes.analytics-consent", savedChoice);
  globalThis.window = Object.assign(new EventTarget(), {
    location: { hostname },
    localStorage: {
      getItem: (key) => {
        if (blockStorage) throw new Error("Storage blocked");
        return storage.get(key) ?? null;
      },
      setItem: (key, value) => {
        if (blockStorage) throw new Error("Storage blocked");
        storage.set(key, value);
      },
    },
  });
  globalThis.document = {
    get cookie() { return "_ga=abc; _ga_TJVKH2LLRH=xyz; unrelated_cookie=123"; },
    set cookie(value) { cookieWrites.push(value); },
    createElement: (tagName) => ({ tagName }),
    head: { appendChild: (script) => scripts.push(script) },
  };
  const api = await import(`../src/lib/analytics.ts?instance=${instance++}`);
  return {
    api,
    scripts,
    storage,
    cookieWrites,
    commands: () => (window.dataLayer ?? []).map((args) => Array.from(args)),
  };
}

test("no analytics script or event before consent, including after declining", async () => {
  const { api, scripts, commands } = await setup();
  assert.equal(api.getAnalyticsChoice(), "unset");
  api.trackAnalyticsEvent("generate_lead");
  api.setAnalyticsChoice("denied");
  api.trackAnalyticsEvent("phone_click");
  assert.equal(scripts.length, 0);
  assert.equal(commands().length, 0);
  assert.equal(window["ga-disable-G-TJVKH2LLRH"], true);
});

test("consent loads a single tag and only fixed non-personal events", async () => {
  const { api, scripts, commands } = await setup();
  api.setAnalyticsChoice("granted");
  api.syncAnalyticsConsent("granted");
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, "https://www.googletagmanager.com/gtag/js?id=G-TJVKH2LLRH");
  assert.equal(commands()[0][0], "consent");
  assert.equal(commands()[1][2].analytics_storage, "granted");
  assert.equal(commands()[1][2].ad_user_data, "denied");
  assert.equal(commands()[1][2].ad_personalization, "denied");
  assert.equal(commands()[3][1], "G-TJVKH2LLRH");
  for (const event of ["generate_lead", "phone_click", "email_click"]) api.trackAnalyticsEvent(event);
  assert.deepEqual(commands().filter(([command]) => command === "event"), [
    ["event", "generate_lead"],
    ["event", "phone_click"],
    ["event", "email_click"],
  ]);
});

test("withdrawing consent disables the tag, clears analytics cookies, and stops custom events", async () => {
  const { api, scripts, commands, cookieWrites } = await setup();
  api.setAnalyticsChoice("granted");
  api.trackAnalyticsEvent("generate_lead");
  api.setAnalyticsChoice("denied");
  api.trackAnalyticsEvent("generate_lead");
  assert.equal(window["ga-disable-G-TJVKH2LLRH"], true);
  assert.equal(commands().filter(([command]) => command === "event").length, 1);
  assert(cookieWrites.some((entry) => entry.startsWith("_ga=;")));
  assert(cookieWrites.some((entry) => entry.startsWith("_ga_TJVKH2LLRH=;")));
  assert(cookieWrites.every((entry) => !entry.startsWith("unrelated_cookie")));
  api.setAnalyticsChoice("granted");
  api.trackAnalyticsEvent("email_click");
  assert.equal(scripts.length, 1);
  assert.equal(window["ga-disable-G-TJVKH2LLRH"], false);
  assert.equal(commands().filter(([command]) => command === "event").length, 2);
});

test("saved consent restores once; clearing the preference disables collection", async () => {
  const { api, scripts, storage, commands } = await setup({ savedChoice: "granted" });
  api.syncAnalyticsConsent(api.getAnalyticsChoice());
  assert.equal(scripts.length, 1);
  storage.clear();
  api.syncAnalyticsConsent(api.getAnalyticsChoice());
  assert.equal(window["ga-disable-G-TJVKH2LLRH"], true);
  api.trackAnalyticsEvent("generate_lead");
  assert.equal(commands().filter(([command]) => command === "event").length, 0);
});

test("analytics is not sent from preview or local hosts", async () => {
  const { api, scripts, commands } = await setup({ hostname: "localhost" });
  api.setAnalyticsChoice("granted");
  api.trackAnalyticsEvent("generate_lead");
  assert.equal(scripts.length, 0);
  assert.equal(commands().length, 0);
});

test("blocked browser storage still respects an explicit preference", async () => {
  const { api, scripts, commands } = await setup({ blockStorage: true });
  api.setAnalyticsChoice("granted");
  assert.equal(api.getAnalyticsChoice(), "granted");
  assert.equal(scripts.length, 1);
  api.setAnalyticsChoice("denied");
  api.trackAnalyticsEvent("phone_click");
  assert.equal(commands().filter(([command]) => command === "event").length, 0);
});

test("a blocked or failing analytics library cannot interfere with a contact action", async () => {
  const { api } = await setup({ savedChoice: "granted" });
  api.syncAnalyticsConsent("granted");
  window.gtag = () => { throw new Error("Simulated analytics failure"); };
  assert.doesNotThrow(() => api.trackAnalyticsEvent("generate_lead"));
});
