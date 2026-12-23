#!/usr/bin/env node
// Labels for references (library/labels.md): measured facts, a fixed vocabulary for the
// labeller's description, and the checks that keep the two apart.
//
//   node label.mjs measure <id…> [--captures dir] [--no-picture]
//        facts from read.json, speed.json and gallery.json → <captures>/<id>/labels.json
//        (an existing description and scores are kept), plus first.webp (a small first screen)
//   node label.mjs check <id…> [--captures dir]
//        refuses a description value outside the vocabulary, or a label without evidence
//   node label.mjs brief <id…> [--out file]       the labeller's input for these sites
//   node label.mjs pick <sources.json> [--n 40] [--from 45]
//        chooses a batch from gallery candidates: small-business sectors first, a spread of the
//        judges' scores, one site per studio → data/references/scan-picked.json
//   node label.mjs batch <scan-picked.json> --batch 017
//        the picked sites as a reference batch: batch-017.json (entries the library builds from),
//        batch-017.txt (id and link, for read.mjs) and captures/<id>/gallery.json (the gallery's facts)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs, launch } from './lib/browser.mjs';
import { toWebp } from './lib/webp.mjs';

const args = parseArgs(process.argv.slice(2));
const [cmd, ...ids] = args._;
const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(skill, '../..');
const captures = path.resolve(args.captures || path.join(repo, 'data/references/captures'));
const readJson = (p, d = null) => {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return d; }
};

// The vocabulary of library/labels.md → 2. Description. One list, used by check and brief.
const recipes = (() => {
  const r = readJson(path.join(skill, 'motion/recipes.json'), { recipes: [] });
  return (r.recipes || r).map((x) => x.id);
})();
export const VOCAB = {
  sector: ['food', 'beauty', 'fashion', 'health', 'hospitality', 'property', 'education', 'software', 'finance', 'culture', 'agency', 'commerce', 'nonprofit', 'event', 'sport', 'other'],
  pageType: ['brand-home', 'shop', 'launch', 'service', 'booking', 'portfolio', 'story', 'editorial', 'event'],
  layout: ['grid', 'composed', 'wild'],
  compositions: ['scale-scatter', 'offset-pair', 'type-over-picture', 'checker-fields', 'stepped-drift', 'window-open', 'chapter-cover', 'horizontal-track', 'object-thread', 'pedestal', 'statement-band', 'index-in-type'],
  typeExpression: ['quiet', 'firm', 'expressive'],
  typeStyle: ['grotesk', 'serif', 'serif-italic-mix', 'condensed', 'rounded', 'mono', 'script', 'custom-display'],
  colour: ['mono', 'duo', 'chapter-colours', 'product-colours', 'full-palette', 'dark'],
  colourEnergy: ['calm', 'bold'],
  imagery: ['photo-real', 'photo-product', 'illustration', '3d', 'ui', 'video', 'type-only'],
  pictureTreatment: ['full-bleed', 'framed', 'arched', 'cut-out', 'collage', 'staggered', 'tilted'],
  motionRecipes: recipes,
  avoid: ['loader', 'entrance-gate', 'popup-first-screen', 'scroll-jacking', 'hover-only', 'tiny-text', 'low-contrast', 'heavy-video', 'endless-marquee', 'no-action', 'sample-content'],
};
const LISTS = new Set(['compositions', 'imagery', 'pictureTreatment', 'motionRecipes', 'avoid']);
const FREE = new Set(['brandDevice', 'business', 'takeaways', 'note']);

// Facts from the fast reader and the lab phone (exported for the selftest).
export function measureFacts(read, speed, gallery) {
  const steps = (read && read.scroll) || [];
  const stepsWith = (k, min = 1) => steps.filter((s) => s[k] && s[k].count >= min).length;
  const load = (read && read.load) || [];
  const at = (ms) => (load.find((l) => l.atMs === ms) || {}).visibleText;
  const motion = (read && read.motion) || {};
  const canvases = motion.canvases || [];
  const height = motion.pageHeight || 0;
  // Sideways on scroll: 3+ elements at 3+ steps, and not the same count every time (a marquee that
  // always runs). Pinned: a sticky element at least 600 px tall, or the pinned count jumping by 20+
  // between steps (a pin starting or ending); a constant count is fixed UI (headers, buttons).
  const sideCounts = steps.map((s) => (s.sideways ? s.sideways.count : 0)).filter((c) => c >= 3);
  const sideways = sideCounts.length >= 3 && new Set(sideCounts).size > 1;
  const pinCounts = steps.map((s) => (s.pinned ? s.pinned.count : 0)).filter((c) => c > 0); // the page's end shows none
  const pinned = (motion.sticky || []).some((x) => (x.height || 0) >= 600) || (pinCounts.length > 1 && Math.max(...pinCounts) - Math.min(...pinCounts) >= 20);
  const entrance = read && read.entered && read.entered.some((e) => !/cookie|accept|agree|ok\b|setuju|terima/i.test(e)) ? 'gate' : at(2500) !== undefined && at(2500) <= 2 ? 'loader' : 'none';
  const length = height && height <= 1000 && sideways ? 'horizontal' : height < 4000 ? 'short' : height <= 12000 ? 'medium' : height <= 25000 ? 'long' : 'very-long';
  const kb = speed && speed.firstLoad ? speed.firstLoad.kb : null;
  const facts = {
    motion: {
      libraries: motion.libraries || [],
      webgl: canvases.some((c) => c.webgl),
      canvasCover: canvases.reduce((m, c) => Math.max(m, c.share || 0), 0),
      videos: motion.videos || 0,
      autoplay: motion.autoplayVideos || 0,
      pinned,
      sideways,
      parallax: stepsWith('slower', 1) + stepsWith('faster', 1) >= 2,
      scrollDriven: motion.cssScrollDriven || 0,
    },
    entrance,
    length: read ? length : null,
    speed: speed ? {
      weight: kb == null ? null : kb < 1024 ? 'light' : kb < 3072 ? 'medium' : kb < 8192 ? 'heavy' : 'very-heavy',
      lcpS: speed.lcpMs != null ? Math.round(speed.lcpMs / 100) / 10 : null,
      titleS: speed.titleMs != null ? Math.round(speed.titleMs / 100) / 10 : null,
      firstLoadKB: kb,
      jsKB: speed.firstLoad ? speed.firstLoad.byKind.js || 0 : null,
    } : null,
  };
  if (gallery) facts.gallery = { source: gallery.source || 'cssda', award: gallery.award, date: gallery.date, category: gallery.category, tags: gallery.tags, judges: gallery.judges, about: gallery.about };
  return facts;
}

// Checks a description against the vocabulary and the evidence rule (exported for the selftest).
export function checkDescription(desc) {
  const problems = [];
  if (!desc || typeof desc !== 'object') return ['no "description"'];
  for (const [k, v] of Object.entries(desc)) {
    if (FREE.has(k)) continue;
    if (!VOCAB[k]) {
      problems.push(`unknown key "${k}" (library/labels.md lists the keys)`);
      continue;
    }
    const val = v && typeof v === 'object' && !Array.isArray(v) ? v.value : v;
    const ev = v && typeof v === 'object' && !Array.isArray(v) ? v.evidence : null;
    const vals = [].concat(val ?? []);
    if (!vals.length) problems.push(`"${k}" has no value`);
    if (!LISTS.has(k) && vals.length > 1) problems.push(`"${k}" takes one value`);
    for (const x of vals) if (!VOCAB[k].includes(x)) problems.push(`"${k}": "${x}" is not in the vocabulary (${VOCAB[k].join(', ')})`);
    if (!ev || String(ev).trim().length < 8) problems.push(`"${k}" has no evidence (the frame or reading-notes line it was read from)`);
  }
  if (desc.takeaways && !Array.isArray(desc.takeaways)) problems.push('"takeaways" is a list of { pattern, does }');
  return problems;
}

if (cmd === 'measure') {
  const browser = args['no-picture'] ? null : await launch();
  const page = browser ? await browser.newPage() : null;
  for (const id of ids) {
    const d = path.join(captures, id);
    const read = readJson(path.join(d, 'read.json'));
    if (!read) {
      console.log(`${id}: no read.json (run read.mjs first)`);
      continue;
    }
    const old = readJson(path.join(d, 'labels.json'), {});
    const labels = { id, url: read.url, measured: new Date().toISOString(), facts: measureFacts(read, readJson(path.join(d, 'speed.json')), readJson(path.join(d, 'gallery.json'))), description: old.description || null, scores: old.scores || {} };
    const g = labels.facts.gallery;
    if (g && g.judges && g.judges.ui != null) labels.scores.gallery = { ui: g.judges.ui, ux: g.judges.ux, innovation: g.judges.innovation, judges: g.judges.n };
    fs.writeFileSync(path.join(d, 'labels.json'), JSON.stringify(labels, null, 1) + '\n');
    if (page) {
      const rf = path.join(d, 'read-frames');
      const src = ['entered.jpg', 'load-4500.jpg'].map((f) => path.join(rf, f)).find((f) => fs.existsSync(f));
      if (src) {
        const r = await toWebp(page, fs.readFileSync(src), 'image/jpeg', [720], 0.7);
        if (r.res[0].webp) fs.writeFileSync(path.join(d, 'first.webp'), r.res[0].buf);
      }
    }
    const f = labels.facts;
    console.log(`${id}: entrance ${f.entrance}, length ${f.length}, weight ${f.speed ? f.speed.weight : '?'}, webgl ${f.motion.webgl}, pinned ${f.motion.pinned}, sideways ${f.motion.sideways}`);
  }
  if (browser) await browser.close();
} else if (cmd === 'check') {
  let bad = 0;
  for (const id of ids) {
    const l = readJson(path.join(captures, id, 'labels.json'));
    const p = l ? checkDescription(l.description) : ['no labels.json (label.mjs measure first)'];
    if (p.length) {
      bad++;
      console.log(`${id}: ${p.join('; ')}`);
    } else console.log(`${id}: ok`);
  }
  process.exit(bad ? 1 : 0);
} else if (cmd === 'brief') {
  const lines = ['# Labeller input', '', 'Brief: library/labels.md → The labeller\'s brief. Vocabulary (use these values only):', ''];
  for (const [k, v] of Object.entries(VOCAB)) lines.push(`- ${k}${LISTS.has(k) ? ' (list)' : ''}: ${v.join(', ')}`);
  lines.push('- brandDevice: one short phrase · business: { priceVisible, primaryAction, visitorFacts, proof } · takeaways: [{ pattern, does }] · note: free text', '', 'Each key except brandDevice, business, takeaways and note is written { "value": …, "evidence": "<frame or reading-notes line>" }.', '', '## Sites', '');
  for (const id of ids) {
    const d = path.join(captures, id);
    const l = readJson(path.join(d, 'labels.json'), {});
    const rel = (f) => path.relative(repo, path.join(d, f));
    lines.push(`### ${id} ${l.url || ''}`, `sheet: ${rel('read-sheet.png')} · notes: ${rel('read.md')} · labels: ${rel('labels.json')}`, `facts: entrance ${l.facts?.entrance}, length ${l.facts?.length}, weight ${l.facts?.speed?.weight}, libraries ${(l.facts?.motion?.libraries || []).join(' ') || 'none'}${l.facts?.gallery ? `, gallery: ${l.facts.gallery.category || '?'}, "${(l.facts.gallery.about || '').slice(0, 160)}"` : ''}`, '');
  }
  const out = path.resolve(args.out || path.join(repo, 'data/references/labeller-brief.md'));
  fs.writeFileSync(out, lines.join('\n') + '\n');
  console.log(`${path.relative(process.cwd(), out)}: ${ids.length} sites`);
} else if (cmd === 'pick') {
  const src = readJson(path.resolve(ids[0] || ''), null);
  if (!src) {
    console.error('Usage: node label.mjs pick <sources.json> [--n 40] [--from 45]');
    process.exit(2);
  }
  // Small-business sectors first (the skill's clients), then the rest; one site per studio; judges' spread.
  const prefer = /food|drink|restaurant|fashion|beauty|health|wellbeing|hotel|travel|tourism|architecture|interior|real estate|education|retail|e-?commerce|shop|sport|wellness|product|services|furniture|wine|coffee|bakery/i;
  const known = new Set((readJson(path.join(skill, 'library/index.json'), { entries: [] }).entries || []).map((e) => String(e.url || '').replace(/\/+$/, '')));
  const seenStudio = new Set();
  const pool = src.items.filter((x) => x.site && /^https:\/\//.test(x.site) && !known.has(x.site.replace(/\/+$/, '')));
  // By the gallery's category only: a studio's description mentions "services" and "products" too.
  const score = (x) => (prefer.test(String(x.category || '')) ? 0 : 1);
  const ordered = pool.sort((a, b) => score(a) - score(b) || (b.judges?.ui ?? b.public?.ui ?? 0) - (a.judges?.ui ?? a.public?.ui ?? 0));
  const n = Number(args.n || 40);
  const pickedPrefer = [];
  const pickedOther = [];
  for (const x of ordered) {
    const st = (x.studio || x.site).toLowerCase();
    if (seenStudio.has(st)) continue;
    seenStudio.add(st);
    (score(x) === 0 ? pickedPrefer : pickedOther).push(x);
  }
  // About three quarters from the preferred sectors, the rest for range (and nominees for contrast).
  const take = [...pickedPrefer.slice(0, Math.round(n * 0.75)), ...pickedOther.slice(0, n)].slice(0, n);
  let next = Number(args.from || 45);
  const rows = take.map((x) => ({ id: `ref-${String(next++).padStart(4, '0')}`, ...x }));
  const out = path.resolve(args.out || path.join(repo, 'data/references/scan-picked.json'));
  fs.writeFileSync(out, JSON.stringify(rows, null, 1) + '\n');
  console.log(`${rows.length} picked (${rows.filter((r) => score(r) === 0).length} in small-business sectors) → ${path.relative(process.cwd(), out)}`);
} else if (cmd === 'batch') {
  const rows = readJson(path.resolve(ids[0] || ''), null);
  const nb = String(args.batch || '').padStart(3, '0');
  if (!rows || !args.batch) {
    console.error('Usage: node label.mjs batch <scan-picked.json> --batch 017');
    process.exit(2);
  }
  const data = path.join(repo, 'data/references');
  const entries = rows.map((r) => {
    fs.mkdirSync(path.join(captures, r.id), { recursive: true });
    fs.writeFileSync(path.join(captures, r.id, 'gallery.json'), JSON.stringify({ source: 'cssda', ...r }, null, 1) + '\n');
    return {
      id: r.id, url: r.site, site: (r.name || r.site.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]).toLowerCase(), sector: null, read: 'fast + speed + labels',
      business: { what: r.about || '', action_that_pays: null, confidence: 'low' },
      owner: { visual: null, ship: null, note: 'not scored by the owner' },
      jury_scores: null, combined: null, veto: null,
      gallery: { source: 'CSS Design Awards', award: r.award, date: r.date, category: r.category, tags: r.tags, judges: r.judges, page: r.galleryUrl },
      library_candidates: [], avoid: [], motion_notes: [],
    };
  });
  fs.writeFileSync(path.join(data, `batch-${nb}.json`), JSON.stringify({ batch: `batch-${nb}`, received: new Date().toISOString().slice(0, 10), from: 'automated scan: CSS Design Awards winners and nominees (gallery.mjs), picked by label.mjs pick', status: 'read fast + speed; labelled by labeller subagents (library/labels.md); no jury scores, no owner scores', entries }, null, 1) + '\n');
  fs.writeFileSync(path.join(data, `batch-${nb}.txt`), rows.map((r) => `${r.id} ${r.site}`).join('\n') + '\n');
  console.log(`batch-${nb}: ${entries.length} references (${entries[0].id} to ${entries.at(-1).id}) → data/references/batch-${nb}.json and .txt`);
} else if (cmd) {
  console.error('Usage: node label.mjs measure|check|brief <id…> | pick <sources.json> | batch <picked.json> --batch NNN');
  process.exit(2);
}
