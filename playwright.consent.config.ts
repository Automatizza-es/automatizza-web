import { defineConfig, devices } from "@playwright/test";

// Explicit production consent checks: accepting in these fresh test contexts
// loads real analytics. Ordinary navigation tests reject optional cookies.
export default defineConfig({
  testDir: "./tests/consent",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  workers: 1,
  retries: 0,
  reporter: "list",
  outputDir: process.env.CONSENT_OUTPUT_DIR ?? "test-results/consent",
  use: {
    baseURL: "https://automatizza.es",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
