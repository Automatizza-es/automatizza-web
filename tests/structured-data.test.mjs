import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const compiled = path => import(pathToFileURL(join(process.env.STRUCTURED_DATA_TEST_BUILD, path)));
const { siteIdentityStructuredData, siteIdentityIds, serializeStructuredData, organizationIdentity, breadcrumbStructuredData, serviceStructuredData } = await compiled("lib/structured-data.js");
const { privacyPolicy } = await compiled("content/privacy.js");
const graph = siteIdentityStructuredData();
const entity = type => graph["@graph"].find(node => node["@type"] === type);

test("one website and legal organization describe one brand, with stable resolved IDs", () => {
  assert.equal(graph["@context"], "https://schema.org");
  assert.deepEqual(graph["@graph"].map(node => node["@type"]).sort(), ["Brand", "ImageObject", "Organization", "WebSite"]);
  const ids = graph["@graph"].map(node => node["@id"]);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^https:\/\/automatizza\.es\/#(?:website|organization|brand|logo)$/);
  function references(value) {
    if (!value || typeof value !== "object") return;
    if (value["@id"]) assert.ok(ids.includes(value["@id"]), `unresolved ID: ${value["@id"]}`);
    Object.values(value).forEach(references);
  }
  references(graph);
  assert.equal(entity("WebSite").publisher["@id"], entity("Organization")["@id"]);
  assert.equal(entity("WebSite").about["@id"], entity("Brand")["@id"]);
  assert.equal(entity("Organization").brand["@id"], entity("Brand")["@id"]);
  assert.equal(entity("Organization").logo["@id"], siteIdentityIds.logo);
  assert.equal(entity("Brand").logo["@id"], siteIdentityIds.logo);
  assert.equal(entity("WebSite").name, "Automatizza");
  assert.equal(entity("Brand").name, "Automatizza");
  assert.deepEqual(entity("WebSite").inLanguage, ["es", "en", "fr", "pt-PT"]);
  assert.deepEqual(siteIdentityStructuredData(), graph, "no per-language or request-dependent entities");
});

test("commercial identity matches the legal owner without exposing a registered office", () => {
  const organization = entity("Organization");
  assert.equal(organization.name, "Automatizza");
  assert.equal(organization.alternateName, "automatizza.es");
  assert.equal(organization.legalName, privacyPolicy.legalName);
  assert.equal(organization.email, privacyPolicy.rightsEmail);
  assert.equal(organization.taxID, privacyPolicy.taxId);
  assert.ok(!("address" in organization) && !("location" in organization));
  assert.ok(privacyPolicy.address.includes("Córdoba"), "legal address is preserved separately");
  const disallowed = ["founder", "foundingDate", "employee", "numberOfEmployees", "review", "aggregateRating", "award", "parentOrganization", "subOrganization", "telephone", "vatID", "potentialAction"];
  function inspect(value) {
    if (!value || typeof value !== "object") return;
    for (const [key, child] of Object.entries(value)) { assert.ok(!disallowed.includes(key), `unconfirmed property: ${key}`); inspect(child); }
  }
  inspect(graph);
});

test("the confirmed clean LinkedIn URL identifies the commercial organization and brand", () => {
  const brand = entity("Brand");
  assert.deepEqual(brand.sameAs, ["https://www.linkedin.com/company/automatizza-es/", "https://maps.app.goo.gl/65nDauz6TSzmt5Km8"]);
  const profile = new URL(brand.sameAs[0]);
  assert.equal(profile.pathname, "/company/automatizza-es/");
  assert.equal(profile.search, "");
  assert.equal(profile.hash, "");
  assert.deepEqual(entity("Organization").sameAs, brand.sameAs);
  for (const type of ["WebSite", "ImageObject"]) assert.ok(!Object.hasOwn(entity(type), "sameAs"));
});

test("publishers and providers share the homepage's commercial identity without spreading postal addresses", () => {
  const identity = organizationIdentity();
  for (const key of Object.keys(identity)) assert.deepEqual(identity[key], entity("Organization")[key]);
  assert.equal(identity.name, "Automatizza");
  assert.equal(identity.legalName, privacyPolicy.legalName);
  assert.ok(!("address" in identity) && !("location" in identity));
});

test("services and breadcrumbs use stable canonical IDs, real destinations and ordered items", () => {
  for (const [locale, path, title] of [
    ["es", "/servicios/software-a-medida", "Desarrollo de software a medida para empresas"],
    ["en", "/en/services/bespoke-software", "Bespoke software for businesses"],
    ["fr", "/fr/services/logiciel-sur-mesure", "Logiciels sur mesure pour les entreprises"],
    ["pt", "/pt/servicos/software-a-medida", "Software à medida para empresas"],
  ]) {
    const url = `https://automatizza.es${path}`;
    const service = serviceStructuredData(path, title, "A description of the visible service.");
    assert.equal(service["@type"], "Service");
    assert.equal(service["@id"], `${url}#service`);
    assert.equal(service.url, url);
    assert.deepEqual(service.provider, organizationIdentity());
    assert.ok(!JSON.stringify(service).includes("LocalBusiness"));
    const home = `https://automatizza.es${locale === "es" ? "" : `/${locale}`}`;
    const breadcrumb = breadcrumbStructuredData([{ name: "Home", url: home }, { name: title, url }]);
    assert.equal(breadcrumb["@type"], "BreadcrumbList");
    assert.equal(breadcrumb["@id"], `${url}#breadcrumb`);
    assert.deepEqual(breadcrumb.itemListElement.map(item => item.position), [1, 2]);
    assert.equal(breadcrumb.itemListElement[1].item, url);
    assert.deepEqual(JSON.parse(serializeStructuredData(service)), service);
  }
});

test("the public logo is the current brand PNG with its real dimensions", () => {
  const logo = entity("ImageObject");
  assert.equal(logo.url, "https://automatizza.es/brand/final-2026-11-11/logo-automatizza-2-marino-002B49-acero-4A9CC5.png");
  assert.equal(logo.contentUrl, logo.url);
  const png = readFileSync("public/brand/final-2026-11-11/logo-automatizza-2-marino-002B49-acero-4A9CC5.png");
  assert.equal(png.subarray(1, 4).toString(), "PNG");
  assert.equal(logo.width, png.readUInt32BE(16));
  assert.equal(logo.height, png.readUInt32BE(20));
  assert.ok(logo.width >= 112 && logo.height >= 112);
});

test("JSON-LD parses losslessly and cannot break out of its script element", () => {
  assert.deepEqual(JSON.parse(serializeStructuredData(graph)), graph);
  const input = { name: '</script><script>alert("test")</script><!--', note: "Córdoba & Automatizza" };
  const output = serializeStructuredData(input);
  assert.ok(!output.includes("<"));
  assert.deepEqual(JSON.parse(output), input);
});

test("service areas describe general geography without identifying a client as an office",()=>{
 const organization = entity("Organization");
 assert.deepEqual(organization.areaServed, [{"@type":"City",name:"Castelldefels"},{"@type":"AdministrativeArea",name:"Baix Llobregat"},{"@type":"AdministrativeArea",name:"Barcelona"},{"@type":"Country",name:"España"}]);
 assert.ok(!("address" in organization) && !("location" in organization));
 for (const value of ["Párroco", "Pineda", "14014", "08860", "La Factory"]) assert.ok(!JSON.stringify(graph).includes(value));
 assert.ok(!JSON.stringify(graph).includes("LocalBusiness"));
});
