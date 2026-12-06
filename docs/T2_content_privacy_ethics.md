# T2. Content, privacy and ethics

## 1. Content inventory

All three languages carry the same content blocks. English is the source text. The facts come from the owner's own public profiles, and on 2026-12-06 the owner approved in chat using them for the site ("this public information can be taken for the site", "this is my CV, it is public too"). Russian and Kazakh were translated by the AI assistant (Claude Code) from the English text and are reviewed by the owner (section 1.3).

### 1.1 Text blocks

| Page | Block | Source of every fact | Owner of the text | RU, KK |
|---|---|---|---|---|
| All | Navigation, buttons, footer, privacy note | Not factual claims; describes the site's real behaviour | Me (AI-assisted wording) | AI translation |
| Home | Full name, role "Full-Stack & AI Engineer", one-line summary, "Now: SauAI" | GitHub profile README and LinkedIn headline | Me | AI translation |
| About | Education: KBTU, BSc Information Systems, Sep 2024 – May 2028, third year | LinkedIn education section, CV | Me | AI translation |
| About | Previous school: secondary school in Oskemen, city only | My statement on 2026-12-06 | Me | AI translation |
| About | Completed subjects (8 items) with one-line descriptions, no grades | KBTU working curriculum "6B06101 Information Systems", intake 2024-2025, semesters 1-4 (mandatory subjects only) | Me | AI translation |
| About | Achievements: SauAI Mic in Google Play and App Store; Decentrathon 6.0 result 0.84 vs 0.64; PulmoMonitor pilot with a pulmonologist | GitHub README, CV, LinkedIn projects | Me | AI translation |
| About | Outside class: Decentrathon 6.0 in a team of three; Claude Code and OpenSpec | CV | Me | AI translation |
| About | Languages: Kazakh and Russian native, English B2, Turkish A1 | CV; Turkish from my statement on 2026-11-28 | Me | AI translation |
| About | Interests: boxing; finance, investing and business literacy | My statement on 2026-11-28, kept on 2026-12-06 | Me | AI translation |
| About | Plans | My statement on 2026-11-28 | Me | AI translation |
| Work | SauAI role, dates, remote, voice AI agents, SauAI Mic | GitHub README, LinkedIn experience, the company's public site getsau.ai | Me | AI translation |
| Work | Projects: PulmoMonitor, AI Support Copilot, English Learning Platform, University management system, Microfinance IS, this website | GitHub README and public repositories, CV | Me | AI translation |
| Work | Stack | GitHub README and CV | Me | AI translation |
| Contact | Form labels, errors, note; links to GitHub, LinkedIn, Telegram | Public profile links from the GitHub README | Me | AI translation |
| 404 | Not-found message | Not factual claims | Me | AI translation |

Removed on 2026-12-06 at the owner's request: two side activities without examples and one personal interest; the names and purpose of two SauAI products in development (see section 2). Removed on 2026-11-28: the employer name the former employer's name and the job role at that time.

### 1.2 Images, icons, fonts and other items

| Item | Where | Source | Owner / licence | Notes |
|---|---|---|---|---|
| AA monogram in a navy circle | Header, favicon | Generated for me with ChatGPT about a year ago and used since then as my GitHub avatar (`akezhan-aa.svg`); adapted for the header and for a 16 px favicon by Codex at my request | Mine: OpenAI's terms of use assign the rights in the output to the user; the adapted files are under the project's MIT licence | AI-generated, not drawn by hand; this is stated here and in the AI evidence |
| Orbit illustration (planet, orbit, stars) | Home hero, page headers | `site/assets/img/orbit.svg`, written as SVG code by Codex for this project | Project MIT licence | No stock or third-party artwork |
| Fonts | Whole site | System font stack | Operating system | Nothing downloaded |
| Photographs | none | none | none | No photos of me or others are published |
| Certificates, transcripts, documents | none | none | none | Not published |
| Third-party scripts, CDNs, analytics | none | none | none | CSP blocks them |

### 1.3 Translation review log

| Language | Written by | Review | Status |
|---|---|---|---|
| English | Me with AI help, from my public profile | Owner | Checked on the live site, 2026-12-06 |
| Russian | AI assistant from English | Owner (native speaker) | Content checked on the live site, 2026-12-06 |
| Kazakh | AI assistant from English | Owner (native speaker) | Content checked on the live site, 2026-12-06 |

The course rule is that untranslated or misleading text counts as an incomplete requirement, so I read the Russian and Kazakh text on the live site and fix anything that sounds wrong in `translations-ru.js` and `translations-kk.js`. Terms kept in English on purpose: product names (PulmoMonitor, SauAI Mic, LiveKit), "Full-Stack", "LLM", "RAG".

## 2. Classification of personal details

Approved by the owner for publication on 2026-12-06: everything already public on the owner's GitHub profile, LinkedIn and CV, except the items marked private or omitted below.

| Detail | Class | Decision and reason |
|---|---|---|
| Full name (Akezhan Amanzhol) | Public | Already public on GitHub and LinkedIn; needed for a professional identity. |
| City (Almaty) | Public | City level only, as on GitHub and LinkedIn. No district, street or dormitory. |
| University, major, years of study | Public | Core of the assignment. |
| Completed subjects (names and descriptions) | Public | No grades or results. |
| Grades, GPA | Omitted | Course rule. The CV contains a GPA; it is not published on the site (test T-26). |
| Current employer SauAI, role, dates, product SauAI Mic | Public | Public on GitHub and LinkedIn; owner approved. Work code is private and not linked. |
| SauAI products in development (purpose and design of individual AI agents, internal architecture) | Omitted | The CV describes them, but neither getsau.ai nor the owner's GitHub does. Publishing unannounced products of an employer may break confidentiality, so on 2026-12-06 the owner chose to keep only what is already public: "real-time voice AI agents with LiveKit Agents, OpenAI and ElevenLabs". Checked by T-26. |
| Former employer's name | Omitted | Owner did not approve publishing it (2026-11-28); not on GitHub or LinkedIn. Checked by T-26. |
| Projects and hackathon results | Public | Public on GitHub and in the CV. Links only to public repositories and public product pages. |
| Languages, interests, plans | Public | Generic statements approved by the owner. |
| E-mail address | Public | Already public on the owner's GitHub profile. Not in the HTML source; appears only in the visitor's mail app after a valid form. |
| GitHub, LinkedIn, Telegram profiles | Public | Already public; linked as professional contacts. |
| Phone number | Omitted | Course rule and safety. It is in the CV but not on the site (test T-26). |
| Home address, dormitory | Omitted | Course rule and safety. |
| Student ID, documents, certificates | Omitted | Course rule. |
| Photographs of me | Omitted | Not needed; avoids extra personal data. |
| Family, friends, teammates' names | Omitted | I need permission before publishing anything about another person; teammates are mentioned only as "a team of three". |
| Patients, doctors, clients of SauAI or PulmoMonitor | Omitted | Confidentiality; only "piloted with a pulmonologist" is stated, without names. |
| Previous school | Public, city only | Required by the brief (slide 34). The owner chose to publish only "secondary school, Oskemen" (2026-12-06): no school name or years. |
| Visitor messages | Private | Never stored by the site. They only travel through the visitor's own e-mail app. |

## 3. Privacy and ethical risk assessment

Scale: likelihood and impact are Low, Medium or High.

| Area | Risk | L | I | Mitigation in this project | Residual |
|---|---|---|---|---|---|
| Oversharing | Publishing details that identify or locate me, or that a future employer or a stranger could misuse. | M | H | Classification table above. No address, phone, grades or photos; city only; the full name and employer are published only because they are already public and approved. Every new sentence is checked against the table. | Low |
| Oversharing (employer) | An employer name or role is published without agreement. | H (it happened once) | M | On 2026-11-28 the AI put the former employer on the site from earlier chats; at the owner's request it was removed. Since then no personal fact is added without the owner's explicit approval in the current conversation (rule in `AGENTS.md`). SauAI is published because it is public and approved, but only at the level the company itself publishes: on 2026-12-06 the owner noticed that the site described two SauAI products that the company has not announced, and the text was cut back to the public description. the former employer's name and those products stay omitted and T-26 fails if they appear. | Low |
| Copyright | Using images, icons, fonts or text I do not own. | L | M | Logo is my own AI-generated monogram (ChatGPT, rights assigned to me by OpenAI's terms); the illustration was written as SVG code for this project; system fonts; no stock images; dev tools and their licences listed in T3. AI-generated text and code are treated as my own work that I reviewed. The design references from the brief (Mihail Eric, Lex Fridman, Andrej Karpathy) were studied for principles only; nothing was copied. | Low |
| False claims | The AI invents achievements, skills, numbers or experience. | M | H | Every fact has a source in table 1.1 (my public profile, CV or my statement). The numbers (0.84 vs 0.64, under $0.001 per ticket, dates) are copied from my CV, not generated. Subject descriptions describe the course content, not my results. | Low |
| Bias in generated text | Generated English, Russian or Kazakh text may contain stereotypes, gendered wording or calques from another language, and Kazakh is usually the weakest language in AI models. | M | M | Text is neutral and factual. Gendered forms in Russian match the author. The owner checked the content in all three languages on the live site. No jokes, no statements about groups of people. | Low for content; a native editor would still improve the style |
| Account security: hosting | Hosting account taken over, or credentials leaked in the repository or in the demo file. | M | H | Unique strong password in a password manager, two-step verification where the host offers it. No credentials in the repository, in prompts or in `04_Demo.txt`. `scripts/check.mjs` scans for secret patterns. | Low |
| Account security: e-mail and code hosting | Contact mailbox or repository account compromised. | M | H | Two-step verification on the mailbox and on GitHub. The repository holds no secrets and stays private. | Low |
| Account security: site | Cross-site scripting, tracking, mixed content. | L | M | CSP (`default-src 'none'`), no inline scripts, `textContent` only, HTTPS redirect, no third-party requests. | Low |
| Spam and scraping | The public e-mail address is harvested. | H | L | The address is already public on my GitHub profile. On the site it is split into two parts in `config.js` and appears only after a valid form submission. | Medium (accepted) |

## 4. Contact method

The Contact page has a form with name, e-mail and message. When the input is valid, the browser opens the visitor's own e-mail app with a prepared message, and a link with the same address is shown as a fallback. Below the form there are links to GitHub, LinkedIn and Telegram.

- The site has no server, so nothing the visitor types is stored or transmitted by the site.
- No phone number or home address is published.
- The address is not in the HTML source, which is checked by test T-17 and `check.mjs`; it is assembled from two parts in `config.js`.
- The deploy gate `npm run check:deploy` fails while the placeholder address is still in `config.js`.
