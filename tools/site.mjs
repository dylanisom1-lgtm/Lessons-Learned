#!/usr/bin/env node
// The site's helper. Needs Node 20 or newer and nothing else, except that "look" also needs Playwright.
//
//   node tools/site.mjs new <folder> "<Title>"   start an entry from the template, as a hidden draft
//   node tools/site.mjs check                    check the whole site, and say what to fix
//   node tools/site.mjs look [folder]            open the pages at computer and phone size, and take screenshots
//   node tools/site.mjs publish <folder>         show a draft on the front page, dated now
//   node tools/site.mjs updated <folder>         set an entry's "updated" date to today
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, posix, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NOT_ENTRIES = ['shared', 'template', 'tools', 'node_modules'];
const STATUSES = ['In progress', 'Finished', 'Paused'];
const TIME_ZONE = 'America/Detroit';
const LIMITS = { title: 45, short: 26, about: 170, lesson: 75, picture: 400, video: 3000 }; // characters, then KB

const at = (...p) => join(ROOT, ...p);
const read = p => readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n');
const git = (...args) => { try { return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trimEnd(); } catch { return null; } };
const listOf = code => vm.runInNewContext(`${code}\n;ENTRIES`, {}, { timeout: 2000 });
const plain = v => JSON.stringify(v);
const now = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'longOffset' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const day = `${p.year}-${p.month}-${p.day}`;
  return { day, time: `${day}T${p.hour}:${p.minute}:00${p.timeZoneName.replace('GMT', '') || '+00:00'}` };
};
const folders = () => readdirSync(ROOT, { withFileTypes: true }).filter(d => d.isDirectory() && !d.name.startsWith('.') && !NOT_ENTRIES.includes(d.name)).map(d => d.name);
const files = dir => readdirSync(at(dir), { withFileTypes: true }).flatMap(d => d.isDirectory() ? files(posix.join(dir, d.name)) : [posix.join(dir, d.name)]);
// existsSync ignores upper and lower case on Windows and Mac, but the live site doesn't
const exact = p => {
  let dir = ROOT;
  for (const part of p.split('/').filter(Boolean)) {
    if (!existsSync(dir) || !statSync(dir).isDirectory() || !readdirSync(dir).includes(part)) return false;
    dir = join(dir, part);
  }
  return true;
};
const stop = msg => { console.error(msg); process.exit(1); };

// ---------------------------------------------------------------- check
function check() {
  const bad = [], note = [];
  const fail = (where, what) => bad.push(`${where}: ${what}`);

  // What changed compared with the published site
  const head = git('rev-parse', 'HEAD');
  let base = git('rev-parse', '--verify', '-q', 'origin/main') || git('rev-parse', '--verify', '-q', 'main');
  if (base && base === head && process.env.CI) base = git('rev-parse', '--verify', '-q', 'HEAD~1');
  const from = base && git('merge-base', base, 'HEAD');
  const branch = process.env.GITHUB_HEAD_REF || git('branch', '--show-current') || '';
  const siteWork = /(^|\/)site[-/]/.test(branch), onMain = branch === 'main' || branch === '';
  const changed = from ? [
    ...(git('diff', '--no-renames', '--name-status', from) || '').split('\n').filter(Boolean).map(l => l.split('\t')),
    ...(git('ls-files', '-o', '--exclude-standard') || '').split('\n').filter(Boolean).map(f => ['A', f]),
  ] : [];

  // The list of entries
  let entries = [], before = [], listed = true;
  try { entries = listOf(read('entries.js')); } catch (e) { fail('entries.js', `can't be read, so the front page would be empty. ${e.message}`); listed = false; }
  if (!Array.isArray(entries)) { fail('entries.js', 'must hold a list called ENTRIES'); entries = []; }
  const old = from && git('show', `${from}:entries.js`);
  if (old) try { before = listOf(old); } catch { /* the published list was broken, so there is nothing to compare with */ }

  const seen = new Set(), today = now().day;
  for (const e of entries) {
    const who = `entries.js, "${e.folder || e.title || 'an entry with no folder'}"`;
    const need = (k, max) => {
      if (typeof e[k] !== 'string' || !e[k].trim()) return fail(who, `needs "${k}"`);
      if (max && e[k].length > max) fail(who, `"${k}" is ${e[k].length} characters. Keep it to ${max} so it fits`);
    };
    need('folder'); need('title', LIMITS.title); need('short', LIMITS.short); need('about', LIMITS.about); need('status'); need('back');
    if (seen.has(e.folder)) fail(who, 'is in the list twice'); seen.add(e.folder);
    if (e.folder && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.folder)) fail(who, 'folder names use small letters, numbers and dashes only');
    if (e.status && !STATUSES.includes(e.status)) fail(who, `status must be one of: ${STATUSES.join(', ')}`);
    if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d[+-]\d\d:\d\d$/.test(e.posted || '') || isNaN(Date.parse(e.posted))) fail(who, '"posted" must look like 2026-12-28T11:11:00-05:00');
    else if (Date.parse(e.posted) > Date.now() + 36e5) fail(who, '"posted" is in the future');
    if (!/^\d{4}-\d\d-\d\d$/.test(e.updated || '') || isNaN(Date.parse(e.updated))) fail(who, '"updated" must look like 2026-12-28');
    else if (e.updated > today) fail(who, '"updated" is in the future');
    else if (e.posted && e.updated < e.posted.slice(0, 10)) fail(who, '"updated" is before "posted"');
    if (!Array.isArray(e.lessons) || e.lessons.length < 3 || e.lessons.length > 8) fail(who, 'needs 3 to 8 lessons');
    for (const l of Array.isArray(e.lessons) ? e.lessons : []) if (typeof l !== 'string' || l.length > LIMITS.lesson) fail(who, `this lesson is over ${LIMITS.lesson} characters: ${l}`);
    if (!Array.isArray(e.alt) || e.alt.length !== 2 || e.alt.some(a => !a)) fail(who, 'needs "alt" with two descriptions, one for "then" and one for "now"');
    if (!/^#[0-9a-f]{6}$/i.test(e.back || '')) fail(who, '"back" must be a color like #dadadb');
    else if (contrast('#1b1a1e', e.back) < 4.5) fail(who, `the dark text is hard to read on ${e.back}. Use a lighter background`);
    for (const k of ['then', 'now', 'cutout']) {
      if (!e[k]) { fail(who, `needs "${k}", the name of a .webp picture in its img folder, without the ending`); continue; }
      const f = `${e.folder}/img/${e[k]}.webp`;
      if (!exact(f)) fail(who, `${f} doesn't exist`);
      else if (k === 'cutout' && !seeThrough(readFileSync(at(f)))) fail(who, `${f} needs a see-through background, because it stands on the timeline`);
    }
    if (JSON.stringify(e).match(/\[[A-Z][^\]a-z]{3,}\]/)) (e.draft ? note : bad).push(`${who}: still has placeholder text in [CAPITALS]`);

    const was = before.find(b => b.folder === e.folder);
    if (was && !was.draft && was.posted !== e.posted) fail(who, `"posted" was ${was.posted}. It's when the entry first went up, so it never changes`);
  }
  if (listed) for (const b of before) if (!entries.some(e => e.folder === b.folder)) (siteWork ? note : bad).push(`entries.js: "${b.folder}" was removed from the list`);

  // Each entry's folder
  for (const f of folders()) {
    if (listed && !seen.has(f)) fail(f, 'has no block in entries.js. Every folder at the top level is an entry');
    for (const n of ['index.html', 'README.md', 'img/share.jpg']) if (!exact(`${f}/${n}`)) fail(f, `needs ${n}`);
  }
  for (const f of seen) if (f && !exact(f)) fail(`entries.js, "${f}"`, 'has no folder with that name');

  // Pages, styles and scripts
  const drafts = new Set(entries.filter(e => e.draft).map(e => e.folder));
  for (const f of ['index.html', ...['shared', 'template', ...folders()].flatMap(files)]) {
    const kb = Math.round(statSync(at(f)).size / 1024), ext = extname(f).toLowerCase(), top = f.split('/')[0];
    if (/\.(webp|jpe?g|png|gif|avif)$/.test(ext) && kb > LIMITS.picture) fail(f, `is ${kb} KB. Keep pictures under ${LIMITS.picture} KB`);
    if (/\.(mp4|webm)$/.test(ext) && kb > LIMITS.video) fail(f, `is ${kb} KB. Keep videos under ${LIMITS.video} KB`);
    if (/\s/.test(f)) fail(f, 'has a space in its name');
    if (!['.html', '.css', '.js', '.md', '.json', '.svg', '.txt'].includes(ext)) continue;
    const text = read(f);
    const secret = text.match(/[A-Z]:\\Users\\[^\\\s<]+|\/(?:home|Users)\/(?!claude\b)[a-z][\w.-]+\/|\b(?:ghp|gho|github_pat|sk-ant|sk-proj|xox[bp])[-_][\w-]{12,}|\bAKIA[0-9A-Z]{16}\b|[\w.+-]+@(?!example\.)[\w-]+\.(?:com|org|net|io|gov|edu)\b/);
    if (secret && top !== 'shared') fail(f, `has something that looks private: ${secret[0].slice(0, 24)}…`);
    if (top !== 'template' && ['.html', '.md'].includes(ext) && !f.includes('/prompts/')) {
      const ph = text.match(/\[[A-Z][A-Z0-9 ,.:'’-]{3,}\]/);
      if (ph) (drafts.has(top) ? note : bad).push(`${f}: still has placeholder text, ${ph[0]}`);
    }
    if (ext === '.js') try { new vm.Script(text); } catch (e) { if (!/import|export/.test(e.message)) fail(f, `doesn't run: ${e.message}`); }
    if (ext === '.css') for (const m of text.matchAll(/url\(\s*["']?([^"')]+)/g)) link(f, m[1]);
    if (ext === '.html') page(f, text, top);
  }

  function link(f, ref) {
    if (/^(data:|#|mailto:|%23)/.test(ref) || ref.includes('${') || ref.includes('[')) return;
    if (/^(https?:)?\/\//.test(ref)) return fail(f, `loads ${ref} from another site. Keep files in the entry's folder`);
    if (ref.startsWith('/')) return fail(f, `${ref} starts with a slash, which breaks on the live site. Use a path like ../shared/icon.svg`);
    const p = posix.normalize(posix.join(posix.dirname(f), decodeURI(ref.split(/[?#]/)[0])));
    if (!exact(p)) fail(f, `points to ${ref}, which doesn't exist. Upper and lower case count`);
    const top = f.split('/')[0], other = p.split('/')[0];
    if (f.includes('/') && other !== top && folders().includes(other) && /\.(webp|jpe?g|png|svg|mp4|css|js|woff2)$/.test(p)) fail(f, `uses ${p}, which belongs to another entry. Copy it, so a change there can't break this page`);
  }

  function page(f, html, top) {
    const bare = html.replace(/<!--[\s\S]*?-->/g, ''), marks = bare.replace(/<script\b[\s\S]*?<\/script>/g, m => m.slice(0, m.indexOf('>') + 1));
    const has = (re, what) => { if (!re.test(marks)) fail(f, `needs ${what}`); };
    has(/<html[^>]+lang=/, 'a language on its <html> tag');
    has(/<meta name="viewport"/, 'the viewport line, or it will be tiny on phones');
    has(/<title>[^<]+<\/title>/, 'a <title>');
    has(/<meta name="description" content="[^"]+"/, 'a description');
    has(/<meta property="og:image" content="https:\/\/[^"]+"/, 'a sharing picture (og:image) with its full address');
    has(/shared\/fonts\.css/, "the shared fonts: ../shared/fonts.css");
    if ((marks.match(/<h1\b/g) || []).length !== 1) fail(f, 'needs exactly one <h1>');
    if (f !== 'index.html' && f.split('/').length === 2) {
      has(/<a\b[^>]*href="\.\.\/"/, 'a link back to the front page: <a class="home" href="../">');
      const og = marks.match(/og:image" content="([^"]+)"/)?.[1];
      if (og && top !== 'template' && !og.includes(`/${top}/`)) fail(f, 'its sharing picture belongs to another entry');
      const mine = existsSync(at(top, 'style.css')) ? read(`${top}/style.css`) : '';
      if (!/shared\/base\.css/.test(marks) && before.length && !before.some(b => b.folder === top)) fail(f, 'new entries need the shared look: ../shared/base.css');
      if (/@font-face|fonts\.googleapis/.test(mine + bare)) fail(f, "brings its own fonts. The site's two are in ../shared/fonts.css");
      if (!/prefers-reduced-motion/.test(mine + bare) && !/shared\/base\.css/.test(marks)) fail(f, 'needs a prefers-reduced-motion rule');
    }
    for (const m of marks.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) fail(f, `a picture has no alt text: ${m[0].slice(0, 70)}`);
    for (const m of marks.matchAll(/<video\b[^>]*>/g)) for (const w of ['muted', 'playsinline', 'poster']) if (!m[0].includes(w)) fail(f, `a video needs "${w}"`);
    if (/<iframe\b/.test(marks)) fail(f, 'has an <iframe>. Pages here stand on their own');
    for (const m of marks.matchAll(/<(script|link|img|video|source)\b[^>]*?\b(?:src|href|poster)="([^"]*)"/g)) link(f, m[2]);
    for (const m of marks.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) if (!/^(https?:)?\/\//.test(m[1]) && !m[1].endsWith('/')) link(f, m[1]);
    // Version stamps, so a browser never mixes an old script with a new page
    const out = html.replace(/((?:href|src)=")([^":?#]+\.(?:css|js))(?:\?v=[^"]*)?"/g, (all, a, ref) => {
      const p = posix.normalize(posix.join(posix.dirname(f), ref));
      if (!exact(p)) return all;
      return `${a}${ref}?v=${createHash('sha256').update(read(p)).digest('hex').slice(0, 8)}"`;
    });
    if (out !== html) process.env.CI ? fail(f, 'has old version stamps. Run "node tools/site.mjs check" and commit what it changes') : (writeFileSync(at(f), out), note.push(`${f}: refreshed the version stamps`));
  }

  // Staying in your own folder
  const touched = new Set(changed.map(([, f]) => f.split('/')[0]).filter(t => folders().includes(t) || before.some(b => b.folder === t)));
  const siteFiles = [...new Set(changed.map(([, f]) => f).filter(f => f !== 'entries.js' && !touched.has(f.split('/')[0])))];
  if (!siteWork && siteFiles.length) (onMain ? note : bad).push(`These files belong to the whole site: ${siteFiles.join(', ')}. Entry work shouldn't change them. If that's the job, use a branch named site/<what>`);
  if (!siteWork && touched.size > 1) (onMain ? note : bad).push(`This changes more than one entry: ${[...touched].join(', ')}. Use one branch for each`);
  if (!siteWork && !onMain) for (const b of before) {
    const e = entries.find(x => x.folder === b.folder);
    if (e && !touched.has(b.folder) && plain(e) !== plain(b)) fail('entries.js', `the block for "${b.folder}" changed, but this branch isn't about that entry`);
  }
  for (const e of entries) {
    const b = before.find(x => x.folder === e.folder);
    if (b && !e.draft && !b.draft && touched.has(e.folder) && e.updated === b.updated && e.updated < today) (onMain || siteWork ? note : bad).push(`"${e.folder}" changed but its date didn't. Run: node tools/site.mjs updated ${e.folder}`);
  }
  for (const [how, f] of changed) if (how === 'M' && /^[^/]+\/img\/.+\.(webp|png|mp4|webm)$/.test(f) && !f.startsWith('template/')) (onMain ? note : bad).push(`${f}: was replaced under the same name, so some visitors would keep seeing the old one. Give the new file a new name`);

  for (const n of note) console.log(`note  ${n}`);
  for (const b of bad) console.log(`FIX   ${b}`);
  console.log(bad.length ? `\n${bad.length} thing${bad.length > 1 ? 's' : ''} to fix.` : `\nAll good: ${entries.length} entries, ${drafts.size} hidden as drafts.`);
  if (bad.length) process.exitCode = 1;
}

function contrast(a, b) {
  const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4).reduce((s, c, i) => s + c * [.2126, .7152, .0722][i], 0);
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + .05) / (y + .05);
}
function seeThrough(b) {
  const kind = b.toString('latin1', 12, 16);
  return kind === 'VP8X' ? !!(b[20] & 16) : kind === 'VP8L' ? !!(b[24] & 16) : false;
}

// ---------------------------------------------------------------- look
async function look(only) {
  let pw;
  try { pw = await import('playwright'); } catch { stop('"look" needs Playwright. Run this once, in this folder:\n  npm install --no-save playwright'); }
  const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
  // Served from /Lessons-Learned/ like the live site, so a path that only works at the top level fails here too
  const server = createServer((q, r) => {
    let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    if (!p.startsWith('/Lessons-Learned/')) { r.writeHead(404); return r.end(); }
    p = p.slice(17); if (!p || p.endsWith('/')) p += 'index.html';
    if (relative(ROOT, at(p)).startsWith('..') || !exact(p) || statSync(at(p)).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); r.end(readFileSync(at(p)));
  });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const home = `http://127.0.0.1:${server.address().port}/Lessons-Learned/`, shots = at('.screenshots');
  mkdirSync(shots, { recursive: true });
  const entries = listOf(read('entries.js')), shown = entries.filter(e => !e.draft).length;
  if (only && !entries.some(e => e.folder === only)) stop(`There is no entry called "${only}".`);
  const pages = only ? ['', only] : ['', ...entries.map(e => e.folder)];
  // Playwright's own browser if it's there, otherwise Chrome or Edge from this computer
  let browser;
  for (const o of [{}, { channel: 'chrome' }, { channel: 'msedge' }]) if (!browser) browser = await pw.chromium.launch(o).catch(() => null);
  if (!browser) { server.close(); stop('"look" found no browser. Install Chrome, or run: npx playwright install chromium'); }
  const bad = [];
  for (const p of pages) for (const [size, width, height] of [['computer', 1400, 900], ['phone', 390, 844]]) {
    const name = `${p || 'front'}-${size}`, page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    const say = m => bad.push(`${name}: ${m}`);
    page.on('pageerror', e => say(`script error, ${e.message}`));
    page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) say(m.text()); });
    page.on('response', r => { if (r.status() >= 400) say(`missing file, ${r.url().replace(home, '')}`); });
    page.on('request', r => { if (!r.url().startsWith(home) && !/^(data|blob):/.test(r.url())) say(`loads something from outside the site, ${r.url()}`); });
    await page.goto(home + (p ? `${p}/` : ''), { waitUntil: 'load' });
    await page.waitForTimeout(500);
    const tall = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < tall; y += 600) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(60); }
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(1000);
    const wide = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth));
    if (wide > width + 1) say(`is ${wide - width} px wider than the screen, so it scrolls sideways`);
    const blank = await page.evaluate(() => [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.getAttribute('src')));
    if (blank.length) say(`pictures that don't show: ${blank.join(', ')}`);
    if (!p) { const n = await page.locator('.entry').count(); if (n !== shown) say(`shows ${n} entries instead of ${shown}`); }
    await page.screenshot({ path: join(shots, `${name}.png`), fullPage: true });
    await page.close();
  }
  await browser.close(); server.close();
  for (const b of bad) console.log(`FIX   ${b}`);
  console.log(`${bad.length ? `\n${bad.length} to fix. ` : ''}Screenshots are in .screenshots/. Open them and look before calling it done.`);
  if (bad.length) process.exitCode = 1;
}

// ---------------------------------------------------------------- new, publish, updated
const block = folder => {
  const s = read('entries.js'), i = s.indexOf(`    folder: '${folder}',`);
  if (i < 0) stop(`There is no entry called "${folder}" in entries.js.`);
  const from = s.lastIndexOf('\n  {', i) + 1, to = s.indexOf('\n  },', i) + 5;
  return { s, from, to, text: s.slice(from, to) };
};
const save = ({ s, from, to }, text) => writeFileSync(at('entries.js'), s.slice(0, from) + text + s.slice(to));

function start(folder, title) {
  if (!folder || !title) stop('Usage: node tools/site.mjs new <folder> "<Title>"');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(folder) || NOT_ENTRIES.includes(folder)) stop('Folder names use small letters, numbers and dashes, such as jar-terrarium.');
  if (existsSync(at(folder))) stop(`${folder} already exists.`);
  if (title.length > LIMITS.title) stop(`That title is ${title.length} characters. Keep it to ${LIMITS.title}.`);
  cpSync(at('template'), at(folder), { recursive: true });
  const safe = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  for (const f of ['index.html', 'README.md']) writeFileSync(at(folder, f), read(`${folder}/${f}`).replaceAll('[TITLE]', f === 'README.md' ? title : safe).replaceAll('[FOLDER]', folder));
  const q = t => `'${t.replace(/\\/g, '\\\\').replace(/'/g, '’')}'`, t = now(), s = read('entries.js');
  writeFileSync(at('entries.js'), s.replace('const ENTRIES = [\n', () => `const ENTRIES = [
  {
    folder: '${folder}',
    draft: true,
    title: ${q(title)},
    short: ${q(title.slice(0, LIMITS.short).trim())},
    posted: '${t.time}',
    updated: '${t.day}',
    about: '[ONE OR TWO SENTENCES: WHAT IT IS AND WHAT A READER GETS FROM IT]',
    status: 'In progress',
    cutout: 'cutout', then: 'then', now: 'now', back: '#dadadb',
    alt: ['[WHAT THE FIRST PICTURE SHOWS]', '[WHAT THE CURRENT PICTURE SHOWS]'],
    lessons: [
      '[THE MOST USEFUL LESSON, IN ONE SENTENCE]',
      '[THE NEXT ONE]',
      '[AND ONE MORE]',
    ],
  },
`));
  console.log(`Started ${folder}/ as a hidden draft. Fill in the [CAPITALS] there and in entries.js, and replace the pictures in ${folder}/img/.`);
}
function publish(folder) {
  const b = block(folder); if (!/\n    draft: true,/.test(b.text)) stop(`"${folder}" is already on the front page.`);
  const t = now();
  save(b, b.text.replace(/\n    draft: true,/, '').replace(/posted: '[^']*'/, `posted: '${t.time}'`).replace(/updated: '[^']*'/, `updated: '${t.day}'`));
  console.log(`"${folder}" will show on the front page, posted ${t.time}.`);
}
function updated(folder) {
  const b = block(folder), t = now();
  save(b, b.text.replace(/updated: '[^']*'/, `updated: '${t.day}'`));
  console.log(`"${folder}" is marked as updated ${t.day}.`);
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'new') start(...args);
else if (cmd === 'check') check();
else if (cmd === 'look') await look(args[0]);
else if (cmd === 'publish') publish(args[0]);
else if (cmd === 'updated') updated(args[0]);
else console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 9).map(l => l.replace(/^\/\/ ?/, '')).join('\n'));
