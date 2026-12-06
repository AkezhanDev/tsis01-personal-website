# Prompt for Codex: logo and site redesign

Written by Claude Code for Codex on 2026-12-06. Codex worked in a separate copy of the repository (git worktree `../personal-site-design`, branch `design-refresh`), so that it did not interfere with the content work in the main folder.

---

You are working in the repository of my personal website (Software Engineering course, KBTU, TSIS #01). I am the owner, a student, and I am responsible for every line. I need a **new logo** and an **improved design**. I like the current style (dark theme, blue accent, cards, a round gradient on the home page), but it looks generic and flat. Bring it to the level of a good personal website of an engineer: restrained, precise and memorable.

## 0. Read first

1. `AGENTS.md`: project rules. They are mandatory.
2. `README.md`: commands.
3. `docs/T1_requirements.md`: functional and non-functional requirements.
4. `docs/T3_software_design.md`: architecture and decisions D1–D5.
5. `docs/T2_content_privacy_ethics.md`: what may be published about the owner.
6. All of `site/`, plus `tests/site.spec.mjs` and `scripts/check.mjs`.

**Port.** Port 4173 is used by the server of the main folder. Start your own server with `PORT=4174 npm run serve` and always test with `npm run check && BASE_URL=http://localhost:4174 npx playwright test --grep-invert "T-08"`. Never run T-08 and never submit the contact form by hand: it opens a `mailto:` link, and the operating system opens the owner's mail app.

Open the site on port 4174 and look at every page in KK / RU / EN, in the light and dark theme, at 320, 375, 768 and 1280 px. Run the tests before any change and note the result.

## 1. Hard constraints

- **No third-party requests:** no CDNs, web fonts, remote images, icon links or analytics. Do not weaken the CSP or `.htaccess`.
- **No inline styles or scripts**, no `style=` or `on*=` attributes.
- **No frameworks, no build step, no new dependencies.** Plain HTML, CSS and ES5-style JavaScript in IIFEs.
- **Limits:** CSS ≤ 600 lines, each JS file ≤ 300 lines, one page (HTML + CSS + JS + SVG) < 60 KB (test T-12), so the fonts are the system stack.
- **Accessibility:** text contrast ≥ 4.5:1 in both themes, visible focus, touch targets ≥ 44 px at 375 px, no horizontal scrolling from 320 to 1280 px, no axe violations, skip link first, animations off under `prefers-reduced-motion`.
- **Do not change the texts** or add facts about the owner. If the design needs a new label, name the key in the report instead of adding it.
- **Do not remove or rename** `data-i18n`, `data-lang`, `data-page`, form field ids, `aria-*` attributes or navigation links.
- **No photos and no raster images.** Logos and decoration are vector SVG written as code.
- **Originality.** The course fails similar websites. Study references, but do not copy layouts, logos or themes.
- **Do not deploy or push**, and do not touch `config.js` or `.htaccess`.

## 2. Research

Use web search and your design skills. Study:

1. The references from the course brief: Mihail Eric (concise professional identity), Lex Fridman (simple navigation, topic grouping), Andrej Karpathy (restrained visuals, timeline, project links).
2. 5–10 strong personal websites of developers and design systems (typography, grid, rhythm, dark theme, small animations). Take principles, not looks.
3. Principles of monogram logos that stay readable at 16 px.
4. Kazakh ornament (for example *qoshqar muiiz*) as a possible source for one logo, without clichés.

Record the sources and the principle taken from each in the report.

## 3. Stage 1: variants, then stop and wait for the owner's choice

### 3.1 Logos: 12–15 variants

In `design/logos/` (outside `site/`), one SVG per variant plus a monochrome version. Each: clean SVG with a `viewBox`, no raster, no external fonts, about 2 KB, readable at 16, 32 and 180 px on dark and light backgrounds. The styles must really differ: geometric monogram, single stroke, a "code" mark without the usual `</>`, a minimal ornamental mark, network/nodes, wordmark, badge, negative space, isometric lines, calligraphic, pixel, abstract, and the boldest free ideas.

Build a preview page `design/logos/index.html` with every variant: number, style, one-line idea, dark and light background, 16 / 32 / 64 / 180 px and monochrome.

### 3.2 Design: 2–3 directions

In `design/concepts/`, static mock-ups of the home and About pages in each direction, with the real English texts. The About page will get new blocks (education, previous school, completed subjects with descriptions, achievements, activities, projects, interests, plans), so show reusable components: card with a heading, list with descriptions, timeline, project card. Mark them as mock-up placeholders, not invented facts.

Think through the type scale, grid, spacing, colours of both themes with checked contrast, header and mobile menu, a visible language switcher (a course requirement), cards, buttons, focus, hover, entry animations, the home hero, footer and 404 page. Take screenshots of each direction (1280 and 375 px, light and dark).

**After stage 1, stop.** Send a short summary: the logos (number, style, idea), the directions (idea, strengths, weaknesses) and your recommendation. Do not change `site/` yet.

## 4. Stage 2: apply the choice

1. The chosen logo becomes `site/assets/img/logo.svg` and a simplified `favicon.svg`.
2. The chosen direction goes into `style.css` and the HTML within the constraints of section 1, with ready classes for the new blocks.
3. Check all 5 pages × 3 languages × 2 themes × 4 widths by hand; Kazakh letters ә ғ қ ң ө ұ ү һ і must look right.
4. All tests green. If a test fails because of the design, fix the design, not the test.
5. Update T3 (decision D6: design and logo, options, choice, trade-offs) and the logo row in T2.
6. Small commits in the `type: summary` format with a reason in the body. Do not push.

## 5. Report for the AI evidence

Create `docs/ai/03_codex_design_report.md`: tool and model, date and time, research sources, what was done in stages 1 and 2 with the files, problems found and how they were fixed, test results before and after, remaining limitations. Only what was really done and run.
