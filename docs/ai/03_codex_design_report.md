# Codex report: logo and design

Written by Codex in the worktree `personal-site-design`, branch `design-refresh`, on 2026-12-06 (Almaty, UTC+5). The environment reports the model as GPT-6. Prompt: [02_codex_design_prompt.md](02_codex_design_prompt.md).

## Stage 1: logos and two design directions

- 13 original marks, each with a monochrome SVG (largest file 767 bytes), on a preview page with two backgrounds and four sizes. Mark No. 06 shows only the initial A below 64 px.
- **"Section":** layered sphere, straight grotesque type, dot grid, cards with a shared border. Easy to extend; the illustration takes more space on a phone.
- **"Folio":** system serif headings, an engraved disc, warm background, rows with the heading in the left margin. Easy to read; single achievements stand out less.
- In both mock-ups the language switcher stays visible with the menu closed. Future blocks are shown as reusable components and marked as mock-up placeholders.

### Sources and the principle taken

| Source | Principle |
|---|---|
| Mihail Eric | Name and short professional introduction in one visual block |
| Lex Fridman | Main topics reachable from a short navigation line |
| Andrej Karpathy | Learning path as a timeline; direct links to projects |
| Julia Evans | Topic headings make a long page easy to scan |
| Simon Willison | Steady row rhythm for lists of materials |
| Piccalilli | A large heading sets the hierarchy next to a short intro |
| Radix Colors | Separate colour roles for background, surface, secondary text and accent in both themes |
| IBM Carbon icon guidelines | Marks checked on a 16 px canvas; touch size set separately |
| Kazakh Research Institute of Culture | Paired curls from a common stem for mark No. 04, drawn separately with Bézier curves |

### Checks

Command: `npm run check && BASE_URL=http://localhost:4174 npx playwright test --grep-invert "T-08"`. Before and after the mock-ups: `CHECK OK: 67 keys x 3 languages, 5 pages`, **23 passed** (24 tests minus T-08; the form was never submitted).

The original site was opened in all 120 combinations of 5 pages, 3 languages, 2 themes and 4 widths. The mock-ups: 48 combinations without horizontal overflow; 24 axe checks (WCAG A/AA) without violations; lowest text contrast 7.02:1 / 8.66:1 ("Section") and 6.58:1 / 9.13:1 ("Folio"), light / dark. Problem found: on the phone screenshot of "Section" the sphere crossed the frame; fixed with the grid row height and `object-fit`, then checked again.

## The owner's logo and five design variants

The owner rejected both directions, chose their own AA monogram and asked for five variants of all screens. The mark was applied in `logo.svg`; for `favicon.svg` the outline was adapted to small sizes (commit `6923891`).

Five directions (Orbit, Atlas, Imprint, Prism, Pass), each with five pages, its own theme and illustration; 100 full-page screenshots. Checks in Chrome: 600 combinations (25 pages × 3 languages × 2 themes × 4 widths), menu open and Escape, 50 axe scans without violations, all gallery links; heaviest page 52,132 bytes. Problem found: a wrong relative path to the background illustration; fixed and re-checked. Control run: `CHECK OK`, 23 passed.

## Stage 2: "Orbit" applied to the site

The owner chose "Orbit". First `git merge finish-tsis` brought in the new content; no conflicts. All five pages got the new design: the full name in the hero (wraps between the words at 320 px), education as a timeline, subjects with descriptions, projects as cards, public links sized for touch. Changed: five HTML files, `style.css` and `site.js`; added `orbit.svg`. To stay within the page budget, the Russian and Kazakh dictionaries are loaded when that language is chosen or detected. D6 in T3, the logo row in T2 and the three wireframes are updated.

Runs (same command, 26 tests of which 25 allowed, tests not edited):

```text
after the merge:      CHECK OK: 118 keys x 3 languages, 5 pages   25 passed (27.4s)
implementation 1fac0a1: CHECK OK: 118 keys x 3 languages, 5 pages 25 passed (23.7s)
```

Also checked in Chrome: 120 combinations of pages, languages, themes and widths; no horizontal scrolling; largest page with its resources 53,263 bytes. Not included in this run: other browsers and the published host.
