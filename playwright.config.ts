import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT || 3200);
const browsers = (process.env.E2E_BROWSERS || "chromium").split(",");

/**
 * E2E tests run against a production build (`npm run build` first).
 * The server uses the local file lead store so form submissions are really persisted.
 * Set E2E_BROWSERS=chromium,firefox,webkit where those browsers are installed.
 */
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 45_000,
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "off" },
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/api/health`,
    reuseExistingServer: false,
    timeout: 60_000,
    env: { LEAD_STORE: "file", LEAD_FILE_PATH: "test-results/e2e-leads.ndjson", RATE_LIMIT_MAX: "50" },
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ].filter((p) => browsers.includes(p.name) || (p.name === "mobile" && browsers.includes("chromium"))),
});
