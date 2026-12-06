// Launch evidence (T8): screenshots of the deployed site, every page in every language,
// desktop and phone, plus the dark theme. Usage: node scripts/screenshots.mjs https://<subdomain>
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const base = process.argv[2];
if (!base) throw new Error('usage: node scripts/screenshots.mjs https://<subdomain>');
const out = 'docs/launch/screens';
mkdirSync(out, { recursive: true });
const pages = ['index', 'about', 'work', 'contact', 'no-such-page'];
const views = [
  { name: 'desktop', viewport: { width: 1280, height: 800 } },
  { name: 'phone', viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true },
];

const browser = await chromium.launch({ channel: 'chrome' });
for (const scheme of ['light', 'dark']) {
  for (const view of views) {
    const context = await browser.newContext({ ...view, colorScheme: scheme });
    const page = await context.newPage();
    await page.goto(base); // passes the host's bot check once per context
    await page.waitForLoadState('networkidle');
    for (const lang of scheme === 'light' ? ['kk', 'ru', 'en'] : ['en']) {
      for (const name of pages) {
        await page.goto(`${base}/${name}.html?lang=${lang}`);
        await page.waitForLoadState('networkidle');
        const file = `${out}/${name}-${lang}-${view.name}-${scheme}.jpg`;
        await page.screenshot({ path: file, type: 'jpeg', quality: 70, fullPage: view.name === 'desktop' && name !== 'no-such-page' });
        console.log(file);
      }
    }
    await context.close();
  }
}
await browser.close();
