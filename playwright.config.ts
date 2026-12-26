import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3100);
const baseURL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "off",
    // Prefer a preinstalled Chromium when one is provided (CI images, sandboxes).
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        // The deployed static files (build first with `pnpm run build:cloudflare`, as test:e2e does).
        command: `node scripts/serve-static.mjs`,
        env: { PORT: String(PORT) },
        url: `${baseURL}/en`,
        // Never reuse a server that might be serving an older build.
        reuseExistingServer: false,
        timeout: 120_000,
      },
});
