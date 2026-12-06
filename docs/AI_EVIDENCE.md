# AI evidence: Software Engineering TSIS #01, personal website

Student: Akezhan Amanzhol. Project: personal website in Kazakh, Russian and English, deployed on InfinityFree.

## 1. Tools and models

| Item | Value |
|---|---|
| AI assistant, 2026-11-28 | Claude Sonnet 5.5 (model id `claude-sonnet-5-5`, Anthropic), used through Claude with agent tools (shell, file editing, web fetch); one continuous session, recorded in the `Claude-Session` trailer of every commit |
| AI assistant, 2026-12-06 | Claude Code desktop app with Claude Opus 5.5 (`claude-opus-5-5`); exchanges 8 to 15 in `docs/ai/04_exchanges_2026-12-06.md` |
| Second AI tool, 2026-12-06 | Codex (OpenAI; the environment reports "GPT-6"), in a separate git worktree: logo variants and the site design. Prompt `docs/ai/02_codex_design_prompt.md`, report `docs/ai/03_codex_design_report.md` |
| Vibe-coding platform | Claude Code, on the Claude Pro subscription the student already had before this assignment. Nothing was bought for the assignment. |
| Browser and test tools | Google Chrome, Playwright 1.65.1, axe-core 4.14.1 |
| Review tools | ESLint 10.16.0, html-validate 11.23.0, Lighthouse 13.6.0 |
| Documentation tools | Mermaid CLI 11.16.0 (2026-11-28); mermaid 11.17.2 for the updated diagrams (2026-12-06) |
| Repository | git; private development repository with the full history (tag `v0.1-first-usable` for the first usable output); public snapshot of `v1.0`: https://github.com/AkezhanDev/tsis01-personal-website |

## 2. How to read this document (method and honesty note)

- Exchange 0 is the first prompt. Exchanges 1 to 7 are the stages of the first working session that followed it; for each stage the prompt is the task as recorded in the session's task list. Numbers, error messages and file names below are copied from the real session output.
- Long outputs are shortened only where marked `[trimmed]`. Full code is in the repository history; commit ids are given for each step.
- The "agentic review" (exchange 6) was done by the same assistant in a separate pass, combined with automated auditors (ESLint, html-validate, Lighthouse, axe-core). There was no second, independent AI model.
- The evaluations of exchanges 0 to 7 were written with the assistant from command output and checked by the student. The evaluations of exchanges 8 to 15 were written by the student.
- Exchanges 8 to 15, in `docs/ai/04_exchanges_2026-12-06.md`, each start with a separate message from the student.

## 3. Exchange 0: the initial prompt

> Hi. This is a separate task: the TSIS #01 website project.
>
> - It is not part of the SE2026 practice tasks. Don't use their rules or templates.
> - Work step by step and give me a complete first version.
> - The task, deadline, submission rules and site requirements are in the slides.
>
> Read the slides first, tell me what you see, then start.

Attachment: a PDF of 31 photographed lecture slides (TSIS #01).

**First response of the assistant (shortened; sent before any work started):**

> I have read all 31 photos of the slides. What I see:
>
> **What it is:** TSIS #01, Software Engineering. A personal student website in three languages (KK / RU / EN), desktop and mobile, hosted on InfinityFree (free subdomain, buy nothing), any vibe-coding platform, no paid subscriptions. Individual work; similar sites mean a fail for both students.
>
> **8 tasks:** 1. Requirements (≥8 functional, ≥6 non-functional) and an Agile plan; 2. Content inventory in 3 languages, classification of personal data, risk assessment, a safe contact method; 3. Sitemap and low-fi wireframes, 1 sequence/use-case and 1 component/class diagram in PlantUML or Mermaid, architecture, ≥2 design decisions with trade-offs, licences; 4. Vibe-coded implementation: the exact first prompt and the first usable result, a repository with commits, README.md and AGENTS.md; 5. UTF-8, `lang`, a check of Kazakh characters; 6. A traceability table and ≥12 tests; 7. ≥6 AI exchanges and an agentic review (≥3 accepted, 1 corrected, 1 rejected); 8. Deployment to InfinityFree over HTTPS.
>
> **What is not in the file:** the slides do not give the deadline or the place of submission, files `01_` and `02_` are not shown, and the slides after "continues…" about tests and deployment were not photographed.

**Evaluation.** The slides were read page by page before any work started, and the missing information (deadline, place of submission, files 01 and 02) was named instead of guessed. This is the point where the assistant could have invented requirements; it did not.

## 4. Exchange 1: planning

**Prompt (task given to the assistant by its own task list):** "Write the requirements baseline and Agile plan before any code: audience, goals, scope, exclusions, constraints, risks, at least 8 functional and 6 non-functional requirements with acceptance criteria, backlog and sprints."

**Response:** `docs/T1_requirements.md`, commit `714d601`: 11 functional requirements (FR-1 to FR-11) with acceptance criteria AC-x.y, 8 non-functional requirements (NFR-1 to NFR-8) with measures, 6 risks, 11 user stories in 3 sprints, definition of done. Decisions taken: no login (the brief says cosmetic login gets no credit and the site has no restricted content), no photos, no grades or address, no server code.

**Evaluation.** Requirements were written before code, as the slide asks. One value turned out to be unrealistic later (NFR-7: stylesheet "under 300 lines"; the real stylesheet has 511 lines). I changed the requirement to 600 lines and recorded the change in the document instead of hiding it.

## 5. Exchange 2: implementation

**Prompt (context-engineered, from the task list):** "Implement the site from T1: four pages and a 404 page, semantic HTML, three languages from one translations file, language switcher with persistence, responsive header with mobile menu, contact form that opens the visitor's e-mail app, CSP, no third-party requests, content separated from presentation."

**Response:** first usable version, commit `c68b262`, tag `v0.1-first-usable`:

```
 site/.htaccess                 |  15 ++
 site/404.html                  |  66 ++++++
 site/about.html                |  97 ++++++++
 site/assets/css/style.css      | 509 +++++++++++++++++++++++++++++++++++++++++
 site/assets/img/favicon.svg    |   4 +
 site/assets/img/logo.svg       |   4 +
 site/assets/js/config.js       |   6 +
 site/assets/js/contact.js      |  78 +++++++
 site/assets/js/site.js         | 139 +++++++++++
 site/assets/js/translations.js | 274 ++++++++++++++++++++++
 site/contact.html              |  91 ++++++++
 site/index.html                |  99 ++++++++
 site/work.html                 |  84 +++++++
 13 files changed, 1466 insertions(+)
```

The full first output is the tag `v0.1-first-usable` in the repository (also included in the source archive).

**Evaluation.** Everything was visible and working in a browser at this point, but nothing was verified yet. I looked at the Kazakh, Russian and mobile screenshots: Kazakh letters rendered correctly and the layouts fit. Placeholder: the contact address is `contact@example.com` by design, with a deploy gate that fails until it is replaced.

## 6. Exchange 3: testing

**Prompt:** "Write automated tests that map to every acceptance criterion: navigation, three-language switching, responsive layouts, links, forms, accessibility, error handling. Use a real browser."

**Response:** `scripts/check.mjs` (static checks) and `tests/site.spec.mjs` (Playwright and axe-core), commit `661a5ee`. First full run:

```
  17 passed
  ✘ T-13 no console errors or failed requests on any page
    Received: "failed: http://localhost:4173/assets/img/favicon.svg" (5 times)
```

Browser downloads for Firefox and WebKit were refused by the environment (HTTP 403 from the proxy), so tests run in Chromium only.

**Evaluation.** 17 of 18 tests passed on the first run, which was suspicious, so one of the later tests (T-24, exchange 5) was mutation-checked to make sure that such tests can fail. The one failure is analysed in exchange 4.

## 7. Exchange 4: debugging

**Prompt:** "Find out whether the favicon failure of T-13 is a site bug. Then measure whether Kazakh and Russian visitors see English text first."

**Response, part 1: favicon.** Probe script output:

```
RESP 200 http://localhost:4173/assets/img/favicon.svg
FAILED http://localhost:4173/assets/img/favicon.svg net::ERR_ABORTED
RESP 200 http://localhost:4173/assets/img/favicon.svg
```

The file is served with status 200; the failure is `ERR_ABORTED`, caused by the test navigating to the next page while the favicon request was still running. This is a test defect. Fix: wait for network idle between pages.

**Response, part 2: flash of English.** Measurement with a `PerformanceObserver` (first contentful paint) and a `MutationObserver` (moment `<html lang>` changed), for `?lang=kk`:

```
no throttle                          {"fcp":84,"langSet":103}
slow 3G-like (400ms RTT, 50KB/s)     {"fcp":1220,"langSet":2403}
```

The page painted before the language was set, so Kazakh visitors saw English first. I wrote failing tests before fixing:

```
T-19  translated at 1596.1 ms but first paint at 840 ms
T-21  expect(received).toBeNull()   Received: "ru"      (auto-detected language was written to localStorage)
```

Fix, commit `dfccb69`: new `boot.js` in `<head>` chooses the language and sets `<html lang>` before the first paint, hides the body for non-English visitors until `site.js` has translated it, and a 2.5 s timer removes the hiding if a script fails; the language is stored only after an explicit choice. After the fix all 21 tests passed. Core of the change in `site.js`:

```diff
diff --git a/site/assets/js/site.js b/site/assets/js/site.js
index c8c4451..312f712 100644
--- a/site/assets/js/site.js
+++ b/site/assets/js/site.js
@@ -2,52 +2,18 @@
 (function () {
   'use strict';
 
-  var LANGS = ['kk', 'ru', 'en'];
-  var FALLBACK = 'en';
-  var STORAGE_KEY = 'site-lang';
+  var boot = window.SiteBoot;
+  var FALLBACK = boot.fallback;
   var dict = window.SITE_I18N;
 
-  function isLang(value) {
-    return LANGS.indexOf(value) !== -1;
-  }
-
-  function readStored() {
-    try {
-      return window.localStorage.getItem(STORAGE_KEY);
-    } catch (e) {
-      return null;
-    }
-  }
-
   function writeStored(lang) {
     try {
-      window.localStorage.setItem(STORAGE_KEY, lang);
+      window.localStorage.setItem(boot.storageKey, lang);
     } catch (e) {
       /* storage is blocked: the choice simply is not remembered */
     }
   }
 
-  function fromUrl() {
-    var match = /[?&]lang=([a-z]{2})(?:&|$)/.exec(window.location.search);
-    return match && isLang(match[1]) ? match[1] : null;
-  }
-
-  function fromBrowser() {
-    var list = window.navigator.languages || [window.navigator.language];
-    for (var i = 0; i < list.length; i += 1) {
-      var code = String(list[i] || '').slice(0, 2).toLowerCase();
-      if (isLang(code)) {
-        return code;
-      }
-    }
-    return null;
-  }
-
-  function pickLang() {
-    var stored = readStored();
-    return fromUrl() || (isLang(stored) ? stored : null) || fromBrowser() || FALLBACK;
-  }
-
   function t(lang, key) {
     return (dict[lang] && dict[lang][key]) || dict[FALLBACK][key] || key;
   }
@@ -86,13 +52,16 @@
     }
   }
 
-  function setLang(lang) {
-    current = isLang(lang) ? lang : FALLBACK;
+  function setLang(lang, remember) {
+    current = boot.isLang(lang) ? lang : FALLBACK;
     document.documentElement.setAttribute('lang', current);
     applyText(current);
     applyMeta(current);
     applySwitcher(current);
-    writeStored(current);
+    if (remember) {
+      writeStored(current);
+    }
+    document.documentElement.classList.remove('i18n-pending');
     document.dispatchEvent(new CustomEvent('site:languagechange', { detail: current }));
   }
 
@@ -100,7 +69,7 @@
     var buttons = document.querySelectorAll('[data-lang]');
     for (var i = 0; i < buttons.length; i += 1) {
       buttons[i].addEventListener('click', function (event) {
-        setLang(event.currentTarget.getAttribute('data-lang'));
+        setLang(event.currentTarget.getAttribute('data-lang'), true);
       });
     }
   }
@@ -132,8 +101,7 @@
     }
   };
 
-  document.documentElement.classList.add('js');
   initSwitcher();
   initMenu();
-  setLang(pickLang());
+  setLang(boot.lang, boot.explicit);
 })();
```

**Evaluation.** The first hypothesis (broken favicon path) was wrong and the measurement proved it; the second problem was real and was invisible to every test I had written, because tests ran on localhost with no throttling. A test was written first for each defect and seen to fail, then the fix made it pass.

## 8. Exchange 5: refactoring

**Prompt:** "Remove dead code, fix lint problems, and make the size limits from NFR-7 enforceable."

**Response:** ESLint reported two real problems, a script found one unused CSS class, and the stylesheet size contradicted NFR-7:

```
site/assets/js/boot.js  20:14  error  'e' is defined but never used  no-unused-vars
site/assets/js/site.js  12:14  error  'e' is defined but never used  no-unused-vars
UNUSED css class: prose
```

Changes: optional catch binding (`catch {`), `.prose` removed (list indentation moved into `.card ul`), language-picking code moved from `site.js` into `boot.js` so it exists once, and `check.mjs` now enforces 300 lines per script and 600 per stylesheet. Commits `dfccb69`, `0bc3c84` and `46f577a`.

**Evaluation.** All 24 tests still pass after the refactoring, which is the purpose of having them. A mutation check confirmed that T-24 (touch targets) is not vacuous: making `.btn` 30 px high made it fail, and reverting made it pass.

## 9. Exchange 6: agentic review

**Prompt:** "Review the code against requirements, security, accessibility and maintainability. List findings with evidence. I will verify each one."

**Tools run:** ESLint, html-validate (no findings), Lighthouse on all four pages (performance 100, accessibility 100, best practices 100, SEO 92), axe-core (0 violations: 4 pages x 3 languages x light and dark = 24 scans; `404.html` was not scanned), and a reading of the code by the assistant in a separate pass.

### Accepted suggestions

| # | Suggestion | My verification | Result |
|---|---|---|---|
| A1 | The mailto body must use CRLF line breaks | Fetched RFC 6068, section 5: "line breaks in the body of a message MUST be encoded with "%0D%0A"". Test T-08 first failed (expected CRLF in the decoded body, got LF), then passed after the fix | Fixed, commit `0bc3c84` |
| A2 | `site.js` must not crash when `boot.js` is missing | Reproduced with a blocked request: `Cannot read properties of undefined (reading 'fallback')`. Test T-22 failed, then passed | Fixed, commit `0bc3c84` |
| A3 | Fix two ESLint `no-unused-vars` errors | Ran ESLint before and after: 2 errors, then clean | Fixed, commit `0bc3c84` |
| A4 | Add a valid `robots.txt` (Lighthouse: "robots.txt is not valid") | Added the file; `curl` shows `200 text/plain` and the right content. Lighthouse still fails the audit: its own fetch runs under the page CSP (`Fetch of robots.txt failed: ... CSP violation`) | Implemented, but the audit still reports a false positive. I kept the strict CSP (`connect-src 'none'`) because crawlers do not apply the page CSP |

### Corrected suggestion

| # | Suggestion | What was wrong with it | What I did |
|---|---|---|---|
| C1 | Lighthouse: "Use efficient cache lifetimes", all assets have lifetime 0, "Est savings of 34 KiB" (implied: very long cache) | The assets are not fingerprinted (`style.css`, not `style.3fa9.css`), so a long cache would keep old text and old scripts in visitors' browsers after an update | Set a cache lifetime of **one day** in `.htaccess` (`mod_expires`), commit `2ef09a6`. Not testable on this machine (no Apache), listed in the deployed-site checklist |

### Rejected suggestions

| # | Suggestion | Evidence and reason |
|---|---|---|
| R1 | Lighthouse: "Minify JavaScript", est. savings 2 KiB (`translations.js`) | The file is 20.6 KB raw and 6.2 KB gzipped (`gzip -c | wc -c` gave 6220), the host compresses it, the real saving is small. Minifying needs a build step, which NFR-7 forbids, and makes the code harder for an examiner to read |
| R2 | Lighthouse: "Render-blocking requests", est. savings 590 ms, includes `boot.js` | `boot.js` must block the first paint, otherwise the flash of English returns. Proven by test T-19 (translated at 1596 ms, first paint at 840 ms without it) |

**Evaluation.** Every finding was checked by running something, not by trusting the report. Two of the tool suggestions were wrong for this project (R1, R2), one was right in direction but wrong in size (C1), and one fix did not change the tool's score for a reason that has nothing to do with the site (A4). That is why the verification step matters.

## 10. Exchange 7: context engineering

**Prompt (the context given to the assistant instead of a vague request):** requirements with acceptance criteria (`docs/T1_requirements.md`), repository map and commands (`README.md`), constraints and conventions (`AGENTS.md`), the relevant files, and executable acceptance criteria (the test suite).

**Response:** `AGENTS.md` (scope, commands, conventions, "do not" list, pointer to the acceptance criteria), `README.md` (layout, commands, pre-deployment steps), commit `0729896`. Examples of constraints that came from it and were enforced by tools: all text only in `translations.js` (`check.mjs` fails otherwise), no inline scripts or external URLs (`check.mjs`, T-14), no secrets (`check.mjs`).

**Evaluation.** Constraints written down as machine-checked rules cannot be forgotten by the assistant or by me. The deploy gate (`npm run check:deploy`) failed as designed on the placeholder contact address, which is the behaviour wanted before launch. The check script found no content defect during the work, so its value is protection against future edits, not past bugs.

## 11. Summary of what was kept, changed or thrown away

| AI output | Decision |
|---|---|
| Site structure, CSS, first JavaScript | Kept, then changed by exchanges 4 to 6 |
| Russian and Kazakh translations | Kept; content checked by the owner on the live site |
| "Hide body for all languages" idea for the flash fix | Changed: only for non-English visitors, so English visitors are not delayed |
| Lighthouse minify and render-blocking advice | Rejected (R1, R2) |
| Lighthouse cache advice | Corrected (C1) |
| Personal details about the owner taken from earlier chats and put on the site without asking first | Corrected: removed at the owner's request; the rest was approved item by item. Rule added to `AGENTS.md` |

## 12. AI-use record (course slide 47)

| # | Tool, date | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|
| 0–2 | Claude Sonnet 5.5, 2026-11-28 | Read the slides, plan, implement the site | T1 baseline, first usable site (tag `v0.1-first-usable`) | Missing deadline and submission rules in the photographed slides; NFR-7 limit unrealistic | Gaps named, not guessed; NFR-7 changed to 600 lines | Slides read page by page; site opened in a browser |
| 3–5 | Claude Sonnet 5.5, 2026-11-28 | Tests, debugging, refactoring | `check.mjs`, Playwright and axe-core suite | Favicon failure was a test defect; flash of English for kk and ru visitors; unused CSS; lint errors | `boot.js`, network-idle waits, dead code removed | Failing test first, then the fix; mutation check of T-24 |
| 6 | Claude Sonnet 5.5 plus ESLint, html-validate, Lighthouse, axe-core | Review against requirements, security, accessibility | 4 accepted, 1 corrected, 2 rejected suggestions | Lighthouse advice wrong for this project (minify, render-blocking) | CRLF in mailto, boot guard, robots.txt, 1-day cache | RFC 6068, failing tests, `gzip` size, T-19 |
| 7 | Claude Sonnet 5.5 | Context engineering | `AGENTS.md`, `README.md` | none | Rules enforced by `check.mjs` | Deploy gate fails on the placeholder, as designed |
| 8 | Claude Opus 5.5, 2026-12-06 | Re-check against the official lecture PDF | Gap list with slide numbers | New required content and documents | T1 rewritten (commit `3e08d0c`) | PDF text compared line by line |
| 9 | Claude Opus 5.5 → Codex | Write a full-context prompt for logo and design | `02_codex_design_prompt.md` | Port and branch collision between two agents | Separate worktree and port 4174 | Suite run in the worktree before hand-over |
| 10 | Claude Opus 5.5 | Find which test keeps opening the Mail app and stop it | Fixed T-08 and `contact.js` (commit `b5d9e24`) | Tests opened macOS Mail; first probe selector wrong | Click cancelled in the capture phase | `pgrep Mail` after every run |
| 11 | Claude Opus 5.5, Codex | Sort visible and hidden personal data; choose the logo | Classification in T2; the student's own logo | Favicon details lost at 16 px; AI read local folders | Simplified favicon; nothing published without approval | Renders at 16–180 px |
| 12 | Claude Opus 5.5 | Use the public GitHub, LinkedIn and CV | New content in 3 languages (commit `37aef6a`) | Script line limit; subjects from the curriculum, not a transcript | Dictionary split; T-25 and T-26 added | Links checked on the live GitHub; 26 tests |
| 13 | Codex, reviewed by Claude Opus 5.5 | Five design directions, then apply "Orbit" | Design on all pages (commits `1fac0a1`, `0bbea0e`) | Variants built on old content; unrequested `site.js` change; CSS over the limit if formatted | Accepted 2, accepted after verification 1, corrected 1, rejected 1 | 26 tests; 74 passed in three engines |
| 14 | Claude Opus 5.5 | Show the site content before committing; list the remaining plan | Full list of published facts | Approval of sources taken as approval of the text | AI-inferred facts marked for the student | Student read the list |
| 15 | Claude Opus 5.5 + web-fetch sub-agent | Check whether the description of the employer's products is confidential | Shorter SauAI text (commit `803cb67`) | Unannounced products named on the site | Option A; T-26 guards it | getsau.ai and GitHub read; 26 tests |

The reflection in T8 was written by the student.

Vibe-coding platforms named: Claude (Claude Code) and Codex. Subscriptions: the student used the Claude Pro subscription they already had; nothing was bought for this assignment. The AA logo itself was generated with ChatGPT about a year earlier (T2, section 1.2).
