import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  // BASE_URL=https://<your-subdomain> npx playwright test   runs the same suite against the deployed site
  use: { baseURL: process.env.BASE_URL || 'http://localhost:4173' },
  // ENGINES=all adds Firefox and WebKit (needs: npx playwright install firefox webkit)
  projects: [
    { name: 'chromium-desktop', use: { channel: 'chrome' } },
    ...(process.env.ENGINES === 'all'
      ? [{ name: 'firefox-desktop', use: { browserName: 'firefox' } },
         { name: 'webkit-desktop', use: { browserName: 'webkit' } }]
      : []),
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'node scripts/serve.mjs', url: 'http://localhost:4173', reuseExistingServer: true },
});
