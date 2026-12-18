import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://localhost:3000',
    // Route all Playwright browser & API traffic through OWASP ZAP proxy
    proxy: process.env.ZAP_PROXY ? { server: process.env.ZAP_PROXY } : undefined,
    ignoreHTTPSErrors: true,
  },
});
