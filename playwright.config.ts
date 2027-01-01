import { defineConfig, devices } from "@playwright/test";

// Tests run against the built site in out/, so run `npm run build` first.
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: "http://localhost:4173" },
  webServer: {
    command: "python3 -m http.server 4173 -d out",
    url: "http://localhost:4173",
    reuseExistingServer: false,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
