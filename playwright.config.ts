import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/navigation",
  timeout: 45_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: "list",
  outputDir: process.env.NAVIGATION_OUTPUT_DIR ?? "test-results",
  use: {
    baseURL: process.env.NAVIGATION_BASE_URL ?? "http://127.0.0.1:3218",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
