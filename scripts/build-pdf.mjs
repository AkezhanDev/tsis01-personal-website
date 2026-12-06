// Builds the submission PDFs from the Markdown documents, with the Playwright browser that the
// tests already use (no extra dependency). A small Markdown subset is enough for these documents:
// headings, paragraphs, lists, tables, block quotes, fenced code, images, links, bold, italic, code.
// Usage: node scripts/build-pdf.mjs   ->   submission/01_Report.pdf, submission/03_AI_Evidence.pdf
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const root = resolve(dirname(new URL(import.meta.url).pathname), '..');
const out = join(root, 'submission');
mkdirSync(out, { recursive: true });

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function inline(text, base) {
  const codes = [];
  let t = text.replace(/`([^`]+)`/g, (m, c) => `\u0000${codes.push(c) - 1}\u0000`);
  t = esc(t);
  t = t.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (m, alt, src) => `<img alt="${alt}" src="${pathToFileURL(resolve(base, src)).href}">`);
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, href) => (/^https?:/.test(href) ? `<a href="${href}">${label}</a>` : `<span class="ref">${label}</span>`));
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return t.replace(/\u0000(\d+)\u0000/g, (m, i) => `<code>${esc(codes[i])}</code>`);
}

function render(md, base) {
  const lines = md.replace(/\r/g, '').split('\n');
  const html = [];
  let i = 0;
  const isTable = (l) => /^\s*\|.*\|\s*$/.test(l);
  const cells = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());
  while (i < lines.length) {
    const line = lines[i];
    const fence = /^(`{3,})\s*([\w-]*)\s*$/.exec(line);
    if (fence) {
      const body = [];
      i += 1;
      while (i < lines.length && !new RegExp(`^\`{${fence[1].length},}\\s*$`).test(lines[i])) body.push(lines[i++]);
      i += 1;
      if (fence[2] === 'markdown') html.push(`<div class="reply">${render(body.join('\n'), base)}</div>`);
      else html.push(`<pre><code>${esc(body.join('\n'))}</code></pre>`);
      continue;
    }
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) { html.push(`<h${h[1].length}>${inline(h[2], base)}</h${h[1].length}>`); i += 1; continue; }
    if (isTable(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const head = cells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && isTable(lines[i])) rows.push(cells(lines[i++]));
      html.push(`<table><thead><tr>${head.map((c) => `<th>${inline(c, base)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c, base)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
      continue;
    }
    if (/^>\s?/.test(line)) {
      const body = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) body.push(lines[i++].replace(/^>\s?/, ''));
      html.push(`<blockquote>${render(body.join('\n'), base)}</blockquote>`);
      continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const items = [];
      while (i < lines.length && (/^\s*([-*]|\d+\.)\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))) {
        const m = /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(lines[i]);
        if (m) items.push({ depth: m[1].length >= 2 ? 1 : 0, ordered: /\d/.test(m[2]), text: m[3], extra: [] });
        else items[items.length - 1].extra.push(lines[i].trim());
        i += 1;
      }
      let out = '';
      let open = [];
      for (const it of items) {
        const tag = it.ordered ? 'ol' : 'ul';
        while (open.length > it.depth + 1) out += `</li></${open.pop()}>`;
        if (open.length < it.depth + 1) { out += `<${tag}>`; open.push(tag); } else out += '</li>';
        out += `<li>${inline([it.text, ...it.extra].join(' '), base)}`;
      }
      while (open.length) out += `</li></${open.pop()}>`;
      html.push(out);
      continue;
    }
    if (line.trim() === '' || /^---+\s*$/.test(line)) { i += 1; continue; }
    const para = [];
    while (i < lines.length && lines[i].trim() !== '' && !/^(#{1,4}\s|`{3,}|>|\s*\|)/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) para.push(lines[i++]);
    html.push(`<p>${inline(para.join(' '), base)}</p>`);
  }
  return html.join('\n');
}

const css = `
@page { size: A4; margin: 18mm 16mm 18mm 16mm; }
body { font: 10pt/1.45 -apple-system, "Helvetica Neue", Arial, sans-serif; color: #172338; }
h1 { font-size: 20pt; margin: 0 0 8pt; color: #102a5c; page-break-before: always; }
h1.first, .cover h1 { page-break-before: avoid; }
h2 { font-size: 14pt; margin: 16pt 0 6pt; color: #102a5c; page-break-after: avoid; }
h3 { font-size: 11.5pt; margin: 12pt 0 4pt; page-break-after: avoid; }
h4 { font-size: 10.5pt; margin: 10pt 0 4pt; }
p, li { margin: 0 0 5pt; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0 10pt; font-size: 8.6pt; page-break-inside: auto; }
tr { page-break-inside: avoid; }
th, td { border: 1px solid #b9c3d0; padding: 3pt 5pt; vertical-align: top; text-align: left; }
th { background: #e8eef7; }
code { font: 8.6pt Menlo, monospace; background: #f1f4f8; padding: 0 2px; border-radius: 2px; overflow-wrap: anywhere; }
pre { background: #f1f4f8; padding: 6pt; border-radius: 4px; white-space: pre-wrap; overflow-wrap: anywhere; font-size: 8.2pt; }
pre code { background: none; padding: 0; }
blockquote { margin: 6pt 0; padding: 4pt 10pt; border-left: 3px solid #234f99; background: #f5f8fd; }
.reply { border: 1px solid #c9d3df; border-radius: 6px; padding: 6pt 10pt; margin: 6pt 0 10pt; background: #fbfcfe; }
.reply h1, .reply h2 { font-size: 11.5pt; page-break-before: avoid; color: #172338; }
.reply h3 { font-size: 10.5pt; }
img { max-width: 100%; display: block; margin: 6pt auto; page-break-inside: avoid; }
.shots { display: grid; grid-template-columns: 1fr 1fr; gap: 8pt; }
.shots figure { margin: 0; page-break-inside: avoid; }
.shots img { max-height: 115mm; object-fit: contain; border: 1px solid #c9d3df; }
figcaption { font-size: 8pt; color: #485568; text-align: center; }
a { color: #234f99; }
.ref { color: #234f99; }
.cover { height: 250mm; display: flex; flex-direction: column; justify-content: center; }
.cover h1 { font-size: 26pt; }
.cover table { width: auto; font-size: 10pt; }
.toc li { margin: 0 0 2pt; }
`;

const git = (cmd) => execSync(`git ${cmd}`, { cwd: root }).toString().trim();
// the release on the cover is the tagged one, even when the build scripts changed after the tag
const commit = git('rev-parse --short "v1.0^{commit}"');
const read = (p) => readFileSync(join(root, p), 'utf8');
const section = (p) => render(read(p), dirname(join(root, p)));

function cover(title, subtitle, rows, toc) {
  return `<div class="cover"><h1>${esc(title)}</h1><p>${esc(subtitle)}</p>
<table>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join('')}</table>
<h3>Contents</h3><ol class="toc">${toc.map((t) => `<li>${esc(t)}</li>`).join('')}</ol></div>`;
}

const meta = [
  ['Course', 'Software Engineering, KBTU'],
  ['Assignment', 'Teacher-Supervised Individual Study #01: personal website'],
  ['Student', 'Akezhan Amanzhol'],
  ['Public site', '<a href="https://akezhan.page.gd">https://akezhan.page.gd</a>'],
  ['Release', `tag <code>v1.0</code>, commit <code>${commit}</code>`],
  ['Source', '<a href="https://github.com/AkezhanDev/tsis01-personal-website">github.com/AkezhanDev/tsis01-personal-website</a> (release <code>v1.0</code>)'],
  ['Date', '6 December 2026'],
];

const shots = [
  ['index-en-desktop-light.jpg', 'Home, English, desktop'],
  ['index-kk-phone-light.jpg', 'Home, Kazakh, phone'],
  ['about-ru-phone-light.jpg', 'About, Russian, phone'],
  ['work-en-phone-dark.jpg', 'Work, English, phone, dark theme'],
  ['contact-kk-phone-light.jpg', 'Contact, Kazakh, phone'],
  ['no-such-page-en-desktop-dark.jpg', '404 page, desktop, dark theme'],
];
const gallery = `<h2>Launch screenshots (deployed site)</h2><p>All 40 screenshots (every page, three languages, desktop and phone, light and dark) are in <code>docs/launch/screens/</code> of the source archive.</p>
<div class="shots">${shots.map(([f, c]) => `<figure><img src="${pathToFileURL(join(root, 'docs/launch/screens', f)).href}"><figcaption>${c}</figcaption></figure>`).join('')}</div>`;

const docs = {
  '01_Report.pdf': {
    head: cover('Personal website: project report', 'TSIS #01, Software Engineering', meta, [
      'T1 Requirements, user stories, backlog and iterations',
      'T2 Content, privacy and ethics',
      'T3 Software design, diagrams and design decisions',
      'T6 Traceability, tests, security and manual testing',
      'T8 Launch record, screenshots and reflection',
    ]),
    body: [
      section('docs/T1_requirements.md'),
      section('docs/T2_content_privacy_ethics.md'),
      section('docs/T3_software_design.md'),
      section('docs/T6_traceability_and_tests.md'),
      section('docs/T8_launch_and_reflection.md').replace('<h2>2. Reflection</h2>', `${gallery}<h2>2. Reflection</h2>`),
    ],
  },
  '03_AI_Evidence.pdf': {
    head: cover('AI evidence', 'TSIS #01, Software Engineering', meta, [
      'Tools, method, exchanges 0 to 7 (2026-11-28), agentic review, AI-use record',
      'Exchanges 8 to 15 (2026-12-06): prompts, responses and evaluation',
    ]),
    body: [section('docs/AI_EVIDENCE.md'), section('docs/ai/04_exchanges_2026-12-06.md')],
  },
};

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
for (const [name, { head, body }] of Object.entries(docs)) {
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${name}</title><style>${css}</style></head><body>${head}${body.join('\n')}</body></html>`;
  const tmp = join(out, `.${name}.html`);
  writeFileSync(tmp, html);
  await page.goto(pathToFileURL(tmp).href);
  await page.pdf({
    path: join(out, name), format: 'A4', printBackground: true, displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: `<div style="font-size:7pt;width:100%;text-align:center;color:#667">${name.replace('.pdf', '')} · Akezhan Amanzhol · page <span class="pageNumber"></span> of <span class="totalPages"></span></div>`,
    margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' },
  });
  console.log(`${name}: written`);
}
await browser.close();
