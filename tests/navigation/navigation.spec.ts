import { test as base, expect, type Page } from "@playwright/test";

// Every test gets a clean browser context. Verify rendered content, not just
// URL/title changes: App Router can update metadata before React commits main.
const test = base.extend<{ browserHealth: void }>({
  browserHealth: [async ({ page, baseURL }, use, testInfo) => {
    const errors: string[] = [];
    const network: object[] = [];
    page.on("pageerror", error => errors.push(`pageerror: ${error.message}`));
    page.on("console", message => {
      if (message.type() === "error") errors.push(`console: ${message.text()}`);
    });
    page.on("requestfailed", request => {
      if (request.url().startsWith(baseURL!) && request.failure()?.errorText !== "net::ERR_ABORTED") {
        errors.push(`request: ${request.method()} ${new URL(request.url()).pathname}: ${request.failure()?.errorText}`);
      }
    });
    page.on("response", response => {
      if (!response.url().startsWith(baseURL!)) return;
      const request = response.request();
      const url = new URL(response.url());
      const type = response.headers()["content-type"] ?? "";
      network.push({ path: url.pathname, rsc: url.searchParams.has("_rsc"), status: response.status(), type });
      if (response.status() >= 400) errors.push(`HTTP ${response.status()}: ${url.pathname}`);
      if (request.headers().rsc === "1" && !type.includes("text/x-component")) errors.push(`Unexpected RSC response: ${type} ${url.pathname}`);
    });
    await use();
    await testInfo.attach("navigation-network", { body: JSON.stringify(network, null, 2), contentType: "application/json" });
    expect(errors, "JavaScript, hydration, resources and RSC responses").toEqual([]);
  }, { auto: true }],
});

const services = [
  ["/servicios/automatizacion-de-procesos", "Automatización de procesos empresariales."],
  ["/servicios/software-a-medida", "Desarrollo de software a medida para empresas."],
  ["/servicios/inteligencia-artificial-para-empresas", "Inteligencia artificial para empresas."],
] as const;
const projects = [
  ["/proyectos/silos-spain", "De procesos dispersos a una gestión conectada."],
  ["/proyectos/apc", "Cada recogida registrada. Cada viaje bajo control."],
  ["/proyectos/la-factory-coworking", "Un espacio compartido. Una gestión mucho más sencilla."],
] as const;
async function rendered(page: Page, path: string, heading: string) {
  await expect(page).toHaveURL(url => url.pathname === path);
  await expect(page.locator("main h1")).toHaveText(heading);
  await expect(page.locator("main h1")).toBeVisible();
  await expect(page.locator("main")).toHaveCount(1);
}
const homeHeading = "La tecnología debería adaptarse a ti. No al revés.";

async function rejectOptionalCookies(page: Page) {
  // Production has real consent UI; isolated builds deliberately disable GA.
  // Exercise the visitor's choice through the UI, never seed storage or force
  // clicks through an overlay. Acceptance/withdrawal have separate regressions.
  if (new URL(page.url()).hostname !== "automatizza.es") return;
  const banner = page.getByRole("complementary", { name: "Preferencias de cookies" });
  await expect(banner).toBeVisible();
  await banner.getByRole("button", { name: "Rechazar cookies", exact: true }).click();
  await expect(banner).not.toBeVisible();
}

for (const [path, heading] of [...services, ...projects]) {
  test(`direct access and reload: ${path}`, async ({ page }) => {
    await page.goto(path);
    await rejectOptionalCookies(page);
    await rendered(page, path, heading);
    await page.reload();
    await rendered(page, path, heading);
  });
}
for (const [path, heading] of services) {
  test(`homepage → service → back → forward: ${path}`, async ({ page }) => {
    await page.goto("/");
    await rejectOptionalCookies(page);
    await rendered(page, "/", homeHeading);
    // This existing services list exists on main as well as the SEO branch.
    await page.locator(`main a[href="${path}"]`).first().click();
    await rendered(page, path, heading);
    await page.goBack();
    await rendered(page, "/", homeHeading);
    await page.goForward();
    await rendered(page, path, heading);
  });
}
test("project navigation commits the corresponding content", async ({ page }) => {
  await page.goto(projects[0][0]);
  await rejectOptionalCookies(page);
  await rendered(page, ...projects[0]);
  for (const [path, heading] of projects.slice(1)) {
    await page.locator(`main a[href="${path}"]`).click();
    await rendered(page, path, heading);
  }
  await page.goBack();
  await rendered(page, ...projects[1]);
  await page.goForward();
  await rendered(page, ...projects[2]);
});
test("an in-flight RSC transition is awaited until the service is visible", async ({ page }) => {
  const [path, heading] = services[1];
  let release!: () => void;
  let observed!: () => void;
  const pending = new Promise<void>(resolve => { observed = resolve; });
  const gate = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.pathname === path && url.searchParams.has("_rsc")) {
      observed();
      await gate;
    }
    await route.continue();
  });
  try {
    await page.goto("/");
    await rejectOptionalCookies(page);
    await rendered(page, "/", homeHeading);
    await page.locator(`main a[href="${path}"]`).first().click();
    await pending;
    // The old view during an unfinished request is not a failed navigation.
    await expect(page.locator("main h1")).toHaveText(homeHeading);
    release();
    await rendered(page, path, heading);
  } finally {
    release();
    await page.unrouteAll({ behavior: "wait" });
  }
});
test("language selection renders all four homepages", async ({ page }) => {
  await page.goto("/");
  await rejectOptionalCookies(page);
  await rendered(page, "/", homeHeading);
  const languages = [
    ["English", "/en", "en", /technology/i],
    ["Français", "/fr", "fr", /technologie/i],
    ["Português", "/pt", "pt-PT", /tecnologia/i],
    ["Español", "/", "es", /tecnología/i],
  ] as const;
  for (const [name, path, lang, heading] of languages) {
    await page.locator("header details").filter({ has: page.locator("summary[aria-label^='Idioma'], summary[aria-label^='Language'], summary[aria-label^='Langue']") }).locator("summary").click();
    await page.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(url => url.pathname === path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("main h1")).toContainText(heading);
    await expect(page.locator("main h1")).toBeVisible();
  }
});
test("mobile menu opens, navigates and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile viewport only");
  await page.goto(services[1][0]);
  await rejectOptionalCookies(page);
  await rendered(page, ...services[1]);
  const menu = page.locator("details.mobile-navigation");
  await menu.locator("summary").click();
  await expect(menu).toHaveAttribute("open", "");
  await page.getByRole("navigation", { name: "Navegación móvil", exact: true }).getByRole("link", { name: "Contacto", exact: true }).click();
  await rendered(page, "/contacto", "¿Hay algún proceso de tu empresa que podría funcionar mejor?");
  await expect(page.locator("details.mobile-navigation")).not.toHaveAttribute("open", "");
});
