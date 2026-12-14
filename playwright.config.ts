import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:8788";
export default defineConfig({
  webServer: {
    command: "npx wrangler pages dev --ip 127.0.0.1 --port 8788",
    url: baseURL + "/api/health",
    reuseExistingServer: true,
  },
  use: { baseURL, channel: "chrome", viewport: { width: 375, height: 812 } },
});
