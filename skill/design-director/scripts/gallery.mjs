#!/usr/bin/env node
// Collects candidate references from a design-award gallery: the site's own link and the
// gallery's facts about it (award, date, description, tags, category, judges' scores). Only facts
// and links are kept; no gallery screenshot or text is copied into a page (rules/copyright.md).
// Each site is then read on its own with read.mjs and speed.mjs (library/intake.md → Scanning).
//
//   node gallery.mjs cssda [--list winners|nominees] [--pages 1-10] [--delay 3000]
//        [--out data/references/sources/cssda.json]
//
// Polite by design: one request at a time, a pause between requests (3 s by default), the
// gallery's robots.txt checked before any page is opened, resumable (pages already collected are
// skipped). A gallery that answers with a bot check (a challenge page) is not worked around: the
// script stops and says so. Galleries checked on 2026-12-23: CSS Design Awards allows it (robots.txt
// blocks only DotBot); Awwwards resets every connection from the cloud session; Land-book serves a
// Cloudflare challenge; Godly disallows AI crawlers. Those are not collected.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, parseArgs } from './lib/browser.mjs';

const args = parseArgs(process.argv.slice(2));
const [source] = args._;
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

// Parses a CSS Design Awards site page's text (exported for the selftest).
export function parseCssdaText(text) {
  const t = String(text).replace(/\r/g, '');
  const num = (re) => {
    const m = t.match(re);
    return m ? Number(m[1]) : null;
  };
  const award = t.match(/\b(WEBSITE OF THE DAY|SPECIAL KUDOS|NOMINEE|WEBSITE OF THE MONTH|WEBSITE OF THE YEAR)\b\s*(\d{4}\s+[A-Z]{3}\s+\d{1,2})?/);
  const line = (k) => (t.match(new RegExp(`${k}:\\s*([^\\n]+)`)) || [])[1]?.trim() || null;
  // Judges: blocks of "UI\n9\nUX\n8\nINN\n9".
  const judges = [...t.matchAll(/\bUI\s*\n\s*([\d.]+)\s*\n\s*UX\s*\n\s*([\d.]+)\s*\n\s*INN\s*\n\s*([\d.]+)/g)].map((m) => ({ ui: +m[1], ux: +m[2], inn: +m[3] }));
  const mean = (k) => (judges.length ? Math.round((judges.reduce((a, j) => a + j[k], 0) / judges.length) * 100) / 100 : null);
  let name = null;
  if (award) {
    // Skip a month or year award written after the date ("/ WOTM AUG").
    const after = t.slice(award.index + award[0].length).split('\n').map((s) => s.trim()).filter((s) => s && !/^\//.test(s));
    name = after[0] || null;
  }
  return {
    award: award ? award[1].toLowerCase() : null,
    date: award && award[2] ? award[2] : null,
    name,
    about: line('ABOUT'),
    tags: (line('TAGS') || '').split(',').map((s) => s.trim()).filter(Boolean),
    category: line('CATEGORY'),
    public: { ui: num(/UI DESIGN\s*\n\s*([\d.]+)/), ux: num(/UX DESIGN\s*\n\s*([\d.]+)/), innovation: num(/INNOVATION\s*\n\s*([\d.]+)/) },
    judgesScore: num(/FINAL JUDGE'?S SCORE\s*\n\s*([\d.]+)/),
    judges: { n: judges.length, ui: mean('ui'), ux: mean('ux'), innovation: mean('inn') },
  };
}

async function robotsAllows(page, origin, paths) {
  const r = await page.goto(`${origin}/robots.txt`, { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => null);
  if (!r || r.status() >= 400) return { ok: true, note: 'no robots.txt' };
  const text = await page.evaluate(() => document.body.innerText);
  // The rules for "User-agent: *" (and none naming a generic browser).
  const groups = text.split(/\n(?=user-agent:)/i);
  const star = groups.filter((g) => /user-agent:\s*\*/i.test(g)).join('\n');
  const dis = [...star.matchAll(/^disallow:\s*(\S+)/gim)].map((m) => m[1]);
  const blocked = paths.filter((p) => dis.some((d) => d !== '' && p.startsWith(d.replace(/\*$/, ''))));
  return { ok: !blocked.length, note: blocked.length ? `robots.txt disallows ${blocked.join(', ')}` : 'robots.txt allows it' };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

if (source === 'cssda') {
  const list = args.list === 'nominees' ? 'wotd-award-nominees' : 'wotd-award-winners';
  const [p0, p1] = String(args.pages || '1-5').split('-').map(Number);
  const delay = Math.max(2000, Number(args.delay || 3000));
  const out = path.resolve(args.out || path.join(repo, 'data/references/sources/cssda.json'));
  const store = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : { source: 'CSS Design Awards', collected: [], items: [] };
  const have = new Set(store.items.map((x) => x.galleryUrl));
  const browser = await launch();
  const page = await browser.newPage();
  const origin = 'https://www.cssdesignawards.com';
  const rob = await robotsAllows(page, origin, [`/${list}`, '/sites/']);
  console.log(`robots: ${rob.note}`);
  if (!rob.ok) {
    await browser.close();
    process.exit(1);
  }
  const challenged = async () => /just a moment|attention required|verify you are human|cf-chl/i.test(await page.title() + (await page.content()).slice(0, 4000));
  for (let n = p0; n <= (p1 || p0); n++) {
    await sleep(delay);
    const url = `${origin}/${list}${n > 1 ? `?page=${n}` : ''}`;
    const r = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 }).catch(() => null);
    if (!r || r.status() >= 400 || (await challenged())) {
      console.log(`stopped at ${url}: ${r ? r.status() : 'no answer'} (a bot check is not worked around)`);
      break;
    }
    const links = [...new Set(await page.evaluate(() => [...document.querySelectorAll('a[href*="/sites/"]')].map((a) => a.href.split('#')[0])))].filter((h) => /\/sites\/[^/]+\/\d+\/?$/.test(h));
    let added = 0;
    for (const g of links) {
      if (have.has(g)) continue;
      await sleep(delay);
      const rr = await page.goto(g, { waitUntil: 'domcontentloaded', timeout: 40000 }).catch(() => null);
      if (!rr || rr.status() >= 400 || (await challenged())) {
        console.log(`skipped ${g}: ${rr ? rr.status() : 'no answer'}`);
        continue;
      }
      const facts = parseCssdaText(await page.evaluate(() => document.body.innerText));
      const site = await page.evaluate(() => (document.querySelector('a.single-website__thumbnail') || {}).href || null);
      const studio = await page.evaluate(() => (document.querySelector('.single-website__author__name') || {}).textContent?.trim() || null);
      store.items.push({ galleryUrl: g, list, site, studio, ...facts });
      have.add(g);
      added++;
    }
    store.collected.push({ page: n, list, at: new Date().toISOString(), added });
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, JSON.stringify(store, null, 1) + '\n');
    console.log(`${list} page ${n}: ${links.length} sites, ${added} new (total ${store.items.length})`);
  }
  await browser.close();
} else if (source) {
  console.error(`Unknown source "${source}". Supported: cssda (others checked and refused: see the header of this file).`);
  process.exit(2);
} else if (process.argv[1] && process.argv[1].endsWith('gallery.mjs')) {
  console.error('Usage: node gallery.mjs cssda [--list winners|nominees] [--pages 1-10] [--delay 3000] [--out file]');
  process.exit(2);
}
