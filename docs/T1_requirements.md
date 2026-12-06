# T1. Requirements baseline and Agile plan

Project: personal website of Akezhan Amanzhol, third-year Information Systems student at KBTU.
Course: Software Engineering, TSIS #01. Work is individual.

IDs are stable: `FR-01` functional requirement, `NFR-01` non-functional requirement, `US-01` user story, `AC-01` acceptance criterion. Each acceptance criterion is mapped to an executed test in `T6_traceability_and_tests.md`.

## 1. Purpose

A small public website that presents who I am: education at KBTU, completed subjects, achievements, activities, current work, projects, plans and a safe way to contact me. It works in Kazakh, Russian and English, on desktop and on mobile, and is hosted for free on InfinityFree under a free subdomain over HTTPS.

## 2. Target audience

| Audience | What they want | Main language |
|---|---|---|
| Instructors and teaching assistants at KBTU | Check the course requirements and the engineering evidence | EN, RU, KK |
| Potential employers and collaborators | Quickly understand my skills, current work and projects | EN, RU |
| Classmates and the local IT community | Find my projects, hackathon work and contacts | RU, KK |

## 3. User goals

- G1. Understand in under 30 seconds who I am and what I do.
- G2. Read the site in my own language and keep that choice while I browse.
- G3. Find education, completed subjects, achievements and projects without hunting.
- G4. Contact me without me publishing a phone number or home address.
- G5. Use the site comfortably on a phone, with the keyboard and with a screen reader.

## 4. Scope

In scope: four pages (Home, About, Work, Contact), three languages, responsive layout, accessible navigation, a contact form that opens the visitor's own e-mail app, links to my public profiles and projects, a custom 404 page, subtle animations, deployment on InfinityFree over HTTPS.

## 5. Exclusions

- No login or accounts. The brief marks authentication as optional, and the site has no restricted content, so a login would only be cosmetic and would get no credit.
- No photographs (of me or of anyone else), no documents or certificates.
- No grades or GPA, phone number, home address, ID numbers or other private identifiers.
- No server-side code, database, comments, analytics, advertising or cookies.
- No paid hosting or domain, and nothing bought for this assignment (the AI tools ran on subscriptions I already had).

## 6. Constraints

- Free hosting only: InfinityFree with a free subdomain, files uploaded through File Manager or FTP.
- Plain HTML, CSS and JavaScript, no build step, so the release can be uploaded as it is.
- UTF-8 everywhere, correct `lang` attribute, Kazakh letters must render correctly.
- AI coding assistants on the plans I already have (Claude Code, Codex). I remain responsible for every line.
- The design and code must be my own and different from other students' sites.

## 7. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Translation errors, especially Kazakh | Medium | High (untranslated or misleading text counts as incomplete) | Automated key-parity check, owner review of all three languages |
| R2 | Oversharing of personal data | Medium | High | Content inventory with public / private / omitted classes (T2), test T-26 |
| R3 | Secret or placeholder left in the repository | Medium | Medium | `scripts/check.mjs` fails on secret patterns; deploy gate fails on the placeholder address |
| R4 | Free host downtime or slow response | Medium | Low | Fully static site, no dependency on external services |
| R5 | Accessibility regressions after the redesign | Medium | Medium | axe-core scans in the test suite, light and dark |
| R6 | AI output with invented claims | Medium | High | Every factual sentence is traced to my public profile or my statement in chat (T2 table 1.1) |
| R7 | Deadline: the submission is due 2026-12-06 23:59:59 | High | High | Deploy before the final checks; keep a time buffer before the submission e-mail |

## 8. Functional requirements

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | The site has four pages: Home, About, Work, Contact. A persistent navigation on every page links to all of them. | AC-01, AC-02 |
| FR-02 | The visitor can switch the language between Kazakh, Russian and English on every page, and all visible text and page metadata change. | AC-03, AC-04, AC-05 |
| FR-03 | The chosen language persists across pages and reloads, and can be forced with `?lang=`. | AC-06, AC-07 |
| FR-04 | Home presents my full name, role, a short introduction, my current work and links to the other pages. | AC-08 |
| FR-05 | About presents education (KBTU, major, years), completed subjects with descriptions, achievements, activities outside class, languages, interests and plans. | AC-09 |
| FR-06 | Work presents my current role and at least five projects with their stack, with links only where safe to publish. | AC-10 |
| FR-07 | Contact has a validated form (name, e-mail, message) that opens the visitor's e-mail app with a prepared message, and links to my public profiles. The address is not in the static HTML. | AC-11, AC-12, AC-13, AC-14 |
| FR-08 | On narrow screens the navigation collapses into a menu button, while the language switcher stays visible. | AC-15, AC-16 |
| FR-09 | Every page shows a short privacy statement and credits. | AC-17 |
| FR-10 | A custom 404 page exists and links back to Home. | AC-18 |
| FR-11 | Animations are subtle and are switched off for visitors who prefer reduced motion. | AC-19 |

### Acceptance criteria (Given / When / Then)

| ID | Given | When | Then |
|---|---|---|---|
| AC-01 | any of the five pages is open | I look at the header | a navigation with exactly four links (Home, About, Work, Contact) is present |
| AC-02 | a page is open | I look at the navigation | the link of the current page has `aria-current="page"` |
| AC-03 | a page is open in English | I press Қазақша or Русский | the heading, navigation, `<title>` and meta description change to that language |
| AC-04 | the three dictionaries | the static check runs | they have identical key sets, no empty value, and every key used in HTML exists |
| AC-05 | a language is chosen | the page has updated | `<html lang>` equals the chosen language |
| AC-06 | I chose Kazakh on one page | I open another page or reload | the site is still in Kazakh |
| AC-07 | Kazakh is stored | I open a link with `?lang=ru` | the page opens in Russian |
| AC-08 | Home is open in any language | the page loads | my full name, role, introduction, current work and three cards linking to About, Work and Contact are visible |
| AC-09 | About is open in any language | the page loads | education with KBTU, major and years, at least six completed subjects with descriptions and no grades, achievements, activities outside class, languages, interests and plans are visible |
| AC-10 | Work is open in any language | the page loads | the current role and at least five projects with dates or context and stack are visible; every outgoing link uses HTTPS and `rel="noopener noreferrer"` |
| AC-11 | the contact form is empty or invalid | I submit it | each invalid field shows an error in the current language, focus moves to the first invalid field, and the page does not navigate |
| AC-12 | the form is filled correctly | I submit it | a `mailto:` link with the encoded subject and a CRLF-separated body is created and opened |
| AC-13 | the contact page | its HTML source is read | it contains no e-mail address |
| AC-14 | Contact is open in any language | I look below the form | links to GitHub, LinkedIn and Telegram are present |
| AC-15 | the screen is 375 px wide | the page loads | the navigation links are hidden until I press the menu button, and the language buttons are visible |
| AC-16 | the screen is 320, 375, 768 or 1280 px wide | any page loads in any language | there is no horizontal scrolling |
| AC-17 | any page in any language | I look at the footer | the privacy statement and the credits are present in that language |
| AC-18 | the site is served | I open an unknown address | the custom 404 page is shown with status 404 and a link to Home |
| AC-19 | my system prefers reduced motion | a page loads | no CSS animation or transition runs |
| AC-20 | any page in any language | I read all visible text | there is no phone number, GPA, grade or unapproved employer name |
| AC-21 | the release is uploaded to InfinityFree | I open the public HTTPS address | every page, language, asset, the form and the mobile layout work there, and `http://` redirects to `https://` |

## 9. Non-functional requirements

| ID | Category | Requirement | Measure |
|---|---|---|---|
| NFR-01 | Responsiveness | Usable from 320 to 1920 px wide. | No horizontal scroll (AC-16); touch targets at least 44 px high. |
| NFR-02 | Usability | Any page is reachable in one click from any other. Language switch takes one click and is visible on every screen size. Form errors say what to fix. | Navigation test, manual test with another person. |
| NFR-03 | Accessibility | Aim for WCAG 2.2 AA: landmarks, skip link, keyboard access, visible focus, contrast at least 4.5:1, labelled fields, meaningful page titles. | axe-core reports 0 violations on all pages in all languages, light and dark. |
| NFR-04 | Privacy | No phone, address, grades, documents or photographs. No cookies or trackers. Only `localStorage` for an explicit language choice. | Content inventory (T2), AC-20, network log with 0 third-party requests. |
| NFR-05 | Security | No secrets in the repository. Content Security Policy limits scripts, styles and images to the same origin. No inline scripts. Text inserted with `textContent` only. External links use `rel="noopener noreferrer"`. HTTPS on the host. | `scripts/check.mjs`, CSP test, deployed-site checks. |
| NFR-06 | Performance | Fast on a slow mobile connection. | Each page under 60 KB of HTML, CSS, JS and SVG before compression; zero third-party requests. |
| NFR-07 | Maintainability | Text lives in one dictionary file per language, presentation in CSS, behaviour in three small scripts. No build step. README and AGENTS.md describe commands and conventions. | Each script under 300 lines, the stylesheet under 600 lines, tests run with one command. |
| NFR-08 | Compatibility | Works in current Chromium, Firefox and WebKit. | The same Playwright suite passes in all three engines. |

*Revision notes.*
- *NFR-07, 2026-11-28: the stylesheet limit was first written as 300 lines; the first stylesheet had 511 lines, so the limit became 600 instead of splitting a small stylesheet.*
- *NFR-07, 2026-12-06: the full content needs 118 text keys in three languages, which would break the 300-line limit in one file, so the dictionary was split into `translations-en.js`, `-ru.js` and `-kk.js`.*
- *NFR-06, 2026-12-06: with the full content and the Orbit artwork, Russian and Kazakh dictionaries are loaded only when that language is chosen, to stay under 60 KB per page (decision D6 in T3).*

## 10. User stories

| ID | Story | Acceptance criteria | Priority | Points |
|---|---|---|---|---|
| US-01 | As a visitor, I want a clear Home page so that I know in seconds whose site this is and what this person does. | AC-08 | Must | 2 |
| US-02 | As a visitor, I want the same navigation on every page so that I can move around without getting lost. | AC-01, AC-02 | Must | 2 |
| US-03 | As a Kazakh- or Russian-speaking visitor, I want to read every page in my language so that nothing is lost in translation. | AC-03, AC-04, AC-05 | Must | 5 |
| US-04 | As a visitor, I want my language remembered and linkable so that I do not have to choose it on every page. | AC-06, AC-07 | Should | 2 |
| US-05 | As an instructor, I want to see education, completed subjects, achievements, activities and plans so that I can check the required content. | AC-09 | Must | 3 |
| US-06 | As an employer, I want to see my current work and projects with their stack so that I can judge my skills. | AC-10 | Must | 3 |
| US-07 | As a visitor, I want to contact the owner safely so that neither of us has to publish private data. | AC-11, AC-12, AC-13, AC-14 | Must | 5 |
| US-08 | As a phone user, I want a layout that fits my screen so that I can read without zooming or scrolling sideways. | AC-15, AC-16 | Must | 3 |
| US-09 | As a keyboard or screen-reader user, I want an accessible site so that I can use it without a mouse or without sight. | NFR-03 (T-10, T-11) | Must | 5 |
| US-10 | As the owner, I want no private identifier on the site so that publishing it does not put me at risk. | AC-20 | Must | 2 |
| US-11 | As a visitor who followed a broken link, I want a helpful 404 page so that I can get back to the site. | AC-18 | Could | 1 |
| US-12 | As the owner, I want the site deployed over HTTPS and checked there so that the public version is the tested version. | AC-21 | Must | 3 |

## 11. Prioritised backlog and iterations

Method: Scrum-style, one person, short iterations, each closed by a review against the acceptance criteria and a note of what changed.

| Rank | Item | Priority | Iteration | Status |
|---|---|---|---|---|
| 1 | US-02, US-03, US-01: skeleton, navigation, three languages | Must | 1 | Done (`c68b262`) |
| 2 | US-07, US-08: contact form, responsive layout | Must | 1 | Done (`c68b262`, `dfccb69`) |
| 3 | US-09, test suite and static checks | Must | 1 | Done (`661a5ee`, `46f577a`) |
| 4 | US-04 explicit-only storage, flash-of-English fix | Should | 1 | Done (`dfccb69`) |
| 5 | Documentation T2, T3, T6, AI evidence | Must | 1 | Done (`899ef4c`, `9dc9b07`) |
| 6 | Cross-browser run (NFR-08) | Must | 2 | Done (`ad71a0d`) |
| 7 | US-05, US-06: required content from the owner's public profile | Must | 3 | Done (`37aef6a`) |
| 8 | US-10: privacy test | Must | 3 | Done (`37aef6a`) |
| 9 | Logo and visual design (Orbit) | Should | 3 | Done (`6923891`, `1fac0a1`) |
| 10 | US-12: deployment and deployed-site checks | Must | 3 | Done: https://akezhan.page.gd, 74 passed in three engines (`6e026d9`) |
| 11 | US-11: 404 page | Could | 1 | Done (`c68b262`) |
| — | Turkish as a fourth language | Won't (this release) | — | Encouraged by the brief but not required; I am only at A1 and could not review the text |

### Iteration 1 — 2026-11-28: first usable version

Goal: requirements before code, then a working site with tests. Result: T1 written first (`714d601`), first usable version tagged `v0.1-first-usable` (`c68b262`), 18 tests, then a flash-of-English defect found by measurement and fixed with tests T-19 to T-22, then an agentic review. Retrospective: content facts were taken from earlier chats without asking me; I rejected that, the employer was removed (`f5a327e`) and a rule was added to `AGENTS.md`.

### Iteration 2 — 2026-12-01 to 2026-12-02: quality

Goal: compatibility and review evidence. Result: Firefox and WebKit run (`ad71a0d`, 68 passed and 4 skipped at the time), stale counts fixed (`8ffbb31`), checkpoints mapped to files (`ab905c2`). Retrospective: the slides were photographed and partly unreadable; the official PDF of the lecture arrived later and showed missing items (user stories with Given/When/Then, required content, `01_Report.pdf`).

### Iteration 3 — 2026-12-06: content, design, launch

Goal: close every requirement of the official brief and launch. Result so far: T-08 stopped opening the system mail app (`b5d9e24`); content replaced with my approved public profile and two new tests (`37aef6a`); logo and the Orbit design applied by Codex after I chose them (`6923891`, `1fac0a1`) and reviewed by Claude Code before the merge; T1 rewritten in this format. Then deployed to InfinityFree (https://akezhan.page.gd); the suite run against the live site found a real defect (a language choice lost on the slow host) and two hosting issues, all fixed and re-uploaded (`6e026d9`). Remaining: manual test with another person, submission package. Retrospective: deploying earlier would have shown the hosting problems days before the deadline.

## 12. Checkpoint log: what changed after each checkpoint

The five checkpoints come from the course brief. I used each checkpoint as a self-review against its criteria, with the AI assistants. The dates below are when the project reached each checkpoint.

| Checkpoint | Reached | What changed after it |
|---|---|---|
| #01 Requirements approval | 2026-11-28 (`714d601`) | 2026-12-06: requirements rewritten with stable IDs, Given/When/Then criteria, priorities and AC-20 (privacy) and AC-21 (deployment) |
| #02 Design approval | 2026-11-28 (`df8d483`) | 2026-12-06: logo and visual design D6 added, wireframes updated, language switcher kept visible on phones |
| #03 Prototype review | 2026-11-28 (`c68b262`, local) | 2026-12-06: About and Work rebuilt for the required content; Work became "Work and projects" |
| #04 Quality review | 2026-12-01 (`ad71a0d`) | 2026-12-06: tests T-25 and T-26 added, T-08 fixed, a 320 px overflow found by T-09 and fixed |
| #05 Launch review | 2026-12-06 (deployed at 15:43, fixes uploaded at 16:00) | Defect 12 fixed and test T-27 added; HTML cache rule added to `.htaccess`; the test suite learned to pass the host's bot check (T6 section 2.2) |

## 13. Definition of done

1. The acceptance criteria of the story pass.
2. Works in all three languages, on desktop and mobile.
3. No new axe violations, no console errors.
4. No placeholder text, secrets or unused code.
5. `npm test` passes; committed with a meaningful message.
