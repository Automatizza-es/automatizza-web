import { test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const compiled = path => import(pathToFileURL(join(process.env.ANALYTICS_TEST_BUILD, path)));
const { readConsent, encodeConsent, consentLifetime, analyticsPage } = await compiled("lib/analytics/consent.js");
const { getAnalyticsConfig, cookiePolicy } = await compiled("lib/analytics/config.js");
const { trackPage, stopAnalytics, trackContactResult, trackCampaignEvent } = await compiled("lib/analytics/browser.js");
const ids = { measurementId: "G-1Y94M3HZRB", containerId: "GTM-59RBDRPH" };

const testIds = { measurementId: "G-TESTGA1234", containerId: "GTM-TEST123" };
const production = { NODE_ENV: "production", VERCEL_ENV: "production", ANALYTICS_ENABLED: "true" };

test("GTM stays off until enabling AND cookie review, with validated IDs", () => {
  assert.equal(cookiePolicy.reviewed, true);
  assert.equal(getAnalyticsConfig(production, false).enabled, false);
  assert.equal(getAnalyticsConfig(production).enabled, true);
  assert.equal(getAnalyticsConfig({}, true).enabled, false);
  for (const invalid of [{ GOOGLE_ANALYTICS_ID: "invalid" }, { GOOGLE_TAG_MANAGER_ID: "invalid" }]) {
    assert.equal(getAnalyticsConfig({ ...production, ...invalid }, true).enabled, false);
  }
  for (const overrides of [{ VERCEL_ENV: "preview" }, { VERCEL_ENV: undefined }, { NODE_ENV: "development" }]) {
    assert.equal(getAnalyticsConfig({ ...production, ...overrides }).enabled, false);
  }
  assert.equal(getAnalyticsConfig({}).containerId, ids.containerId);
});
test("network-free preview cannot enable production or Vercel", () => {
  const env = { NODE_ENV: "development", ANALYTICS_PREVIEW: "true" };
  assert.equal(getAnalyticsConfig(env).preview, true);
  assert.equal(getAnalyticsConfig({ ...env, NODE_ENV: "production" }).preview, false);
  assert.equal(getAnalyticsConfig({ ...env, VERCEL: "1" }).preview, false);
});
test("Tag Assistant is explicit, development-only, and never approves production", () => {
  const env = { NODE_ENV: "development", ANALYTICS_TAG_ASSISTANT: "true",
    ANALYTICS_TEST_MEASUREMENT_ID: testIds.measurementId, ANALYTICS_TEST_CONTAINER_ID: testIds.containerId };
  assert.equal(getAnalyticsConfig(env).tagAssistant, true);
  assert.equal(getAnalyticsConfig(env).measurementId, testIds.measurementId);
  assert.equal(getAnalyticsConfig(env).containerId, testIds.containerId);
  assert.equal(getAnalyticsConfig(env).enabled, false);
  assert.equal(getAnalyticsConfig(env).preview, false);
  for (const overrides of [
    { NODE_ENV: "production" }, { NODE_ENV: "test" }, { NODE_ENV: undefined },
    { VERCEL: "1" }, { ANALYTICS_TAG_ASSISTANT: "false" },
    { VERCEL_ENV: "preview" }, { VERCEL_ENV: "production" },
    { ANALYTICS_TEST_CONTAINER_ID: "invalid" }, { ANALYTICS_TEST_MEASUREMENT_ID: undefined },
    { ANALYTICS_TEST_MEASUREMENT_ID: ids.measurementId }, { ANALYTICS_TEST_CONTAINER_ID: ids.containerId },
    { GOOGLE_ANALYTICS_ID: testIds.measurementId }, { GOOGLE_TAG_MANAGER_ID: testIds.containerId },
    { ANALYTICS_PREVIEW: "true" },
  ]) assert.equal(getAnalyticsConfig({ ...env, ...overrides }).tagAssistant, false);
  assert.equal(getAnalyticsConfig({ ...env, ANALYTICS_PREVIEW: "true" }).preview, true);
  assert.equal(cookiePolicy.reviewed, true);
});
test("both choices expire after 180 days without extension", () => {
  for (const choice of ["granted", "denied"]) {
    const raw = encodeConsent(choice, 1000);
    assert.equal(readConsent(raw, 1001).analytics, choice);
    assert.equal(readConsent(raw, 1000 + consentLifetime - 1).expiresAt, 1000 + consentLifetime);
    assert.equal(readConsent(raw, 1000 + consentLifetime), null);
  }
});
test("malformed, future, obsolete or indefinitely extended preferences are not consent", () => {
  const base = JSON.parse(encodeConsent("granted", 1000));
  for (const raw of [null, "{", "[]", JSON.stringify({ ...base, version: "old" }), JSON.stringify({ ...base, analytics: true }), JSON.stringify({ ...base, expiresAt: base.expiresAt + 1 }), encodeConsent("granted", 9000)]) {
    assert.equal(readConsent(raw, 2000), null);
  }
});

function browser(choice = "granted") {
  const scripts = new Map();
  const deletions = [];
  let raw = choice ? encodeConsent(choice) : null;
  let reloads = 0;
  globalThis.window = {
    location: { origin: "https://automatizza.es", hostname: "automatizza.es", pathname: "/", search: "", reload() { reloads++; } },
    localStorage: { getItem() { return raw; } },
  };
  globalThis.document = {
    referrer: "",
    getElementById: id => scripts.get(id),
    createElement: () => ({ remove() { scripts.delete(this.id); } }),
    head: { appendChild: script => scripts.set(script.id, script) },
    set cookie(value) { deletions.push(value); },
  };
  return { scripts, deletions, grant() { raw = encodeConsent("granted"); }, deny() { raw = encodeConsent("denied"); }, expire() { raw = encodeConsent("granted", 1); }, get reloads() { return reloads; } };
}
const commands = () => (window.dataLayer ?? []).filter(entry => typeof entry[Symbol.iterator] === "function").map(entry => [...entry]);
const events = () => (window.dataLayer ?? []).filter(entry => entry.event?.startsWith("automatizza_"));

test("local Tag Assistant still needs consent and refuses public or LAN hostnames", () => {
  for (const hostname of ["automatizza.es", "automatizza-web.vercel.app", "192.168.1.10", "localhost.example.com"]) {
    const b = browser();
    window.location.hostname = hostname;
    assert.equal(trackPage({ ...testIds, localDebug: true }, "/contacto", "granted"), false);
    assert.equal(b.scripts.size, 0);
    assert.equal(events().length, 0);
  }
  for (const hostname of ["localhost", "127.0.0.1", "[::1]"]) {
    const b = browser(null);
    window.location.hostname = hostname;
    assert.equal(trackPage({ ...testIds, localDebug: true }, "/contacto"), false);
    assert.equal(b.scripts.size, 0);
    b.grant();
    assert.equal(trackPage({ ...testIds, localDebug: true }, "/contacto", "granted"), true);
    assert.equal(b.scripts.size, 1);
    assert.equal(trackContactResult({ responseOk: true, result: { ok: true }, submissionId: "test", testMode: true }), false);
    assert.equal(events().filter(e => e.event === "automatizza_contact_success").length, 0);
    assert.equal(commands()[1][2].ad_storage, "denied");
    b.deny();
    stopAnalytics(testIds.measurementId);
    assert.equal(b.reloads, 1);
  }
});

test("unknown, denied and stale grants never load Google or queue events", () => {
  for (const choice of [undefined, "denied"]) {
    const b = browser(null);
    trackPage(ids, "/", choice);
    assert.equal(b.scripts.size, 0);
    assert.equal(window[`ga-disable-${ids.measurementId}`], true);
    assert.equal(events().length, 0);
    assert.equal(b.reloads, 0);
  }
  const b = browser("denied");
  trackPage(ids, "/", "granted");
  assert.equal(b.scripts.size, 0);
});
test("acceptance loads GTM once, with denied defaults and no standalone GA config", () => {
  const b = browser();
  // Simulate a pre-existing dataLayer push handler: never replace it.
  const layer = [];
  window.dataLayer = layer;
  trackPage(ids, "/", "granted");
  trackPage(ids, "/", "granted"); // React StrictMode / duplicate effect.
  trackPage(ids, "/proyectos/apc", "granted");
  assert.equal(window.dataLayer, layer);
  assert.equal(b.scripts.size, 1);
  assert.equal(b.scripts.get("automatizza-gtm").src, `https://www.googletagmanager.com/gtm.js?id=${ids.containerId}`);
  const queued = commands();
  assert.deepEqual(queued[0], ["consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }]);
  assert.deepEqual(queued[1], ["consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }]);
  assert.ok(!queued.some(args => ["config", "js", "event"].includes(args[0])));
  const settings = queued.find(args => args[0] === "set")[1];
  assert.equal(settings.cookie_expires, 180 * 86400);
  assert.equal(settings.cookie_update, false);
  assert.equal(settings.allow_google_signals, false);
  assert.equal(settings.allow_ad_personalization_signals, false);
  assert.equal(settings.send_page_view, false);
  assert.equal(events().length, 2);
  assert.equal(window[`ga-disable-${ids.measurementId}`], false);
});
test("acceptance after a rejected initial choice lifts the GA opt-out", () => {
  const b = browser("denied");
  trackPage(ids, "/", "denied");
  b.grant();
  assert.equal(trackPage(ids, "/", "granted"), true);
  assert.equal(window[`ga-disable-${ids.measurementId}`], false);
});
test("initial/restored consent and SPA navigation produce one page event per actual change", () => {
  browser();
  for (const path of ["/", "/", "/proyectos/apc", "/proyectos/apc", "/"]) trackPage(ids, path, "granted");
  assert.deepEqual(events().map(event => event.page_location), ["https://automatizza.es/", "https://automatizza.es/proyectos/apc", "https://automatizza.es/"]);
  const b = browser(); // A new document with remembered consent.
  trackPage(ids, "/proyectos/apc", "granted");
  assert.equal(b.scripts.size, 1);
  assert.equal(events().length, 1);
});
test("the contact route keeps one page view per visit and one confirmed conversion", () => {
  const b = browser();
  window.location.pathname = "/contacto";
  trackPage(ids, "/contacto", "granted");
  trackPage(ids, "/contacto", "granted");
  assert.equal(b.scripts.size, 1);
  assert.deepEqual(events(), [{ event: "automatizza_page_view", analytics_consent: "granted", page_location: "https://automatizza.es/contacto", page_title: "Contacto | Automatizza", page_referrer: "" }]);
  assert.equal(trackContactResult(success), true);
  assert.equal(trackContactResult(success), false);
  const lead = events().filter(e => e.event === "automatizza_contact_success");
  assert.equal(lead.length, 1);
  assert.equal(lead[0].form_id, "contact");
  assert.equal(lead[0].page_location, "https://automatizza.es/contacto");
  trackPage(ids, "/", "granted");
  trackPage(ids, "/contacto", "granted");
  trackPage(ids, "/contacto", "granted");
  assert.equal(events().filter(e => e.event === "automatizza_page_view").length, 3);
  assert.equal(b.scripts.size, 1);
  b.deny();
  assert.equal(trackContactResult({ ...success, submissionId: "after-withdrawal" }), false);
});
test("the Spanish service respects consent and does not turn visits or contact navigation into leads", () => {
  const path = "/servicios/automatizacion-de-procesos";
  const state = browser("denied");
  window.location.pathname = path;
  assert.equal(trackPage(ids, path, "denied"), false);
  assert.equal(state.scripts.size, 0);
  assert.equal(events().length, 0);
  state.grant();
  assert.equal(trackPage(ids, path, "granted"), true);
  assert.equal(trackPage(ids, path, "granted"), false);
  assert.deepEqual(events().map(e => [e.event, e.page_location, e.page_title]), [["automatizza_page_view", `https://automatizza.es${path}`, "Automatización de procesos para empresas | Automatizza"]]);
  window.location.pathname = "/contacto";
  assert.equal(trackPage(ids, "/contacto", "granted"), true);
  assert.equal(events().filter(e => e.event === "automatizza_contact_success").length, 0);
  assert.equal(state.scripts.size, 1);
  assert.equal(trackContactResult({ responseOk: false, result: { ok: false }, submissionId: "service-error", testMode: false }), false);
  assert.equal(trackContactResult({ ...success, submissionId: "service-confirmed" }), true);
  assert.equal(trackContactResult({ ...success, submissionId: "service-confirmed" }), false);
  assert.equal(events().filter(e => e.event === "automatizza_contact_success").length, 1);
  assert.ok(commands().filter(c => c[0] === "consent").every(c => c[2].ad_storage === "denied" && c[2].ad_user_data === "denied" && c[2].ad_personalization === "denied"));
});
test("the legacy home contact anchor does not record an intermediate home visit", () => {
  const b = browser();
  window.location.hash = "#contacto";
  assert.equal(trackPage(ids, "/", "granted"), false);
  assert.equal(b.scripts.size, 0);
  assert.equal(events().length, 0);
  window.location.pathname = "/contacto";
  window.location.hash = "";
  assert.equal(trackPage(ids, "/contacto", "granted"), true);
  assert.equal(trackPage(ids, "/contacto", "granted"), false);
  assert.equal(events().length, 1);
});
test("repeated page tracking, revisiting contact and a fresh document never replay a confirmed lead", () => {
  browser();
  window.location.pathname = "/contacto";
  trackPage(ids, "/contacto", "granted");
  assert.equal(events().filter(e => e.event === "automatizza_contact_success").length, 0);
  assert.equal(trackContactResult(success), true);

  for (let render = 0; render < 3; render++) trackPage(ids, "/contacto", "granted");
  trackPage(ids, "/", "granted");
  trackPage(ids, "/contacto", "granted");
  assert.equal(trackContactResult(success), false);
  assert.equal(events().filter(e => e.event === "automatizza_contact_success").length, 1);

  // A reload creates a new document. Loading it records only a page visit;
  // no previous server outcome or conversion is restored from storage.
  const reloaded = browser();
  window.location.pathname = "/contacto";
  trackPage(ids, "/contacto", "granted");
  trackPage(ids, "/contacto", "granted");
  assert.equal(reloaded.scripts.size, 1);
  assert.equal(events().filter(e => e.event === "automatizza_page_view").length, 1);
  assert.equal(events().filter(e => e.event === "automatizza_contact_success").length, 0);
});
test("arbitrary URLs, query strings, hashes and user-provided titles are excluded", () => {
  const b = browser();
  for (const path of ["/private-person@example.test", "/?email=person@example.test", "/#secret"]) trackPage(ids, path, "granted");
  assert.equal(b.scripts.size, 0);
  trackPage(ids, "/proyectos/apc", "granted");
  const layer = JSON.stringify(window.dataLayer.map(entry => entry.event ? entry : Array.from(entry)));
  assert.ok(!layer.includes("example.test"));
  assert.ok(!layer.includes("secret"));
  assert.equal(events()[0].page_title, "APC Europe | Automatizza");
  assert.equal(events()[0].page_referrer, "");
});

test("the external referrer is reduced to its origin, then SPA visits use the previous canonical page", () => {
  browser();
  document.referrer = "https://www.google.es/buscar?q=email%40example.test#fragmento";
  trackPage(ids, "/", "granted");
  trackPage(ids, "/contacto", "granted");
  trackPage(ids, "/contacto", "granted");
  trackPage(ids, "/", "granted");
  assert.deepEqual(events().map(event => event.page_referrer), [
    "https://www.google.es", "https://automatizza.es/", "https://automatizza.es/contacto",
  ]);
  assert.equal(commands().find(args => args[0] === "set")[1].page_referrer, "https://www.google.es");
});

test("unsafe referrers are dropped and full document transitions only retain known internal paths", () => {
  for (const [referrer, expected] of [
    ["https://automatizza.es/proyectos/apc?email=personal%40example.test#private", "https://automatizza.es/proyectos/apc"],
    ["https://automatizza.es/private", ""],
    ["https://person:secret@www.google.es/", ""],
    ["http://127.0.0.1/", ""],
    ["http://host.local/", ""],
    ["ftp://www.google.es/", ""],
  ]) {
    browser();
    document.referrer = referrer;
    trackPage(ids, "/contacto", "granted");
    assert.equal(events()[0].page_referrer, expected, referrer);
  }
});

test("the first consented visit recovers campaign and referrer after the legacy redirect", () => {
  const campaign = "utm_source=newsletter&utm_medium=email&utm_campaign=lanzamiento";
  const entryUrl = `https://automatizza.es/?${campaign}&email=persona%40example.test&utm_content=private#contacto`;
  const b = browser(null);
  document.referrer = "https://www.google.es/search?q=private";
  window.location.hash = "#contacto";
  let reads = 0;
  window.performance = {
    getEntriesByType: () => { reads++; return [{ name: entryUrl }]; },
  };
  assert.equal(trackPage(ids, "/", undefined), false);
  assert.equal(window.dataLayer, undefined);
  assert.equal(reads, 0);
  window.location.pathname = "/contacto";
  window.location.hash = "";
  b.grant();
  trackPage(ids, "/contacto", "granted");
  const landing = `https://automatizza.es/contacto?${campaign}`;
  assert.equal(commands().find(args => args[0] === "set")[1].page_location, landing);
  assert.equal(events()[0].page_referrer, "https://www.google.es");
  assert.equal(trackContactResult(success), true);
  trackPage(ids, "/proyectos/apc", "granted");
  assert.deepEqual(events().map(event => event.page_location), [
    landing, "https://automatizza.es/contacto", "https://automatizza.es/proyectos/apc",
  ]);
  assert.equal(events().at(-1).page_referrer, "https://automatizza.es/contacto");
  assert.equal(reads, 1);
});

test("unsafe, partial and ambiguous campaigns never enter the tracking queue", () => {
  const utms = "utm_source=newsletter&utm_medium=email&utm_campaign=lanzamiento";
  for (const query of [
    "utm_source=newsletter", utms + "&utm_campaign=lanzamiento",
    ...["persona%40example.test", "https%3A%2F%2Fexample.test", "promo-600-123-456", "promo-dni-12345678a",
      "promo-secret-xyz", "promo-abcdefab-abcd-abcd-abcd-abcdefabcdef", "promo%20mayo",
      "a".repeat(65)].map(value => utms.replace("lanzamiento", value)),
    utms.replace("newsletter", "a".repeat(41)), utms.replace("email", "a".repeat(25)),
  ]) {
    browser();
    window.location.search = `?${query}`;
    trackPage(ids, "/", "granted");
    assert.equal(events()[0].page_location, "https://automatizza.es/");
    assert.equal(commands().find(args => args[0] === "set")[1].page_location, "https://automatizza.es/");
  }
});

test("delayed consent after normal SPA navigation retains the initial campaign, with no registration", () => {
  const b = browser(null);
  const campaign = "utm_source=linkedin&utm_medium=paid_social&utm_campaign=feria-industrial-202611";
  document.referrer = "https://www.linkedin.com/posts/private?key=hidden";
  window.performance = { getEntriesByType: () => [{ name: `https://automatizza.es/?${campaign}` }] };
  trackPage(ids, "/", undefined);
  window.location.pathname = "/proyectos/apc";
  window.location.search = "?utm_source=navegacion";
  trackPage(ids, "/proyectos/apc", undefined);
  assert.equal(window.dataLayer, undefined);
  b.grant();
  assert.equal(trackPage(ids, "/proyectos/apc", "granted"), true);
  assert.equal(trackPage(ids, "/proyectos/apc", "granted"), false);
  assert.equal(events()[0].page_location, `https://automatizza.es/proyectos/apc?${campaign}`);
  assert.equal(events()[0].page_referrer, "https://www.linkedin.com");
});

test("commercial tracking cannot load GTM on loopback or Vercel Preview", () => {
  for (const origin of ["http://127.0.0.1:3003", "https://branch.vercel.app", "https://www.automatizza.es"]) {
    const b = browser();
    window.location.origin = origin;
    window.location.hostname = new URL(origin).hostname;
    assert.equal(trackPage(ids, "/", "granted"), false);
    assert.equal(b.scripts.size, 0);
    assert.equal(window.dataLayer, undefined);
  }
});

test("the server's Vercel Production configuration enables the canonical browser without client environment variables", () => {
  const { enabled, tagAssistant, measurementId, containerId } = getAnalyticsConfig(production);
  const b = browser(null);
  assert.equal(enabled, true);
  assert.equal(tagAssistant, false);
  const browserIds = { measurementId, containerId, localDebug: tagAssistant };
  assert.equal(trackPage(browserIds, "/", undefined), false);
  b.grant();
  assert.equal(trackPage(browserIds, "/", "granted"), true);
  assert.equal(b.scripts.get("automatizza-gtm").src, `https://www.googletagmanager.com/gtm.js?id=${ids.containerId}`);
});
test("withdrawal disables first, keeps the GTM queue identity, deletes cookies and unloads the document", () => {
  const b = browser();
  trackPage(ids, "/", "granted");
  const layer = window.dataLayer;
  b.deny();
  stopAnalytics(ids.measurementId);
  assert.equal(b.scripts.size, 0);
  assert.equal(window[`ga-disable-${ids.measurementId}`], true);
  assert.equal(window.dataLayer, layer);
  assert.deepEqual(commands().at(-1), ["consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }]);
  assert.equal(b.reloads, 1);
  const count = events().length;
  assert.equal(trackPage(ids, "/proyectos/apc", "granted"), false);
  assert.equal(events().length, count);
  assert.equal(b.reloads, 1);
  assert.ok(b.deletions.some(value => value.startsWith("_ga=;") && value.includes("Domain=automatizza.es")));
  assert.ok(b.deletions.some(value => value.startsWith("_ga_1Y94M3HZRB=;")));
  assert.ok(b.deletions.every(value => value.includes("Max-Age=0")));
});
test("expiry and cross-tab rejection are checked again before an event", () => {
  for (const change of ["expire", "deny"]) {
    const b = browser();
    trackPage(ids, "/", "granted");
    b[change]();
    assert.equal(trackPage(ids, "/proyectos/apc", "granted"), false);
    assert.equal(b.reloads, 1);
    assert.equal(events().length, 1);
  }
});
const success = { responseOk: true, result: { ok: true }, submissionId: "internal-retry-id", testMode: false };
test("only a confirmed success creates one contact event, with no form data or IDs", () => {
  browser();
  trackPage(ids, "/", "granted");
  assert.equal(trackContactResult({ ...success, result: { ok: true, email: "private@example.test", message: "private text" } }), true);
  assert.equal(trackContactResult(success), false);
  const leads = events().filter(event => event.event === "automatizza_contact_success");
  assert.deepEqual(leads, [{ event: "automatizza_contact_success", analytics_consent: "granted", form_id: "contact", page_location: "https://automatizza.es/", page_title: "Automatizza", page_referrer: "" }]);
  assert.ok(!JSON.stringify(leads).includes("private"));
  assert.ok(!JSON.stringify(leads).includes(success.submissionId));
});
test("errors, invalid success responses, test sends, absent or withdrawn consent do not convert", () => {
  browser();
  assert.equal(trackContactResult(success), false);
  const b = browser();
  trackPage(ids, "/", "granted");
  for (const outcome of [{ responseOk: false }, { result: { ok: false } }, { result: { ok: "true" } }, { result: {} }, { result: null }, { testMode: true }]) {
    assert.equal(trackContactResult({ ...success, ...outcome }), false);
  }
  b.deny();
  assert.equal(trackContactResult(success), false);
  assert.equal(events().filter(event => event.event === "automatizza_contact_success").length, 0);
});
test("storage-blocked consent is limited to the active document", () => {
  browser();
  window.localStorage.getItem = () => { throw new Error("blocked"); };
  assert.equal(trackContactResult(success), false);
  trackPage(ids, "/", "granted");
  assert.equal(trackContactResult(success), true);
  stopAnalytics(ids.measurementId);
  assert.equal(trackContactResult({ ...success, submissionId: "next" }), false);
});

test("real contact handler outcomes convert only after provider confirmation (no real emails)", async () => {
  const { createContactHandler } = await compiled("lib/contact/server.js");
  const { privacyPolicy } = await compiled("content/privacy.js");
  const env = {
    NODE_ENV: "production", CONTACT_FORM_ENABLED: "true",
    RESEND_API_KEY: "test-only", RESEND_DOMAIN_ID: "00000000-0000-4000-8000-000000000001",
    RESEND_FROM_EMAIL: "sender@example.test", CONTACT_TO_EMAIL: "inbox@example.test",
    CONTACT_ALLOWED_ORIGINS: "https://automatizza.es",
  };
  for (const scenario of ["validation", "honeypot", "disabled", "unverified", "provider-error", "network-error", "invalid-provider-success", "success"]) {
    browser();
    window.location.pathname = "/contacto";
    trackPage(ids, "/contacto", "granted");
    const form = {
      name: "Persona ficticia", email: "private@example.test", service: "Automatización",
      message: "Consulta ficticia, no se envía a ningún servicio.", privacy: true,
      companyWebsite: "", submissionId: "00000000-0000-4000-8000-000000000002", policyVersion: privacyPolicy.version,
    };
    if (scenario === "validation") form.email = "invalid";
    if (scenario === "honeypot") form.companyWebsite = "https://spam.example.test";
    const handler = createContactHandler({
      environment: () => ({ ...env, CONTACT_FORM_ENABLED: scenario === "disabled" ? "false" : "true" }),
      policyReady: () => true,
      fetch: async url => {
        if (String(url).includes("/domains/")) return Response.json({ id: env.RESEND_DOMAIN_ID, name: "example.test", status: scenario === "unverified" ? "pending" : "verified", capabilities: { sending: "enabled" } });
        if (scenario === "network-error") throw new Error("offline");
        return Response.json(scenario === "invalid-provider-success" ? {} : { id: "00000000-0000-4000-8000-000000000003" }, { status: scenario === "provider-error" ? 500 : 200 });
      },
    });
    const response = await handler(new Request("https://automatizza.es/api/contacto", {
      method: "POST", headers: { Origin: "https://automatizza.es", "Content-Type": "application/json" }, body: JSON.stringify(form),
    }));
    const result = await response.json();
    assert.equal(trackContactResult({ responseOk: response.ok, result, submissionId: form.submissionId, testMode: false }), scenario === "success", scenario);
    assert.equal(trackContactResult({ responseOk: response.ok, result, submissionId: form.submissionId, testMode: false }), false, `${scenario}: no duplicate conversion`);
    assert.equal(events().filter(e => e.event === "automatizza_contact_success").length, scenario === "success" ? 1 : 0, scenario);
    assert.ok(!JSON.stringify(events()).includes(form.email));
    assert.ok(!JSON.stringify(events()).includes(form.message));
  }
});

test("all four languages keep one page event per route and one GTM loader", () => {
  browser();
  const paths = ["/", "/en", "/fr", "/pt", "/contacto", "/en/contact", "/fr/contact", "/pt/contacto",
    ...["silos-spain", "apc", "la-factory-coworking"].flatMap(slug => [`/proyectos/${slug}`, `/en/projects/${slug}`, `/fr/projets/${slug}`, `/pt/projetos/${slug}`])];
  for (const path of paths) {
    window.location.pathname = path;
    assert.equal(trackPage(ids, path, "granted"), true, path);
    assert.equal(trackPage(ids, path, "granted"), false, `no render duplicate: ${path}`);
  }
  assert.equal(events().length,20);
  assert.deepEqual(events().map(e=>e.page_location),paths.map(path=>`https://automatizza.es${path}`));
  assert.equal(window.dataLayer.filter(e=>e.event==="gtm.js").length,1);
  assert.deepEqual(commands().filter(c=>c[0]==="consent").map(c=>c[2].ad_storage),["denied","denied"]);
});

test("localized contact conversions need real success and consent; language changes cannot replay a lead", () => {
  const state=browser();
  for (const [i,path] of ["/contacto","/en/contact","/fr/contact","/pt/contacto"].entries()) {
    window.location.pathname=path;
    trackPage(ids,path,"granted");
    const outcome={responseOk:true,result:{ok:true},submissionId:`localized-${i}`,testMode:false};
    assert.equal(trackContactResult({...outcome,responseOk:false}),false);
    assert.equal(trackContactResult({...outcome,result:{ok:false}}),false);
    assert.equal(trackContactResult(outcome),true);
    assert.equal(trackContactResult(outcome),false);
    if (i>0) assert.equal(trackContactResult({...outcome,submissionId:"localized-0"}),false);
  }
  assert.equal(events().filter(e=>e.event==="automatizza_contact_success").length,4);
  for(const e of events().filter(e=>e.event==="automatizza_contact_success")) assert.equal(e.form_id,"contact");
  state.deny();
  assert.equal(trackContactResult({responseOk:true,result:{ok:true},submissionId:"after-withdrawal",testMode:false}),false);
});

test("localized routes and legacy contact anchors never bypass consent or the route allowlist", () => {
  for(const path of ["/en", "/fr/contact", "/pt/projetos/apc"]) {
    const state=browser("denied");window.location.pathname=path;
    assert.equal(trackPage(ids,path,"denied"),false);assert.equal(state.scripts.size,0);
  }
  for(const path of ["/en/contact?email=private@example.test", "/es", "/en/not-published", "/fr/politica-de-privacidad"]) {
    browser();assert.equal(trackPage(ids,path,"granted"),false);
  }
  for(const path of ["/en","/fr","/pt"]) {
    browser();window.location.hash="#contacto";
    assert.equal(trackPage(ids,path,"granted"),false);
  }
});

test("translated legal pages keep consent gating and deduplicate page events", () => {
 const paths=["/en/privacy-policy","/en/cookie-policy","/en/legal-notice","/fr/politique-de-confidentialite","/fr/politique-de-cookies","/fr/mentions-legales","/pt/politica-de-privacidade","/pt/politica-de-cookies","/pt/aviso-legal"];
 for(const path of paths){const state=browser("denied");window.location.pathname=path;assert.equal(trackPage(ids,path,"denied"),false);assert.equal(state.scripts.size,0);}
 browser();
 for(const path of paths){window.location.pathname=path;assert.equal(trackPage(ids,path,"granted"),true);assert.equal(trackPage(ids,path,"granted"),false);}
 assert.equal(events().length,9);
 assert.equal(window.dataLayer.filter(e=>e.event==="gtm.js").length,1);
 assert.equal(events().filter(e=>e.event==="automatizza_contact_success").length,0);
});


test("language switches across all services record one visit each and never replay conversions", async()=>{
 const {indexableRoutes,equivalents}=await compiled("lib/i18n/routes.js");
 const {translator}=await compiled("lib/i18n/translate.js");
 for(const id of indexableRoutes.filter(id=>["process-automation","bespoke-software","artificial-intelligence"].includes(id))){
  const state=browser("denied");
  const paths=equivalents(id);
  for(const path of Object.values(paths)){window.location.pathname=path;assert.equal(trackPage(ids,path,"denied"),false);}
  assert.equal(state.scripts.size,0);assert.equal(events().length,0);
  state.grant();
  for(const [locale,path] of Object.entries(paths)){
   window.location.pathname=path;
   assert.equal(trackPage(ids,path,"granted"),true);assert.equal(trackPage(ids,path,"granted"),false);
   assert.equal(events().at(-1).page_location,`https://automatizza.es${path}`);
   const title=id==="process-automation"?"Automatización de procesos para empresas | Automatizza":id==="bespoke-software"?"Software a medida para empresas | Automatizza":"Inteligencia artificial para empresas | Automatizza";
   assert.equal(events().at(-1).page_title,translator(locale)(title));
  }
  assert.equal(events().length,4);assert.equal(state.scripts.size,1);
  window.location.pathname="/pt/contacto";trackPage(ids,"/pt/contacto","granted");
  assert.equal(events().filter(e=>e.event==="automatizza_contact_success").length,0);
  const outcome={...success,submissionId:`${id}-confirmed`};
  assert.equal(trackContactResult({...outcome,responseOk:false}),false);
  assert.equal(trackContactResult(outcome),true);assert.equal(trackContactResult(outcome),false);
  trackPage(ids,paths.en,"granted");trackPage(ids,"/pt/contacto","granted");
  assert.equal(events().filter(e=>e.event==="automatizza_contact_success").length,1);
  state.deny();stopAnalytics(ids.measurementId);
  assert.equal(trackContactResult({...success,submissionId:`${id}-denied`}),false);
  assert.equal(trackPage(ids,paths.fr,"granted"),false);assert.equal(state.scripts.size,0);
  assert.ok(commands().filter(c=>c[0]==="consent").every(c=>c[2].ad_storage==="denied"&&c[2].ad_user_data==="denied"&&c[2].ad_personalization==="denied"));
 }
});


test("every published commercial route has a nonempty analytics page title", async () => {
  const { indexableRoutes, equivalents } = await compiled("lib/i18n/routes.js");
  for (const id of indexableRoutes) for (const path of Object.values(equivalents(id))) {
    const page = analyticsPage(path);
    assert.ok(page, `missing analytics route: ${path}`);
    assert.ok(page.title.trim().length > 0, `missing analytics title: ${path}`);
  }
});

test("calculator visits are consent gated, localized and deduplicated", () => {
  const titles = {
    "/calculadora": "Calculadora de automatización | Automatizza",
    "/en/calculator": "Automation calculator | Automatizza",
    "/fr/calculateur": "Calculateur d’automatisation | Automatizza",
    "/pt/calculadora": "Calculadora de automatização | Automatizza",
  };
  for (const [path, title] of Object.entries(titles)) {
    const state = browser("denied");
    window.location.pathname = path;
    assert.equal(trackPage(ids, path, "denied"), false);
    assert.equal(state.scripts.size, 0);
    state.grant();
    assert.equal(trackPage(ids, path, "granted"), true);
    assert.equal(trackPage(ids, path, "granted"), false);
    assert.deepEqual(events().map(e => [e.page_location, e.page_title]), [[`https://automatizza.es${path}`, title]]);
    assert.equal(events().some(e => e.event === "automatizza_contact_success"), false);
  }
});

test("published blog routes are consent gated and SPA page views are deduplicated", () => {
  const crm = "/blog/crm-conectado-seguimiento-comercial";
  const b = browser(null);
  assert.equal(trackPage(ids, crm), false);
  assert.equal(b.scripts.size, 0);
  assert.equal(events().length, 0);
  b.grant();
  for (const path of [crm, "/blog", "/blog/historico", "/contacto", crm]) {
    assert.equal(trackPage(ids, path, "granted"), true);
    assert.equal(trackPage(ids, path, "granted"), false);
  }
  assert.equal(events().length, 5);
  assert.equal(b.scripts.size, 1);
  assert.equal(events()[0].page_title, "CRM conectado y seguimiento comercial | Automatizza");
  assert.equal(events()[1].page_referrer, "https://automatizza.es" + crm);
  assert.equal(events()[4].page_referrer, "https://automatizza.es/contacto");
  assert.ok(events().every(e => e.event === "automatizza_page_view"));
  b.deny();
  assert.equal(trackPage(ids, "/blog", "denied"), false);
  assert.equal(b.scripts.size, 0);
  assert.equal(b.reloads, 1);
});

test("drafts, private review, unknown blog URLs and query values cannot enter analytics", async () => {
  const { getArticles, isPublished, articlePath } = await import("../src/lib/blog/content.ts");
  const draftPaths = getArticles().filter(a => !isPublished(a)).map(a => articlePath(a));
  assert.ok(draftPaths.length > 0);
  const b = browser();
  for (const path of ["/revision-blog", "/revision-blog/crm-conectado-seguimiento-comercial", "/blog/desconocido", ...draftPaths, "/blog?email=private@example.com", "/blog#private", "/blog/crm-conectado-seguimiento-comercial?secret=123"]) {
    assert.equal(analyticsPage(path), null);
    assert.equal(trackPage(ids, path, "granted"), false);
  }
  assert.equal(events().length, 0);
  assert.equal(b.scripts.size, 0);
});

test("blog visits remain disabled on Vercel previews and after consent expiry", () => {
  const b = browser();
  window.location.origin = "https://automatizza-preview.vercel.app";
  window.location.hostname = "automatizza-preview.vercel.app";
  assert.equal(trackPage(ids, "/blog", "granted"), false);
  assert.equal(b.scripts.size, 0);
  window.location.origin = "https://automatizza.es";
  window.location.hostname = "automatizza.es";
  b.expire();
  assert.equal(trackPage(ids, "/blog", "granted"), false);
  assert.equal(events().length, 0);
});

test("generated blog allowlist exactly matches the current public editorial inventory", async () => {
  const { publicArticles, articlePath } = await import("../src/lib/blog/content.ts");
  const { blogPageTitles } = await compiled("lib/analytics/generated/blog-pages.js");
  const expected = Object.fromEntries([
    ["/blog", "Blog | Automatizza"],
    ["/blog/historico", "Archivo histórico | Automatizza"],
    ...publicArticles().map(a => [articlePath(a), a.meta_title]),
  ]);
  assert.deepEqual(blogPageTitles, expected);
});

test("campaign events require consent and send only the cover and canonical page data", () => {
  const b = browser();
  const path = "/diagnostico";
  window.location.pathname = path;
  window.location.search = "?portada=luces&email=private%40example.test";
  trackCampaignEvent("diagnostico_enviado", "luces");
  assert.equal(window.dataLayer, undefined);
  assert.equal(trackPage(ids, path, "granted"), true);
  trackCampaignEvent("diagnostico_enviado", "luces");
  assert.deepEqual(window.dataLayer.at(-1), {
    event: "diagnostico_enviado", analytics_consent: "granted", portada: "luces",
    page_location: "https://automatizza.es/diagnostico", page_title: analyticsPage(path).title, page_referrer: "",
  });
  b.deny();
  trackCampaignEvent("diagnostico_reserva_clic", "luces");
  assert.ok(!window.dataLayer.some(entry => entry.event === "diagnostico_reserva_clic"));
});
