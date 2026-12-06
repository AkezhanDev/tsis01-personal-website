# T8. Launch and reflection

## 1. Launch record

| Item | Value |
|---|---|
| Public URL | https://akezhan.page.gd |
| Hosting | InfinityFree, free subdomain `akezhan.page.gd`, account created 2026-12-06 |
| Uploads | 2026-12-06: 15:43 first upload (18 files); 16:00 fixes for defects 12 and 13 (18 files); 16:40 privacy note (8 files); 18:00 previous school on About (4 files) |
| Release tag | `v1.0` |
| Final commit | the commit tagged `v1.0`; its id is in `04_Demo.txt` (a commit cannot contain its own id) |
| Upload method | `scripts/deploy.sh`: runs the deploy gate (`npm run check:deploy`), asks for the FTP password with echo off and hands it to curl on stdin, uploads the contents of `site/` to `htdocs/`. The password is never written to a file, a command line or the chat. |
| Live test run | 74 passed, 7 skipped, 0 failed in Chrome, Firefox and WebKit, after the last upload too (T6, section 2.2) |
| Screenshots | `docs/launch/screens/`: every page in Kazakh, Russian and English, desktop and phone, light theme; every page in English in the dark theme; the 404 page |

### 1.1 Checks on the public site

See `docs/T6_traceability_and_tests.md`, section 6, for each check and its result.

### 1.2 Hosting limitations found at launch

- **Bot check.** InfinityFree answers the first request of every new browser with a small JavaScript page that sets a cookie `__test` and reloads. Visitors do not notice it, but clients without JavaScript (curl, some crawlers) never reach the site. The cookie is set by the host, not by the site. The privacy note on the site was changed after launch to say exactly that, and T-12 ignores only this one cookie.
- **Page cache.** The host serves HTML with a 30-day cache by default, which would hide an update from returning visitors. `.htaccess` now makes browsers re-check pages on every visit; assets keep a 1-day cache.
- **Speed.** Uploads take about 15 seconds per file, and the first response is slower than on localhost. This exposed a real defect (defect 12 in T6).
- **New domain.** The host warns that DNS for a new subdomain can take up to 72 hours to reach every network. It resolved within minutes here, but a visitor on another network may still see an error on the first day.
- **No server code.** The free plan does not allow sending e-mail from the server reliably, so the contact form opens the visitor's own e-mail app.

## 2. Reflection

**What changed from the first prompt to launch.**
My first prompt was short. The first version was ready the same day, on 28.11. It worked, but it was not checked, and it had two problems. Kazakh and Russian visitors saw English text for a second. The AI also put personal data from my old chats on the site, including a former employer. I removed it. After that, most of the work was fixes, not new features. I rewrote the requirements with IDs and Given/When/Then criteria. I replaced the content with facts from my public profiles: GitHub, LinkedIn and my CV. Codex made the design and the logo. It gave me 13 logos and 5 design options, and I chose my logo and the design called Orbit. Claude Code checked Codex's work before I merged it. I also made my SauAI description shorter. Now it says only what the company already publishes.

**What I verified.**
The project has 27 automated tests, built with Claude Code. They check navigation, three languages, the form, the mobile version, accessibility and privacy. They also check what happens when something fails. The tests passed in Chrome, Firefox and WebKit. Then I ran the same tests on the live site. This was the most useful check. The free hosting shows a bot check to new browsers and keeps pages in cache for 30 days. I fixed the cache problem and changed the tests so they pass the bot check. The hosting is also slow, so my chosen language was lost if I changed pages fast. This was a real bug. A test now reproduces it, and it is fixed. After that, the live site passed 74 tests in three browsers. A friend tested the site on a Google Pixel 7. My friend did four tasks in 4–5 minutes: found where I study, opened a project, changed the language and filled in the form. There were no problems. I did not trust AI advice without a check. I ran each one first. I accepted some, corrected one and rejected some.

**Remaining limitations.**
Only one person tested the site, and only on one phone. Nobody used a screen reader. AI translated Kazakh and Russian from my English. I checked the content, but a native speaker would make the style better. Without JavaScript, only English works, and the form does not work. The free hosting sets its own cookie and does not let clients without JavaScript in. I cannot fix this, because it is part of the free hosting. The form only opens the visitor's mail app.

**Next improvement.**
Next time, I will deploy on the first day, not at the end. The live hosting found problems that local tests did not see. I will also check every sentence before I publish it. A good source, like my CV or LinkedIn, does not mean every sentence on the site is good. Last, I will ask native speakers to check the Kazakh and Russian texts, and I will test the site with a screen reader.

Main lesson: AI is fast, but I must test and check everything myself.
