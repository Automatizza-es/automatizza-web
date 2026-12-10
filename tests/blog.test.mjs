import test from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { getArticles, publicArticles, isPublished, validateArticle, reviewEnabled, articleDate, articlePath, historicalHref, imagePath, compareHistoricalArticles } from "../src/lib/blog/content.ts";
import { archivePagination, archivePagePath, resolveBlogListing } from "../src/lib/blog/pagination.ts";
const articles = getArticles();
test("public listings reject unknown or repeated categories and normalize invalid pagination", () => {
  const items = Array.from({ length: 40 }, () => ({ kind: "historico", categoria: "recursos" })).concat([{ kind: "actual", categoria: "crm" }]);
  for (const historical of [true, false]) {
    assert.equal(resolveBlogListing(items, historical, { categoria: "no-existe" }), null);
    assert.equal(resolveBlogListing(items, historical, { categoria: ["recursos", "crm"] }), null);
    assert.equal(resolveBlogListing(items, historical, { pagina: ["1", "2"] }), null);
  }
  for (const pagina of ["0", "-1", "1.5", "NaN", "Infinity", "texto", "", "1", "01", "9007199254740992"]) {
    assert.equal(resolveBlogListing(items, true, { pagina }).redirect, "/blog/historico", pagina);
  }
  assert.equal(resolveBlogListing(items, true, { pagina: "999" }).redirect, "/blog/historico?pagina=3");
  assert.equal(resolveBlogListing(items, true, { pagina: "02" }).redirect, "/blog/historico?pagina=2");
  assert.equal(resolveBlogListing(items, true, { pagina: "2" }).redirect, undefined);
  assert.equal(resolveBlogListing(items, true, { categoria: "recursos", pagina: "2" }).canonicalPath, "/blog/historico?categoria=recursos&pagina=2");
  assert.equal(resolveBlogListing(items, true, { categoria: "", pagina: "1", utm_source: "newsletter" }).redirect, "/blog/historico?utm_source=newsletter");
  assert.equal(resolveBlogListing(items, false, { categoria: "crm", pagina: "2" }).redirect, "/blog?categoria=crm");
  assert.equal(resolveBlogListing(items, false, { categoria: "crm" }).canonicalPath, "/blog?categoria=crm");
});
test("ningún histórico sin portada precede a uno con portada en el orden global paginado", () => {
  const historical = publicArticles().filter(a => a.kind === "historico").sort(compareHistoricalArticles);
  assert.ok(historical.some(a => a.image) && historical.some(a => !a.image));
  const globalOrder = [];
  for (let page = 1; page <= archivePagination(historical.length).pages; page++) {
    const { start, end } = archivePagination(historical.length, page);
    globalOrder.push(...historical.slice(start, end));
  }
  assert.equal(new Set(globalOrder.map(a => a.slug)).size, historical.length);
  let foundWithoutImage = false;
  for (const article of globalOrder) {
    if (!article.image) foundWithoutImage = true;
    else assert.equal(foundWithoutImage, false, `Portada después de un artículo sin imagen: ${article.slug}`);
  }
  for (let i = 1; i < globalOrder.length; i++) {
    const previous = globalOrder[i - 1], current = globalOrder[i];
    if (Boolean(previous.image) === Boolean(current.image)) {
      assert.ok(previous.fecha_original >= current.fecha_original, `Fecha fuera de orden: ${current.slug}`);
    }
  }
});
test("el histórico prioriza portada y fecha original, sin usar la fecha de migración", () => {
  const fixture = [
    { slug: "sin-reciente", image: null, fecha_original: "2022-01-01", publishedAt: "2026-11-24" },
    { slug: "con-antiguo", image: "cover.webp", fecha_original: "2011-01-01", publishedAt: "2026-11-29" },
    { slug: "sin-antiguo", fecha_original: "2010-01-01", publishedAt: "2026-11-29" },
    { slug: "con-reciente", image: "cover.webp", fecha_original: "2013-01-01", publishedAt: "2026-11-24" },
  ];
  assert.deepEqual(fixture.sort(compareHistoricalArticles).map(a => a.slug), ["con-reciente", "con-antiguo", "sin-reciente", "sin-antiguo"]);
});
test("la paginación recorre 162 artículos sin duplicarlos y normaliza páginas inválidas", () => {
  const visited = [];
  for (let page = 1; page <= 9; page++) {
    const { pages, current, start, end } = archivePagination(162, page);
    assert.equal(pages, 9);
    assert.equal(current, page);
    visited.push(...Array.from({length: 162}, (_, i) => i).slice(start, end));
  }
  assert.equal(visited.length, 162);
  assert.equal(new Set(visited).size, 162);
  for (const page of [0, -1, 1.5, NaN, Infinity]) assert.equal(archivePagination(162, page).current, 1);
  assert.equal(archivePagination(162, 999).current, 9);
  assert.equal(archivePagination(0, 2).current, 1);
  assert.equal(archivePagination(19, 999).current, 2);
  assert.equal(archivePagePath(1), "/blog/historico");
  assert.equal(archivePagePath(2, "recursos"), "/blog/historico?categoria=recursos&pagina=2");
  assert.equal(archivePagePath(2, "recursos", true), "/revision-blog/historico?categoria=recursos&pagina=2");
});
test("corpus editorial completo y publicaciones coherentes", () => {
  assert.ok(articles.filter(a => a.kind === "actual").length >= 6);
  assert.ok(articles.filter(a => a.kind === "historico").length >= 13);
  assert.ok(publicArticles().every(a => !a.draft && a.publishedAt));
  assert.equal(articles.find(a => a.kind === "actual").slug, "crm-conectado-seguimiento-comercial");
});
test("publicar uno no publica los demás ni usa scheduledAt como disparador", () => {
  const first = {...articles.find(a => a.kind === "actual"), draft: true, published: false, publishedAt: null};
  const published = {...first, draft: false, published: true, publishedAt: "2026-11-24"};
  assert.doesNotThrow(() => validateArticle(published));
  assert.equal(isPublished(published), true);
  assert.equal(isPublished({...first, scheduledAt: "2020-01-01"}), false);
  assert.equal(isPublished({...published, publishedAt: "2999-01-01"}), false);
  assert.equal(isPublished(first), false);
});
test("rechaza metadatos contradictorios, fechas inválidas y migraciones no aprobadas", () => {
  const a = articles[0];
  assert.throws(() => validateArticle({...a, draft: false, published: false}));
  assert.throws(() => validateArticle({...a, published: true, draft: false, publishedAt: null}));
  assert.throws(() => validateArticle({...a, scheduledAt: "mañana"}));
  assert.throws(() => validateArticle({...a, scheduledAt: "2026-02-31"}));
  assert.throws(() => validateArticle({...a, image: "../../.env"}));
  const historic = articles.find(a => a.kind === "historico");
  const published = {...historic, migrationApproved: false, published: true, draft: false, publishedAt: "2026-11-24"};
  assert.equal(isPublished(published), false);
  assert.throws(() => validateArticle(published));
  assert.doesNotThrow(() => validateArticle({...published, migrationApproved: true}));
  assert.equal(articleDate(published), historic.fecha_original);
});
test("la revisión nunca se activa en producción, ni por accidente", () => {
  for (const env of [{}, {BLOG_REVIEW_ENABLED:"true", NODE_ENV:"production"}, {BLOG_REVIEW_ENABLED:"true", VERCEL_ENV:"production"}, {BLOG_REVIEW_ENABLED:"true", VERCEL_ENV:"production", NODE_ENV:"development"}]) assert.equal(reviewEnabled(env), false);
  assert.equal(reviewEnabled({BLOG_REVIEW_ENABLED:"true", VERCEL_ENV:"preview"}), true);
  assert.equal(reviewEnabled({BLOG_REVIEW_ENABLED:"true", NODE_ENV:"development"}), true);
});
test("rutas estables, autoría y metadatos históricos completos", () => {
  assert.equal(new Set(articles.map(a => articlePath(a))).size, articles.length);
  assert.ok(articles.every(a => a.autoria === "María José López" && (a.image ? a.imageAlt : a.kind === "historico") && a.meta_description));
  assert.ok(articles.filter(a => a.kind === "historico").every(a => a.fecha_original && a.nota_historica && a.url_actual.startsWith("https://mjlopezz.com/")));
});

test("solo los históricos admiten portada ausente; una portada siempre exige texto alternativo", () => {
  const historical = articles.find(a => a.kind === "historico");
  const modern = articles.find(a => a.kind === "actual");
  for (const value of [null, undefined]) {
    assert.doesNotThrow(() => validateArticle({...historical, image: value, imageAlt: value}));
    assert.throws(() => validateArticle({...modern, image: value, imageAlt: value}));
    assert.throws(() => validateArticle({...modern, imageAlt: value}));
    assert.throws(() => validateArticle({...historical, image: modern.image, imageAlt: value}));
  }
  assert.throws(() => validateArticle({...historical, image: "", imageAlt: null}));
  assert.throws(() => validateArticle({...historical, image: null, imageAlt: "Una portada inexistente"}));
  assert.throws(() => imagePath({...historical, image: null}));
});

test("los enlaces de revisión y publicación parcial preservan la URL histórica exacta", () => {
  const historical = {...articles.find(a => a.kind === "historico"), draft: true, published: false,
    publishedAt: null, migrationApproved: false, url_actual: "https://mjlopezz.com/2011/12/ruta-original/"};
  const path = articlePath(historical);
  for (const href of [path, `${path}/`, `https://automatizza.es${path}`]) {
    assert.equal(historicalHref(href, [historical], true), articlePath(historical, true));
    assert.equal(historicalHref(href, [historical]), historical.url_actual);
  }
  assert.equal(historicalHref(`${path}?lang=es#referencias`, [historical]), `${historical.url_actual}?lang=es#referencias`);
  const published = {...historical, draft: false, published: true, migrationApproved: true, publishedAt: "2026-11-25"};
  assert.equal(historicalHref(path, [published]), path);
  assert.equal(historicalHref("https://example.org/original", [historical]), "https://example.org/original");
});

test("rechaza destinos de migración que no coinciden con la ruta canónica", () => {
  const historical = articles.find(a => a.kind === "historico");
  assert.throws(() => validateArticle({...historical, canonical: "https://otro.example/articulo"}));
  assert.throws(() => validateArticle({...historical, url_propuesta: "https://automatizza.es/blog/historico/otro"}));
});

test("crear un borrador moderno sigue siendo válido con históricos sin portada en el catálogo", () => {
  const fixture = mkdtempSync(join(tmpdir(), "automatizza-blog-new-"));
  try {
    cpSync("content/blog", join(fixture, "content/blog"), {recursive: true});
    const script = resolve("scripts/blog.mjs");
    const create = spawnSync(process.execPath, [script, "new", "prueba-borrador-local"], {cwd: fixture, encoding: "utf8"});
    assert.equal(create.status, 0, create.stderr);
    const check = spawnSync(process.execPath, [script, "check"], {cwd: fixture, encoding: "utf8"});
    assert.equal(check.status, 0, check.stderr);
    assert.ok(check.stdout.includes(`${articles.length+1} artículos válidos`));
  } finally { rmSync(fixture, {recursive: true, force: true}); }
});
