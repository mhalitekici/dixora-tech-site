import { resolve } from "node:path";
import { defineConfig, devices } from "@playwright/test";

const port = 3146;
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./tests",
  outputDir: "test-results",
  timeout: 45_000,
  workers: process.platform === "win32" ? 1 : 3,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: `npm run start -- --hostname localhost --port ${port}`,
    url: baseURL,
    env: {
      LEADS_MODE: "local",
      LEADS_LOCAL_DIRECTORY: resolve(".local/test-leads"),
      SITE_INDEXABLE: "false",
    },
    reuseExistingServer: false,
    timeout: 90_000,
  },
});
