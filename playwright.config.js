import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL: 'http://127.0.0.1:3177', browserName: 'chromium', launchOptions: process.env.SW_CHROMIUM_PATH ? { executablePath: process.env.SW_CHROMIUM_PATH } : {} },
  webServer: { command: 'python3 -m http.server 3177 --bind 127.0.0.1', port: 3177, reuseExistingServer: !process.env.CI },
});
