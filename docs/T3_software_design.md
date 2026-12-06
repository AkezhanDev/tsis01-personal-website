# T3. Software design and UML

## 1. Sitemap

![Sitemap](diagrams/sitemap.svg)

Source: `docs/diagrams/sitemap.mmd` (Mermaid). Every page links to every other page through the header navigation, so any page is one click away. `404.html` links back to Home.

## 2. Low-fidelity wireframes

Desktop and mobile layouts for each page type. About and Work share one layout.

![Wireframe Home](wireframes/wireframe_home.svg)

![Wireframe About and Work](wireframes/wireframe_about_work.svg)

![Wireframe Contact](wireframes/wireframe_contact.svg)

## 3. Sequence diagram: choosing a language

![Sequence: language](diagrams/sequence_language.svg)

Source: `docs/diagrams/sequence_language.mmd` (Mermaid). It covers the first visit (language picked before the first paint) and an explicit click on a language button.

## 4. Component diagram

![Components](diagrams/components.svg)

Source: `docs/diagrams/components.mmd` (Mermaid).

## 5. Architecture

The site is a set of static files. There is no server code and no database.

**Page structure.** Five HTML files share the same header, navigation and footer. Each page has one `h1`, landmarks (`header`, `nav`, `main`, `footer`), a skip link and a `data-page` attribute that selects its title and description.

**Component structure.**

| Component | Responsibility |
|---|---|
| `*.html` | Semantic structure and the English default text. Each translatable node carries `data-i18n="key"`. |
| `translations-en.js`, `translations-ru.js`, `translations-kk.js` | One dictionary per language, with identical keys. HTML includes the English defaults. |
| `config.js` | Contact address, split into two parts. |
| `boot.js` | Runs in `<head>`: picks the language, sets `<html lang>`, hides the body for non-English visitors until the text is translated. |
| `site.js` | Fills the text, title and description for the chosen language, handles language buttons and the mobile menu. |
| `contact.js` | Validates the form, shows translated errors, builds the `mailto:` link. |
| `style.css` | Layout, colour themes (light and dark), motion, all through CSS custom properties. |

**Navigation.** A header with four links and the current page marked with `aria-current="page"`. At 58 em and below, navigation links move into a menu opened by a button (`aria-expanded`, Escape closes it). The language switcher stays visible while the menu is closed. Without JavaScript the navigation links stay visible.

**Language switching.** `boot.js` chooses the language in this order: `?lang=` in the URL, the value stored in `localStorage`, the browser's language, English. `site.js` replaces the text of every `data-i18n` node, the page title, the meta description and the pressed state of the buttons, and sets `<html lang>`. A click on a language button also stores the choice. Details: sequence diagram above.

**Storage approach.** One `localStorage` key, `site-lang`, written only after an explicit choice (a button click or `?lang=`). No cookies, no server storage, no analytics. If storage is blocked the site simply does not remember the choice.

## 6. Design decisions and trade-offs

### D1. One page per topic with client-side translation, instead of one HTML file per language

| | Client-side dictionary (chosen) | Separate pages `/kk/`, `/ru/`, `/en/` |
|---|---|---|
| Content duplication | Text exists once per language in one file, markup once | Markup copied three times, easy to drift apart |
| Checking completeness | Automatic key-parity check | Manual comparison |
| Works without JavaScript | Only the English default | All languages |
| Search engines | See English only | See every language |
| Complexity | Needs `boot.js` to avoid a flash of English | None |

Decision: dictionary. The audience is people who are sent the link, not search traffic, and completeness checking matters more for an assignment where missing translations count as failure. Cost: without JavaScript the site stays English.

### D2. Language persistence: `localStorage` plus `?lang=`, instead of cookies or a URL prefix

Cookies would be sent to the server on every request and need a consent notice. A URL prefix needs duplicated pages (see D1). `localStorage` stays in the browser and is read only by my script; `?lang=` makes a language linkable. Cost: the stored value is per browser and per origin, and a private window forgets it.

### D3. Hide the body until translated (only for non-English visitors), instead of showing English first

Measured before the change: for `?lang=kk` on a slow connection the first paint came at 840 ms and the translated text at 1596 ms, so Kazakh visitors saw English first. Options: (a) leave it, (b) inline script in `<head>`, (c) render-blocking `boot.js` that hides the body until translation. (b) is forbidden by the CSP. (c) was chosen with a 2.5 s safety timer so the page can never stay blank. Cost: one extra small render-blocking request, and Kazakh/Russian visitors wait for the scripts before the first paint. English visitors are not delayed.

### D4. Contact through `mailto:` instead of a PHP form or a form service

A PHP `mail()` form on a free host is unreliable and invites spam and header-injection bugs. A third-party form service breaks the "no third-party requests" privacy rule. `mailto:` needs no server and stores nothing. Cost: it depends on the visitor having an e-mail app, so a fallback link with the address is shown, and the address becomes visible after a valid submission.

### D5. Plain HTML, CSS and JavaScript, no framework and no build step

The site has four small pages. A framework would add dependencies, a build, and more to review. Plain files can be uploaded as they are and read by an examiner in minutes. Cost: header and footer markup is repeated in five files, so a change to the navigation must be made five times (guarded by tests T-01 and T-02).

### D6. AA monogram and visual design

The owner chose two white A shapes on a navy disc from their own supplied reference after reviewing the initial logo gallery. The header uses a vector with a fine rim. For the favicon the same silhouette has heavier legs and open gaps so it remains legible at 16 px. The owner selected Orbit (Орбита) after comparing five complete concepts. Atlas used a desktop navigation rail, Press used a poster, Prism grouped content into tiles and Tide centred the introduction above a landscape.

The home page pairs the name, introduction, current role and two actions with a local SVG horizon. At narrow widths the illustration moves below the actions, and the full name wraps between words. The inner pages repeat a cropped portion of the artwork. Contact uses two columns on wide screens. About uses a timeline and subject descriptions, while Work uses a responsive project grid. Public links have their own touch targets.

The full content and orbital artwork use more bytes than the prototypes. English HTML and its dictionary are available immediately; Russian and Kazakh dictionaries load from the same origin when selected or detected. The first switch to an additional language costs one local request. Subsequent switches on the page reuse the dictionary. A late response cannot overwrite a newer selection. Motion follows the operating system preference.

## 7. Reuse and licences

| Component | Used for | Licence | In the delivered site? |
|---|---|---|---|
| Own HTML, CSS, JavaScript; SVG logo (my monogram, originally generated with ChatGPT, adapted by Codex) | The website | MIT (`LICENSE`) | Yes |
| System fonts | Text | Part of the operating system | Yes, not shipped |
| Playwright (`@playwright/test`) | Browser tests | Apache-2.0 | No, development only |
| axe-core via `@axe-core/playwright` | Accessibility tests | MPL-2.0 | No, development only |
| ESLint, html-validate, Lighthouse | One-off audits during review | MIT, MIT, Apache-2.0 | No, not in the repository |
| Mermaid CLI | Rendering diagrams | MIT | No, documentation only |
| Node.js | Local server and scripts | MIT | No |
| Claude Sonnet 5.5 (AI assistant) | Drafting code and text | Service terms; output reviewed by me | Output reviewed and edited |

No third-party code, font, image or icon is part of the delivered website.
