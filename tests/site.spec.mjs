import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const sandbox = { window: {} };
for (const lang of ['en', 'ru', 'kk']) {
  vm.runInNewContext(readFileSync(`site/assets/js/translations-${lang}.js`, 'utf8'), sandbox);
}
const dict = sandbox.window.SITE_I18N;

const PAGES = [
  { file: 'index.html', key: 'home', nav: 'nav.home', h1: null },
  { file: 'about.html', key: 'about', nav: 'nav.about', h1: 'about.h1' },
  { file: 'work.html', key: 'work', nav: 'nav.work', h1: 'work.h1' },
  { file: 'contact.html', key: 'contact', nav: 'nav.contact', h1: 'contact.h1' },
];
const LANGS = ['kk', 'ru', 'en'];

// Free hosting (InfinityFree) answers the first request of a new browser with a small JavaScript
// check that sets a cookie (__test) and reloads the page; the cookie is accepted only from the browser
// that passed the check. Against the deployed site, each test passes that check first, so that tests
// reading the first response (status, headers, source) see the site and not the check.
if (process.env.BASE_URL) {
  test.beforeEach(async ({ page }) => {
    await page.goto('/robots.txt');
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => window.localStorage.clear());
  });
}

async function open(page, file, lang = 'en') {
  await page.goto(`/${file}?lang=${lang}`);
}

// T-01 AC-01 AC-02
test('T-01 every page has the 4-link navigation and marks the current page', async ({ page }) => {
  for (const p of PAGES) {
    await open(page, p.file);
    const links = page.locator('nav .nav-list a');
    await expect(links).toHaveCount(4);
    await expect(page.locator('nav a[aria-current="page"]')).toHaveCount(1);
    await expect(page.locator('nav a[aria-current="page"]')).toHaveAttribute('href', p.file);
  }
});

// T-02 NFR-02
test('T-02 any page is reachable in one click from any other', async ({ page }) => {
  for (const from of PAGES) {
    for (const to of PAGES) {
      await open(page, from.file);
      await page.locator(`nav a[href="${to.file}"]`).click();
      await expect(page).toHaveURL(new RegExp(`/${to.file === 'index.html' ? '(index.html)?' : to.file}$`));
    }
  }
});

// T-03 AC-03 AC-05
test('T-03 language buttons change text, title, description and html lang', async ({ page }) => {
  await open(page, 'about.html');
  for (const lang of LANGS) {
    await page.locator(`[data-lang="${lang}"]`).click();
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toHaveText(dict[lang]['about.h1']);
    await expect(page.locator('nav a[href="work.html"]')).toHaveText(dict[lang]['nav.work']);
    await expect(page).toHaveTitle(dict[lang]['page.about.title']);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', dict[lang]['page.about.desc']);
    await expect(page.locator(`[data-lang="${lang}"]`)).toHaveAttribute('aria-pressed', 'true');
  }
});

// T-04 AC-04
test('T-04 no visible text is empty or shows a raw key in any page or language', async ({ page }) => {
  for (const p of PAGES) {
    for (const lang of LANGS) {
      await open(page, p.file, lang);
      const bad = await page.$$eval('[data-i18n]', (nodes) =>
        nodes.filter((n) => n.textContent.trim() === '' || n.textContent.trim() === n.dataset.i18n).map((n) => n.dataset.i18n));
      expect(bad, `${p.file} ${lang}`).toEqual([]);
    }
  }
});

// T-05 AC-06
test('T-05 chosen language persists across pages and reloads', async ({ page }) => {
  await open(page, 'index.html', 'en');
  await page.locator('[data-lang="kk"]').click();
  await page.locator('nav a[href="about.html"]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'kk');
  await expect(page.locator('h1')).toHaveText(dict.kk['about.h1']);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'kk');
});

// T-27 AC-06: found on the deployed site (Firefox, WebKit), where the dictionary loads slowly
test('T-27 a language choice survives leaving the page before its dictionary has loaded', async ({ page }) => {
  test.skip(!!process.env.BASE_URL, 'delays a request through a local route');
  await page.route('**/translations-kk.js', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    await route.continue().catch(() => {});
  });
  await open(page, 'index.html', 'en');
  await page.locator('[data-lang="kk"]').click();
  await page.locator('nav a[href="about.html"]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'kk');
});

// T-06 AC-07
test('T-06 ?lang= overrides the stored language', async ({ page }) => {
  await open(page, 'index.html', 'kk');
  await page.goto('/index.html?lang=ru');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('[data-i18n="home.cta.work"]')).toHaveText(dict.ru['home.cta.work']);
});

// T-07 AC-11
test('T-07 contact form rejects invalid input with messages in the current language', async ({ page }) => {
  await open(page, 'contact.html', 'ru');
  await page.locator('button[type="submit"]').click();
  await expect(page.locator('#error-name')).toHaveText(dict.ru['contact.err.name']);
  await expect(page.locator('#error-email')).toHaveText(dict.ru['contact.err.email']);
  await expect(page.locator('#error-message')).toHaveText(dict.ru['contact.err.message']);
  await expect(page.locator('#f-name')).toBeFocused();
  await expect(page.locator('#f-name')).toHaveAttribute('aria-invalid', 'true');
  await page.locator('[data-lang="kk"]').click();
  await expect(page.locator('#error-email')).toHaveText(dict.kk['contact.err.email']);
  await expect(page).toHaveURL(/contact\.html/);
});

// T-08 AC-12
test('T-08 valid contact input yields an encoded mailto link', async ({ page, browserName }) => {
  // Every engine (Google Chrome included) hands a mailto: navigation to the OS, which opens a real mail draft
  // on the tester's machine. The site opens mail by clicking its fallback link, so the test cancels that click
  // inside the page and records the link instead. The skip stays as a second guard for Firefox and WebKit.
  test.skip(browserName !== 'chromium', 'mailto: would open the system mail app; checked in Chromium');
  await page.addInitScript(() => {
    document.addEventListener('click', (event) => {
      const link = event.target.closest && event.target.closest('a[href^="mailto:"]');
      if (link) {
        event.preventDefault();
        window.__mailtoOpened = link.getAttribute('href');
      }
    }, true);
  });
  await open(page, 'contact.html', 'en');
  await page.locator('#f-name').fill('Ali & Co');
  await page.locator('#f-email').fill('ali@example.org');
  await page.locator('#f-message').fill('Hello, line one.\nLine two.');
  await page.locator('button[type="submit"]').click();
  const href = await page.locator('#contact-status a').getAttribute('href');
  // the e-mail app was asked to open with exactly this link, and the page stayed where it was
  expect(await page.evaluate(() => window.__mailtoOpened)).toBe(href);
  await expect(page).toHaveURL(/contact\.html/);
  expect(href).toMatch(/^mailto:[^?]+@[^?]+\?subject=/);
  const url = new URL(href);
  expect(url.searchParams.get('subject')).toBe(dict.en['contact.subject']);
  // RFC 6068 section 5: line breaks in the body must be CRLF (%0D%0A)
  expect(url.searchParams.get('body')).toContain('Hello, line one.\r\nLine two.');
  expect(href).toContain('%0D%0A');
  expect(url.searchParams.get('body')).toContain('Ali & Co <ali@example.org>');
  await expect(page.locator('#error-email')).toHaveText('');
});

// T-09 AC-15 AC-16 NFR-01
test('T-09 mobile menu collapses and no page scrolls sideways at 320/375/768/1280', async ({ page }) => {
  for (const width of [320, 375, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const p of PAGES) {
      for (const lang of LANGS) {
        await open(page, p.file, lang);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${p.file} ${lang} @${width}`).toBeLessThanOrEqual(0);
      }
    }
  }
  await page.setViewportSize({ width: 375, height: 800 });
  await open(page, 'index.html');
  await expect(page.locator('#site-menu')).toBeHidden();
  // AC-15: the language switcher stays visible on a phone while the menu is closed
  for (const lang of LANGS) await expect(page.locator(`[data-lang="${lang}"]`)).toBeVisible();
  await page.locator('.nav-toggle').click();
  await expect(page.locator('.nav-toggle')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#site-menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#site-menu')).toBeHidden();
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.locator('.nav-toggle')).toBeHidden();
  await expect(page.locator('#site-menu')).toBeVisible();
});

// T-10 NFR-03
test('T-10 axe finds no WCAG A/AA violations (all pages, all languages, light and dark)', async ({ page }) => {
  test.setTimeout(120000);
  for (const scheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    for (const p of PAGES) {
      for (const lang of LANGS) {
        await open(page, p.file, lang);
        const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        const summary = result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
        expect(summary, `${p.file} ${lang} ${scheme}`).toEqual([]);
      }
    }
  }
});

// T-11 NFR-03 keyboard
// WebKit on macOS moves focus to links only with Option+Tab (platform default, same as Safari)
test('T-11 skip link is the first tab stop and moves into the main content', async ({ page, browserName }) => {
  const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await open(page, 'index.html');
  await page.keyboard.press(tab);
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await page.keyboard.press(tab);
  const insideMain = await page.evaluate(() => document.getElementById('main').contains(document.activeElement));
  expect(insideMain).toBe(true);
});

// T-12 NFR-04 NFR-06 AC-17
test('T-12 no third-party requests, no cookies, pages stay small, privacy note present', async ({ page, context }) => {
  for (const p of PAGES) {
    const sizes = [];
    const hosts = new Set();
    const onResponse = async (r) => {
      hosts.add(new URL(r.url()).host);
      // Firefox under Playwright cannot hand over a brotli-compressed body (the deployed host uses br);
      // then count the transferred size, which is smaller, so the 60 KB limit is checked less strictly there
      const body = await r.body().catch(() => null);
      sizes.push(body ? body.length : (await r.request().sizes()).responseBodySize);
    };
    page.on('response', onResponse);
    await open(page, p.file);
    await page.waitForLoadState('networkidle');
    page.off('response', onResponse);
    expect([...hosts]).toEqual([new URL(page.url()).host]);
    expect(sizes.reduce((a, b) => a + b, 0), p.file).toBeLessThan(60 * 1024);
    for (const lang of LANGS) {
      await page.locator(`[data-lang="${lang}"]`).click();
      await expect(page.locator('[data-i18n="footer.privacy"]')).toHaveText(dict[lang]['footer.privacy']);
    }
  }
  // a free host may add its own bot-filter cookie (commonly __test); the site itself sets none
  expect((await context.cookies()).filter((c) => c.name !== '__test')).toEqual([]);
});

// T-13 definition of done
test('T-13 no console errors or failed requests on any page', async ({ page }) => {
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => errors.push(`failed: ${r.url()}`));
  for (const p of PAGES) {
    for (const lang of LANGS) {
      await open(page, p.file, lang);
      // let the browser finish the favicon request, otherwise the next navigation aborts it
      await page.waitForLoadState('networkidle');
    }
  }
  expect(errors).toEqual([]);
});

// T-14 NFR-05
test('T-14 CSP present, no inline scripts, no external links without noopener', async ({ page }) => {
  for (const p of PAGES) {
    await open(page, p.file);
    await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
    await expect(page.locator('script:not([src])')).toHaveCount(0);
    const unsafe = await page.$$eval('a[href^="http"]', (as) => as.filter((a) => !/noopener/.test(a.rel)).length);
    expect(unsafe).toBe(0);
  }
});

// T-15 AC-19
test('T-15 reduced motion switches animations off', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, 'index.html');
  for (const sel of ['.reveal', '.orb', '.btn']) {
    const name = await page.locator(sel).first().evaluate((el) => getComputedStyle(el).animationName);
    expect(name, sel).toBe('none');
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, 'index.html');
  expect(await page.locator('.orb').evaluate((el) => getComputedStyle(el).animationName)).toBe('drift');
});

// T-16 AC-18
test('T-16 unknown URL returns the custom 404 page with a link home', async ({ page }) => {
  const response = await page.goto('/no/such/page.html?lang=en');
  expect(response.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText(dict.en['notfound.h1']);
  await expect(page.locator('main a.btn')).toHaveAttribute('href', '/index.html');
  await expect(page.locator('.brand img')).toBeVisible();
});

// T-17 AC-13
test('T-17 contact page source contains no e-mail address', async ({ page }) => {
  const response = await page.goto('/contact.html');
  expect(await response.text()).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.-]+/);
});

// T-18 NFR-07 / T5: encoding and Kazakh characters
test('T-18 UTF-8 is declared and Kazakh letters are present and rendered', async ({ page }) => {
  const response = await page.goto('/about.html?lang=kk');
  // Apache writes UTF-8 in capitals, the local server in lower case; both are valid
  expect(response.headers()['content-type'].toLowerCase()).toContain('charset=utf-8');
  expect(await page.evaluate(() => document.characterSet)).toBe('UTF-8');
  const text = await page.locator('main').innerText();
  for (const ch of ['ә', 'ғ', 'қ', 'ң', 'ө', 'ұ', 'ү', 'і']) expect(text.toLowerCase()).toContain(ch);
  // a glyph that no font can draw is wider than a real letter, so compare against a missing-glyph reference
  const drawable = await page.evaluate(() => {
    const c = document.createElement('canvas').getContext('2d');
    c.font = '32px system-ui, sans-serif';
    const missing = c.measureText('\u{10FFFF}').width;
    return ['ә', 'ғ', 'қ', 'ң', 'ө', 'ұ', 'ү', 'і', 'һ'].map((ch) => [ch, c.measureText(ch).width !== missing]);
  });
  expect(drawable.filter(([, ok]) => !ok)).toEqual([]);
});

// T-19 FR-02 / NFR-02: found by manual measurement during review (see docs/AI_EVIDENCE.md, exchange 5)
test('T-19 translated text is in place before first paint, even on a slow network', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'network throttling uses the Chrome DevTools Protocol, which exists only in Chromium');
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 300, downloadThroughput: 100 * 1024, uploadThroughput: 100 * 1024 });
  await page.addInitScript(() => {
    window.__t = {};
    new MutationObserver(() => {
      const el = document.querySelector('[data-i18n="home.lead"]');
      if (el && /[әғқңөұүһі]/i.test(el.textContent) && window.__t.translated === undefined) window.__t.translated = performance.now();
    }).observe(document, { childList: true, subtree: true, characterData: true });
    new PerformanceObserver((list) => {
      list.getEntries().forEach((e) => e.name === 'first-contentful-paint' && (window.__t.paint = e.startTime));
    }).observe({ type: 'paint', buffered: true });
  });
  await page.goto('/index.html?lang=kk');
  await page.waitForFunction(() => window.__t.paint !== undefined);
  const t = await page.evaluate(() => window.__t);
  expect(t.translated, 'text was never translated').toBeDefined();
  expect(t.translated, `translated at ${t.translated} ms but first paint at ${t.paint} ms`).toBeLessThanOrEqual(t.paint);
});

// T-20 safety net for T-19: the page must never stay hidden if a script fails
test('T-20 page becomes visible even if the translation script fails to load', async ({ page }) => {
  await page.route('**/translations-*.js', (route) => route.abort());
  await page.goto('/index.html?lang=kk');
  await expect(page.locator('h1')).toBeVisible({ timeout: 5000 });
});

// T-21 NFR-04: only an explicit choice is stored
test('T-21 an auto-detected language is not stored, an explicit click is', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'ru-RU' });
  const page = await context.newPage();
  await page.goto('/index.html');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  expect(await page.evaluate(() => localStorage.getItem('site-lang'))).toBeNull();
  await page.locator('[data-lang="en"]').click();
  expect(await page.evaluate(() => localStorage.getItem('site-lang'))).toBe('en');
  await context.close();
});

// T-22 graceful degradation: if boot.js is missing the site must still work in English
test('T-22 site stays usable and error-free when boot.js fails to load', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/boot.js', (route) => route.abort());
  await page.goto('/index.html');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('nav a[href="about.html"]')).toBeVisible();
  await page.locator('nav a[href="about.html"]').click();
  await expect(page.locator('h1')).toHaveText(dict.en['about.h1']);
  expect(errors).toEqual([]);
});

// T-23 AC-08 AC-09 AC-10: the expected content blocks exist in every language
test('T-23 Home, About and Work show all their content blocks in every language', async ({ page }) => {
  const expected = { 'index.html': 3, 'about.html': 7, 'work.html': 3 };
  for (const [file, count] of Object.entries(expected)) {
    for (const lang of LANGS) {
      await open(page, file, lang);
      const selector = file === 'index.html' ? 'main a.card' : 'main section.card';
      await expect(page.locator(selector), `${file} ${lang}`).toHaveCount(count);
      for (const heading of await page.locator('main h1, main h2, main h3').all()) {
        expect((await heading.innerText()).trim()).not.toBe('');
      }
    }
  }
  await open(page, 'index.html', 'ru');
  await expect(page.locator('main h1')).toHaveText('Akezhan Amanzhol');
  await expect(page.locator('main a.card')).toHaveCount(3);
  const hrefs = await page.locator('main a.card').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(hrefs).toEqual(['about.html', 'work.html', 'contact.html']);
});

// T-24 NFR-01: touch targets of at least 44 px on a phone
test('T-24 interactive elements are at least 44 px high on a 375 px screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  for (const p of PAGES) {
    await open(page, p.file);
    await page.locator('.nav-toggle').click();
    const small = await page.$$eval('a.btn, button, .nav-list a, input, textarea', (els) =>
      els.filter((e) => e.offsetParent !== null && e.getBoundingClientRect().height < 43.5).map((e) => e.outerHTML.slice(0, 60)));
    expect(small, p.file).toEqual([]);
  }
});

// T-25 AC-09 AC-10 AC-14 (course slides 34-35): the required content is there in every language
test('T-25 About and Work carry the required content: education, subjects, achievements, activities, projects, links', async ({ page }) => {
  for (const lang of LANGS) {
    await open(page, 'about.html', lang);
    // slide 34: KBTU and the previous school
    await expect(page.locator('main .timeline > li'), `education ${lang}`).toHaveCount(2);
    expect(await page.locator('main .list-desc > li').count(), `subjects ${lang}`).toBeGreaterThanOrEqual(6);
    for (const key of ['about.ach.h', 'about.extra.h', 'about.lang.h', 'about.int.h', 'about.plan.h']) {
      await expect(page.locator(`[data-i18n="${key}"]`)).toHaveText(dict[lang][key]);
    }
    await open(page, 'work.html', lang);
    expect(await page.locator('main .projects > li').count(), `projects ${lang}`).toBeGreaterThanOrEqual(5);
    await open(page, 'contact.html', lang);
    await expect(page.locator('main .link-list a')).toHaveCount(3);
  }
  // every outgoing link is HTTPS and cannot reach back into this page
  for (const p of PAGES) {
    await open(page, p.file);
    for (const a of await page.locator('a[href^="http"]').all()) {
      expect(await a.getAttribute('href')).toMatch(/^https:\/\//);
      expect(await a.getAttribute('rel')).toBe('noopener noreferrer');
    }
  }
});

const withheld = (b64) => new RegExp(Buffer.from(b64, 'base64').toString('utf8'), 'i');

// T-26 AC-20 NFR-04 (course slide 10): no private identifiers in any visible text, in any language
test('T-26 no phone number, grades, GPA, unapproved employer name or unannounced employer product is published', async ({ page }) => {
  const forbidden = [/\+?7[\s-]?\(?7\d\d\)?[\s-]?\d{3}[\s-]?\d\d[\s-]?\d\d/, /\bGPA\b/i, /\b[0-4][.,]\d\s*\/\s*4[.,]0\b/, withheld('QmVJblRlY2g='),
    // names that must stay off the site are stored encoded, so that the source does not repeat them
    withheld('c2ltdWxhdG9y'), withheld('aW50YWtl'), withheld('0YHQuNC80YPQu9GP0YLQvtGA')];
  for (const p of [...PAGES, { file: '404.html' }]) {
    for (const lang of LANGS) {
      await open(page, p.file, lang);
      const text = await page.locator('body').innerText();
      for (const re of forbidden) expect(text, `${p.file} ${lang} ${re}`).not.toMatch(re);
    }
  }
});
