# T6. Testing, security and quality

## 1. Requirements traceability

Every acceptance criterion (AC) and non-functional requirement (NFR) from `T1_requirements.md` is mapped to at least one executed test. Results come from the last full local run on 2026-12-06 (`npm test`: static checks plus 27 browser tests in Google Chrome) and the three-engine run of the same day (section 2.1). Deployed-site results are in section 6.

| Requirement | Acceptance criterion | Test(s) | Result (2026-12-06) |
|---|---|---|---|
| FR-01 | AC-01 four-link navigation on every page | T-01, T-02 | Pass |
| FR-01 | AC-02 `aria-current` on the current link | T-01 | Pass |
| FR-02 | AC-03 text, title and description change | T-03 | Pass |
| FR-02 | AC-04 identical key sets, every used key exists | static check, T-04, T-23 | Pass |
| FR-02 | AC-05 `<html lang>` follows the language | T-03, T-05 | Pass |
| FR-03 | AC-06 language persists across pages and reloads | T-05 | Pass |
| FR-03 | AC-07 `?lang=` overrides the stored value | T-06 | Pass |
| FR-04 | AC-08 Home: name, role, introduction, now, three cards | T-23 | Pass |
| FR-05 | AC-09 About: education, subjects, achievements, activities, languages, interests, plans | T-23, T-25 | Pass |
| FR-06 | AC-10 Work: role, at least five projects, safe HTTPS links | T-23, T-25, T-14 | Pass |
| FR-07 | AC-11 invalid form shows translated errors, no navigation | T-07 | Pass |
| FR-07 | AC-12 valid form opens an encoded `mailto:` with CRLF body | T-08 | Pass |
| FR-07 | AC-13 no e-mail address in the HTML source | T-17, static check | Pass |
| FR-07 | AC-14 GitHub, LinkedIn and Telegram links | T-25 | Pass |
| FR-08 | AC-15 menu collapses at 375 px, language buttons stay visible | T-09 | Pass |
| FR-08 | AC-16 no horizontal scroll at 320/375/768/1280 px | T-09 | Pass |
| FR-09 | AC-17 privacy statement and credits in every language | T-12, T-04 | Pass |
| FR-10 | AC-18 custom 404 with a link home | T-16 | Pass |
| FR-11 | AC-19 reduced motion switches animations off | T-15 | Pass |
| NFR-04 | AC-20 no phone, GPA, grades or unapproved employer | T-26 | Pass |
| FR-01 to FR-11 | AC-21 the same behaviour on the public HTTPS site | section 6, live run 3 | Pass (2026-12-06) |
| NFR-01 | no sideways scroll, touch targets at least 44 px | T-09, T-24 | Pass |
| NFR-02 | one-click navigation and language switch, clear errors | T-02, T-03, T-07, manual test (section 7) | Pass (automated and manual) |
| NFR-03 | WCAG A/AA, keyboard, skip link | T-10, T-11 | Pass |
| NFR-04 | no third-party requests or cookies, explicit storage only | T-12, T-21, T-26 | Pass |
| NFR-05 | CSP, no inline scripts, no secrets, `noopener` | T-14, T-17, static check | Pass |
| NFR-06 | under 60 KB per page, zero third-party requests | T-12 | Pass |
| NFR-07 | text in dictionaries, file-size limits | static check | Pass |
| NFR-08 | Chromium, Firefox, WebKit | `npm run test:engines` (section 2.1) | Pass |
| Robustness | no flash of English, graceful failure of scripts | T-19, T-20, T-22 | Pass |
| Encoding (T5) | UTF-8, Kazakh letters render | T-18 | Pass |

## 2. Executed tests

The suite is `tests/site.spec.mjs` (Playwright and axe-core). Static checks are in `scripts/check.mjs` (`CHECK OK: 118 keys x 3 languages, 5 pages`). Run on 2026-12-06 in Google Chrome on macOS against the local server; times from `test-results/results.json` (T-27 was added later and runs only locally).

| ID | What it checks | Result | Time (ms) |
|---|---|---|---|
| T-01 | every page has the 4-link navigation and marks the current page | Pass | 236 |
| T-02 | any page is reachable in one click from any other | Pass | 1174 |
| T-03 | language buttons change text, title, description and html lang | Pass | 256 |
| T-04 | no visible text is empty or shows a raw key in any page or language | Pass | 345 |
| T-05 | chosen language persists across pages and reloads | Pass | 223 |
| T-06 | ?lang= overrides the stored language | Pass | 100 |
| T-07 | contact form rejects invalid input with messages in the current language | Pass | 570 |
| T-08 | valid contact input yields an encoded mailto link | Pass | 532 |
| T-09 | mobile menu collapses and no page scrolls sideways at 320/375/768/1280 | Pass | 903 |
| T-10 | axe finds no WCAG A/AA violations (all pages, all languages, light and dark) | Pass | 4254 |
| T-11 | skip link is the first tab stop and moves into the main content | Pass | 104 |
| T-12 | no third-party requests, no cookies, pages stay small, privacy note present | Pass | 2817 |
| T-13 | no console errors or failed requests on any page | Pass | 6522 |
| T-14 | CSP present, no inline scripts, no external links without noopener | Pass | 194 |
| T-15 | reduced motion switches animations off | Pass | 124 |
| T-16 | unknown URL returns the custom 404 page with a link home | Pass | 91 |
| T-17 | contact page source contains no e-mail address | Pass | 83 |
| T-18 | UTF-8 is declared and Kazakh letters are present and rendered | Pass | 107 |
| T-19 | translated text is in place before first paint, even on a slow network | Pass | 2485 |
| T-20 | page becomes visible even if the translation script fails to load | Pass | 106 |
| T-21 | an auto-detected language is not stored, an explicit click is | Pass | 128 |
| T-22 | site stays usable and error-free when boot.js fails to load | Pass | 154 |
| T-23 | Home, About and Work show all their content blocks in every language | Pass | 393 |
| T-24 | interactive elements are at least 44 px high on a 375 px screen | Pass | 303 |
| T-25 | About and Work carry the required content: education, subjects, achievements, activities, projects, links | Pass | 368 |
| T-26 | no phone number, grades, GPA, unapproved employer name or unannounced employer product is published | Pass | 395 |
| T-27 | a language choice survives leaving the page before its dictionary has loaded (added after the deployed run, defect 12) | Pass | local only |

### 2.1 Firefox and WebKit run

2026-12-06, after the redesign was merged: `npm run test:engines` in Google Chrome, Firefox and WebKit (Playwright). Result: **74 passed, 4 skipped, 0 failed** (26 tests x 3 engines). The four skips are by design:

- T-08 runs only in Chromium: Firefox and WebKit hand a `mailto:` navigation to the operating system and open a real mail draft.
- T-19 runs only in Chromium: it slows the network through the Chrome DevTools Protocol.

After the fixes of section 2.2 (27 tests x 3 engines): **77 passed, 4 skipped, 0 failed** locally.

History: the first three-engine run on 2026-12-01 gave 45 passed and 3 failed before fixes, none of them a site defect (T-19 protocol, T-11 WebKit focus with Option+Tab, T-08 mail app); then 68 passed and 4 skipped.

### 2.2 Runs against the deployed site

2026-12-06, `BASE_URL=https://akezhan.page.gd`, same suite:

| Run | Result | What it showed |
|---|---|---|
| 1, Chrome | 23 passed, 3 failed (T-16, T-17, T-18) | Not site defects. The host answers each new browser with a JavaScript bot check that sets a cookie `__test` and reloads, so these tests read the check page instead of the site (status 200, no charset, body gone after the reload). A manual check in a browser that had passed the check showed 404, `charset=UTF-8` and no address in the source. Fix in the tests: each test first passes the host check in its own browser; T-18 compares the charset case-insensitively (Apache writes `UTF-8`). |
| 2, three engines | 72 passed, 7 skipped, 2 failed (T-05 in Firefox and WebKit) | A real site defect, defect 12. Also T-12 in Firefox could not read brotli bodies (tool limitation; the test now falls back to the transferred size). |
| 3, three engines, after the fix was uploaded | **74 passed, 7 skipped, 0 failed** | The 7 skips: the 4 by-design skips of section 2.1, and T-27 in all three engines, because it delays a request through a local route. |

Other tools used during review: ESLint and html-validate (clean), Lighthouse on all four pages on 2026-11-28 (performance 100, accessibility 100, best practices 100, SEO 92, see defect 7).

## 3. Test types required by the assignment

| Required area | Covered by |
|---|---|
| Navigation | T-01, T-02 |
| Three-language switching | T-03, T-04, T-05, T-06, T-18, T-23 |
| Responsive layouts | T-09, T-24 |
| Links | T-02 (all 16 page-to-page paths), T-16 (404 link home), T-25 (outgoing links are HTTPS and `noopener`) |
| Forms | T-07, T-08 |
| Accessibility | T-10 (4 pages x 3 languages x light and dark = 24 scans), T-11 |
| Browser compatibility | `npm run test:engines`: Chromium, Firefox, WebKit (section 2.1) |
| Error handling | T-07 (invalid input), T-16 (404), T-20 and T-22 (script failures) |
| Privacy | T-12, T-21, T-26 |
| Deployed-site checks | the same suite against the public URL (section 6) |
| Manual user testing | section 7 |

## 4. Defects and review findings (all fixed unless stated)

| # | Finding | How it was found | Fix |
|---|---|---|---|
| 1 | Kazakh and Russian visitors saw English text first (first paint 840 ms, translated 1596 ms on a slow network) | Measured with a PerformanceObserver during review | `boot.js` plus hidden body, tests T-19, T-20 |
| 2 | The language was written to `localStorage` even when the visitor had not chosen it, which contradicts the privacy note | Reading the code against NFR-4 | Store only after an explicit choice, test T-21 |
| 3 | The mailto body used LF line breaks, RFC 6068 section 5 requires CRLF | Review, verified in the RFC | CRLF, test T-08 updated |
| 4 | `site.js` threw an error when `boot.js` failed to load | Experiment with a blocked request | Guard clause, test T-22 |
| 5 | Unused catch variables (ESLint) and unused `.prose` CSS | ESLint, class-usage script | Removed |
| 6 | Test T-13 reported a failed favicon request | First test run | Not a site defect: the next navigation aborted the in-flight favicon request. The test now waits for network idle |
| 7 | Lighthouse SEO 92: "robots.txt is not valid" | Lighthouse | `robots.txt` added and served as text/plain, but the audit still fails because Lighthouse fetches it under the page's strict CSP (`connect-src 'none'`). Accepted: the file is valid, crawlers do not apply the page CSP, and loosening the CSP only for a tool is not worth it |
| 8 | Every `npm test` run opened a real draft in the owner's Mail app | The owner saw the Mail app open (2026-12-06) | T-08 ran in Google Chrome, which hands `mailto:` to macOS. The form now opens mail through its fallback link, and T-08 cancels that click inside the page. Verified: full suite passes and Mail does not start (`b5d9e24`) |
| 9 | Work page scrolled sideways by 7 px at 320 px in Kazakh | T-09 failed after the new content was added | The project grid used `minmax(18rem, 1fr)`; changed to `minmax(min(18rem, 100%), 1fr)` (`37aef6a`) |
| 10 | Codex changed `site.js` to load the Russian and Kazakh dictionaries on demand, which is a behaviour change in a design task | Review of the Codex branch by Claude Code before the merge | Accepted after verification: the reason (60 KB page budget) and the trade-off are documented in T3 D6; T-19, T-20 and the three-engine run pass |
| 11 | Codex compressed the stylesheet to 161 lines with several declarations per line; formatted one per line it would be 791 lines, over the 600-line limit | Same review | Kept the compact one-rule-per-line style, which stays readable; recorded as a corrected suggestion in the AI evidence |
| 12 | On the deployed site, a language chosen with the switcher was lost if the visitor clicked a navigation link at once (T-05 failed in Firefox and WebKit) | Live test run 2 (section 2.2); reproduced step by step with a script: the choice was stored only after the slow host had delivered the dictionary | The explicit choice is now stored at the click. Test T-27 delays the dictionary locally: it failed before the fix and passes after (`6e026d9`) |
| 13 | The host served HTML with a 30-day cache by default, so returning visitors would not see an update | Response headers on the deployed site | `.htaccess`: `ExpiresByType text/html "access plus 0 seconds"`, browsers re-check pages with the ETag; assets keep 1 day (`6e026d9`) |

## 5. Security and dependability review

| Area | What is in place | Evidence |
|---|---|---|
| HTTPS | `.htaccess` redirects `http://` to `https://`; InfinityFree provides the certificate | Deployed check 2 (section 6) |
| Content Security Policy | `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'none'; base-uri 'self'; form-action 'none'` on every page | T-14, static check |
| Input validation | Name required, e-mail pattern, message of at least 10 characters; text inserted with `textContent`; the mail link is built with `encodeURIComponent`, so a visitor cannot add mail headers | T-07, T-08 |
| Secret handling | No secrets in the repository or in `04_Demo.txt`; secret patterns are scanned; the FTP password is typed by the owner in a terminal prompt and never written to a file or chat | static check |
| Authentication | Not used (exclusion in T1), so there is no login to attack | — |
| Third parties | No third-party scripts, styles, fonts or images; outgoing links only, with `rel="noopener noreferrer"` | T-12, T-14, T-25 |
| Graceful failure | If `boot.js` or a dictionary fails to load, the page still appears in English and works | T-20, T-22 |
| Privacy | The site sets no cookies (the host adds its bot-check cookie `__test`, see section 8); `localStorage` only after an explicit language choice; no private identifiers | T-12, T-21, T-26 |
| Backup of source files | Full git history in the private repository; a git bundle with the whole history (`personal-site-backup-2026-12-06.bundle`) is kept outside the working folder and checked with `git bundle verify`; the complete release source is submitted as a repository link (`02_Source`) | `git bundle verify` |
| Headers on the host | `nosniff`, `no-referrer`, `X-Frame-Options: DENY`, UTF-8, one-day cache for assets, pages re-checked on every visit | Deployed check 8 (section 6) |

## 6. Deployed-site checklist

Run on 2026-12-06 against https://akezhan.page.gd after the second upload. Screenshots: `docs/launch/screens/`.

| # | Check | Result |
|---|---|---|
| 1 | Open the HTTPS address on a computer and on a phone | Pass on a computer (Chrome, Firefox, WebKit). Phone: emulated 375 px screenshots in all languages pass, and the manual tester used a Google Pixel 7 (section 7) |
| 2 | `http://` redirects to `https://` | Pass: `http://akezhan.page.gd/about.html` ends at `https://akezhan.page.gd/about.html` |
| 3 | The whole suite against the public URL | Pass: 74 passed, 7 skipped, 0 failed in three engines (section 2.2) |
| 4 | Every page in Kazakh, Russian and English; Kazakh letters | Pass: T-04, T-18, T-23 on the live site; screenshots of all 15 page-language pairs |
| 5 | Wrong address shows the custom 404 page | Pass: `/nope-xyz` returns status 404 with "Page not found" (T-16 live, screenshot) |
| 6 | Contact form with valid data opens the e-mail app with the right address | Pass for the link (T-08 live: the encoded `mailto:` link is built and clicked). The manual tester completed the form task on a Google Pixel 7 (section 7) |
| 7 | Every request goes to the same host, no errors | Pass: T-12 and T-13 live; the only extra item is the host's `__test` cookie |
| 8 | Headers | Pass: `text/html; charset=UTF-8`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY`; CSS, JS and SVG `max-age=86400`; HTML re-checked on every visit after defect 13 |

## 7. Manual user testing

2026-12-06, about 16:10 Almaty, on the deployed site https://akezhan.page.gd. Tester: a friend of the owner, a student (name not published). Device: Google Pixel 7, Chrome. The owner watched without giving hints and wrote down the result.

| # | Task | Result |
|---|---|---|
| 1 | Find where the author studies and in which year | Done |
| 2 | Find one of the author's projects and open its link | Done |
| 3 | Switch the site to Kazakh, then Russian, and open another page; the language must stay | Done |
| 4 | Open Contact, try to send the empty form, then fill it in correctly (without sending the e-mail) | Done |

Time: 4–5 minutes, including reading about the author. Tester's words, as reported by the owner: everything was smooth and clear and worked as it should. Problems found: none. Fixes: none needed.

This is one tester on one device, so it shows that the main tasks can be done by a first-time visitor on a real phone; it does not replace testing with more people or with a screen reader (section 8).

## 8. Known limitations

- **Firefox and WebKit run on desktop engines only, and two tests are Chromium only** (section 2.1). WebKit here is Playwright's build on macOS, not Safari on an iPhone.
- **One real phone, no screen reader.** Mobile layouts were tested by resizing desktop browsers to 320, 375, 768 and 1280 px and by one tester on a Google Pixel 7 (section 7); accessibility by axe-core, which finds only part of all possible problems.
- **Kazakh and Russian text** was produced by an AI assistant from my English text. I checked the content; a native editor would still improve the style (T2, section 1.3).
- Without JavaScript the site stays in English and the contact form does not work (a message says so in three languages).
- `.htaccess` rules cannot be tested locally (no Apache); they were checked on the deployed site (section 6).
- **Host bot check.** InfinityFree answers the first request of every new browser with a JavaScript check that sets a cookie `__test`. Visitors do not notice it, but clients without JavaScript (curl, some crawlers) never reach the site, and the site's privacy note says so: the site sets no cookies, the host adds one technical cookie against bots.
- **Free host speed.** Uploads take about 15 seconds per file and responses are slower than locally; this is how defect 12 was found.
