# AGENTS.md — instructions for AI coding assistants

## Scope

Personal website of Akezhan in Kazakh, Russian and English. Static files only. The owner is a student and is responsible for every line; do not add features that are not in `docs/T1_requirements.md`.

## Commands

- `npm run serve` — local server on http://localhost:4173 (unknown paths return `404.html` with status 404).
- `npm run check` — static checks. Must pass before every commit.
- `npm test` — static checks plus the Playwright suite. Must pass before every commit.
- `npm run check:deploy` — also fails on the placeholder contact address.

## Conventions

- Visible text lives only in `site/assets/js/translations-en.js`, `-ru.js` and `-kk.js` (one file per language, identical keys; the HTML includes only the English file, `site.js` loads the others on demand). In HTML use `data-i18n="key"` (text) or `data-i18n-attr="attr:key"`. Add every new key to all three languages; `check` fails otherwise. Put the English text in the HTML as the no-JavaScript default.
- No inline scripts or styles (CSP is `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'`).
- Insert text with `textContent`, never `innerHTML`.
- No third-party requests, fonts, CDNs, analytics, cookies. Only `localStorage` key `site-lang`, and only after an explicit choice.
- Plain ES5-style JavaScript in IIFEs, no modules, no build step. Keep each file under 300 lines.
- Semantic HTML: one `h1` per page, landmarks, labels for every field, `aria-current="page"` on the current nav link.
- Colours come from CSS custom properties; keep contrast at least 4.5:1 in light and dark.
- Never add a fact about the owner (job, employer, tutoring, interests, plans, location) without the owner's explicit approval in the current conversation; stored notes or earlier chats are not approval.
- Never publish private data: no phone, home address, grades, documents, photos. See `docs/T2_content_privacy_ethics.md`.
- Commit messages: `type: summary` (feat, fix, test, docs, chore, refactor) with a body that says why.

## Acceptance criteria

The acceptance criteria are `AC-*` in `docs/T1_requirements.md`. The traceability table in `docs/T6_traceability_and_tests.md` maps each one to a test in `tests/site.spec.mjs`.

## Do not

- Commit secrets, `.env` files, passwords, or hosting credentials.
- Add placeholder text, lorem ipsum, or claims about the owner that are not in the content inventory.
- Add dependencies without a reason written in the commit message.
