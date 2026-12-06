# Akezhan Amanzhol — personal website (KK / RU / EN)

Live site: https://akezhan.page.gd

This repository holds the files of release `v1.0` (6 December 2026).

Static personal website for Software Engineering, TSIS #01 (KBTU).
Plain HTML, CSS and JavaScript. No build step, no framework, no third-party requests.

## What it does

- Four pages: Home, About, Work, Contact, plus a custom `404.html`.
- Three languages (Kazakh, Russian, English). Switch in the header; the choice is kept in `localStorage`; `?lang=kk|ru|en` forces a language.
- Responsive layout with a mobile menu, light and dark colour schemes, animations that respect `prefers-reduced-motion`.
- Contact form that validates input and opens the visitor's own e-mail app. No data is stored on the site.

## Project layout

```
site/                 everything that is uploaded to the host
  index.html about.html work.html contact.html 404.html
  assets/css/style.css
  assets/js/boot.js          head script: picks language before first paint
  assets/js/translations-en.js  ALL visible text in English (included in every page)
  assets/js/translations-ru.js  the same keys in Russian (loaded on demand)
  assets/js/translations-kk.js  the same keys in Kazakh (loaded on demand)
  assets/js/config.js        contact address (split in two parts)
  assets/js/site.js          language switching, mobile menu
  assets/js/contact.js       contact form
  assets/img/                logo.svg, favicon.svg (owner's monogram, generated with ChatGPT), orbit.svg (illustration)
  .htaccess robots.txt
scripts/              check.mjs (static checks), serve.mjs (local server)
tests/                Playwright suite (26 tests)
docs/                 requirements, design, privacy, test report, AI evidence, checkpoint map (CHECKPOINTS.md)
```

## Commands

```bash
npm install                 # once
npx playwright install chromium   # or use system Chrome (config uses channel "chrome")
npm run serve               # http://localhost:4173
npm run check               # translation parity, CSP, no secrets
npm test                    # check + browser tests
npm run test:engines        # same suite in Chrome, Firefox and WebKit (npx playwright install firefox webkit)
npm run check:deploy        # fails until the real contact address is set
```

## Before deploying

1. Edit `site/assets/js/config.js`: set `mailUser` and `mailDomain` to the real contact address (a dedicated address is recommended, not a personal one).
2. Run `npm run check:deploy`.
3. Review the Kazakh, Russian and English text in `site/assets/js/translations-*.js`.
4. Upload the **contents** of `site/` (including `.htaccess`) to `htdocs/` of the InfinityFree account through File Manager or FTP.
5. Open the `https://` address and run the deployed-site checklist in `docs/T6_traceability_and_tests.md`.

`404.html` uses absolute asset paths (`/assets/...`), so the site must be served from the root of the subdomain.

## Licence

Code and text: MIT licence, see `LICENSE`. No third-party components, fonts, images or icons are used. Development tools (Playwright, axe-core) and their licences are listed in `docs/T3_software_design.md`.

## AI use

Built with Claude Code and Codex. Prompts, responses and their evaluation: `docs/AI_EVIDENCE.md` and `docs/ai/`.
