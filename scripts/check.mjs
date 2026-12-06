// Static checks: translation parity, key usage, security hygiene.
// Run with --deploy to also fail on placeholder contact details.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const site = join(root, 'site');
const deploy = process.argv.includes('--deploy');
const problems = [];
const fail = (msg) => problems.push(msg);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function load(file) {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(file, 'utf8'), sandbox);
  return sandbox.window;
}

const langs = ['en', 'ru', 'kk'];
// one file per language keeps every script under the NFR-07 line limit
const dict = {};
for (const lang of langs) {
  const file = join(site, `assets/js/translations-${lang}.js`);
  if (!existsSync(file)) fail(`missing ${file}`);
  else Object.assign(dict, load(file).SITE_I18N);
}

// 1. identical key sets, no empty values
const base = Object.keys(dict.en);
for (const lang of langs) {
  const keys = Object.keys(dict[lang]);
  for (const k of base) if (!keys.includes(k)) fail(`[${lang}] missing key ${k}`);
  for (const k of keys) {
    if (!base.includes(k)) fail(`[${lang}] extra key ${k}`);
    if (String(dict[lang][k]).trim() === '') fail(`[${lang}] empty value for ${k}`);
  }
}

// 2. every key used in HTML exists, and every key is used somewhere
const htmlFiles = walk(site).filter((f) => extname(f) === '.html');
const used = new Set();
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) used.add(m[1]);
  for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
    m[1].split(';').forEach((pair) => used.add(pair.split(':')[1]));
  }
  const page = /data-page="([^"]+)"/.exec(html)?.[1];
  if (!page) fail(`${file}: missing data-page`);
  else {
    used.add(`page.${page}.title`);
    used.add(`page.${page}.desc`);
  }
  if (!/<meta charset="utf-8">/i.test(html)) fail(`${file}: missing UTF-8 charset`);
  if (!/<html lang="en">/.test(html)) fail(`${file}: missing default lang`);
  if (!/Content-Security-Policy/.test(html)) fail(`${file}: missing CSP`);
  if (/<script(?![^>]*\ssrc=)[^>]*>/i.test(html)) fail(`${file}: inline script`);
  // outgoing links to the owner's public profiles and projects are allowed: a link loads nothing
  // until the visitor clicks it. Every other external URL (script, style, image, form) is not.
  for (const m of html.matchAll(/<a\s[^>]*href="(https:\/\/[^"]+)"[^>]*>/gi)) {
    if (!/rel="noopener noreferrer"/.test(m[0])) fail(`${file}: external link without rel="noopener noreferrer": ${m[1]}`);
  }
  if (/https?:\/\//i.test(html.replace(/<a\s[^>]*href="https:\/\/[^"]+"[^>]*>/gi, ''))) fail(`${file}: external URL outside a link`);
  if (/[\w.+-]+@[\w-]+\.[\w.-]+/.test(html)) fail(`${file}: e-mail address in static HTML`);
}
// keys built dynamically in contact.js
['contact.err.name', 'contact.err.email', 'contact.err.message', 'contact.status.ok', 'contact.subject'].forEach((k) => used.add(k));
for (const k of used) if (!base.includes(k)) fail(`key used but not defined: ${k}`);
for (const k of base) if (!used.has(k)) fail(`key defined but unused: ${k}`);

// 3. no external URLs or secret patterns in code and config
const secretPatterns = [/AKIA[0-9A-Z]{16}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /(password|passwd|secret|api[_-]?key|token)\s*[:=]\s*['"][^'"]+['"]/i];
const codeFiles = [...walk(site), ...walk(join(root, 'scripts')), ...walk(join(root, 'tests'))].filter((f) => ['.js', '.mjs', '.css', '.html', '.htaccess', ''].includes(extname(f)));
for (const file of codeFiles) {
  const text = readFileSync(file, 'utf8');
  if (['.js', '.css'].includes(extname(file)) && file.startsWith(site) && /https?:\/\//.test(text)) fail(`${file}: external URL`);
  for (const re of secretPatterns) if (re.test(text) && !file.endsWith('check.mjs')) fail(`${file}: looks like a secret (${re})`);
}

// 4. size limits from NFR-07
for (const file of walk(join(site, 'assets')).filter((f) => ['.js', '.css'].includes(extname(f)))) {
  const lines = readFileSync(file, 'utf8').split('\n').length;
  const limit = extname(file) === '.css' ? 600 : 300;
  if (lines > limit) fail(`${file}: ${lines} lines, limit ${limit}`);
}

// 4b. files the host needs
for (const name of ['robots.txt', '.htaccess', '404.html', 'index.html']) {
  if (!existsSync(join(site, name))) fail(`missing site/${name}`);
}

// 5. deploy gate: contact address must be replaced
if (deploy) {
  const cfg = load(join(site, 'assets/js/config.js')).SITE_CONFIG;
  if (/example\.(com|org|net)$/i.test(cfg.mailDomain)) fail('config.js still has the example.com contact address');
}

if (problems.length) {
  console.error('CHECK FAILED\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(`CHECK OK: ${base.length} keys x ${langs.length} languages, ${htmlFiles.length} pages${deploy ? ', deploy gate passed' : ''}`);
