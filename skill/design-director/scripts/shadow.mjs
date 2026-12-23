#!/usr/bin/env node
// The shadow juror (rubric/shadow.md): an AI juror calibrated to predict the owner's taste, and
// measured against the owner's own pairwise choices before it may decide anything.
//
//   node shadow.mjs pairs [--n 72] [--repeats 6] [--seed 1] [--dir data/references/shadow]
//        builds the pair set from library/index.json: every reference in 3-4 pairs, half of them
//        within its sector or style group (hard, informative choices), a few repeated with the
//        sides swapped (the owner's own consistency: the ceiling for any juror), and a held-out
//        share the juror never sees as an example
//   node shadow.mjs page [--dir data/references/shadow] [--out <folder>]
//        the voting page: each pair side by side (first screen, two scroll frames, the phone),
//        five choices from "A much better" to "B much better", a reason, and per-site scores;
//        pictures resized to WebP; publish the folder as an artifact that declares db
//   node shadow.mjs history [--min-gap 1] [--n 30] [--dir data/references/shadow/history]
//        a test set from the owner's past scores: pairs of scored references whose scores differ by
//        at least --min-gap, all held out, the owner's side taken from the scores (a gap of 2+ = strong)
//   node shadow.mjs knn [--k 3] [--dir …]
//        a no-token baseline: each side's predicted owner score = the mean of the owner's scores for its
//        k most similar OTHER scored references by label; the higher side wins → verdicts-knn.json
//   node shadow.mjs votes <exported.json> [--dir …]     the owner's votes into owner-votes.json
//   node shadow.mjs brief [--swap] [--all] [--anchors 4] [--sheets] [--no-labels] [--dir …]
//        the juror's input (brief.md / brief-swapped.md): the owner's training votes with their
//        reasons as examples, then the held-out pairs (all pairs with --all) with each side's
//        pictures, reading notes and labels (library/labels.md); --swap shows every pair with its sides
//        exchanged; --anchors n adds, per side, the n most similar sites the owner scored that appear in
//        none of the brief's pairs, with the owner's score (no leak of any answer)
//   node shadow.mjs score <verdicts.json> [--dir …]     a juror's verdicts against the owner:
//        agreement on held-out pairs (and all), by sector, the owner's own consistency, and
//        whether the juror may decide alone (rubric/shadow.md → When it may decide)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parseArgs, launch } from './lib/browser.mjs';
import { toWebp, mimeOf } from './lib/webp.mjs';
import { readLabels, compactLabels, similarity } from './lib/labels.mjs';

const args = parseArgs(process.argv.slice(2));
const [cmd, arg] = args._;
const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(skill, '../..');
const dir = path.resolve(args.dir || path.join(repo, 'data/references/shadow'));
const captures = path.join(repo, 'data/references/captures');
const readJson = (p, d = null) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : d);
const writeJson = (p, v) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(v, null, 1) + '\n');
};

// The thresholds of rubric/shadow.md: held-out agreement the juror needs before it may decide alone.
export const DECIDE_ALONE = 0.75;
export const ADVISE = 0.65;
export const MIN_HELD_OUT = 15;

// A seeded random generator, so a pair set can be rebuilt exactly.
function rng(seed) {
  let s = Number(seed) >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shuffle = (list, r) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
// Held out by a hash of the two ids (order-free), so adding pairs never moves old ones.
export const heldOut = (a, b, share = 0.35) => parseInt(crypto.createHash('sha1').update([a, b].sort().join('|')).digest('hex').slice(0, 8), 16) / 0xffffffff < share;

export function makePairs(items, { n = 72, repeats = 6, seed = 1 } = {}) {
  const r = rng(seed);
  const deg = new Map(items.map((x) => [x.id, 0]));
  const seen = new Set();
  const key = (a, b) => [a, b].sort().join('|');
  const pairs = [];
  const near = (x, y) => (x.sector && x.sector === y.sector) || (x.styleGroup && x.styleGroup === y.styleGroup);
  for (let round = 0; pairs.length < n && round < 50; round++) {
    for (const x of shuffle(items, r)) {
      if (pairs.length >= n) break;
      if (deg.get(x.id) > Math.ceil((2 * n) / items.length)) continue;
      const wantNear = r() < 0.5;
      const cands = items
        .filter((y) => y.id !== x.id && !seen.has(key(x.id, y.id)) && (!wantNear || near(x, y)))
        .sort((p, q) => deg.get(p.id) - deg.get(q.id) || r() - 0.5);
      const y = cands[0];
      if (!y) continue;
      seen.add(key(x.id, y.id));
      deg.set(x.id, deg.get(x.id) + 1);
      deg.set(y.id, deg.get(y.id) + 1);
      const [a, b] = r() < 0.5 ? [x.id, y.id] : [y.id, x.id];
      pairs.push({ a, b, near: near(x, y), heldOut: heldOut(a, b) });
    }
  }
  // Repeats: the same pair later, sides swapped, to measure how consistent the owner is.
  const rep = shuffle(pairs, r).slice(0, repeats).map((p) => ({ a: p.b, b: p.a, near: p.near, heldOut: p.heldOut, repeatOf: `${p.a}|${p.b}` }));
  const firstPart = shuffle(pairs, r);
  const cut = Math.floor(firstPart.length * 0.6);
  // Repeats go in the later part of the list, away from their first showing.
  const ordered = [...firstPart.slice(0, cut), ...shuffle([...firstPart.slice(cut), ...rep], r)];
  return ordered.map((p, i) => ({ id: `p${String(i + 1).padStart(3, '0')}`, ...p }));
}

function libraryItems() {
  const idx = readJson(path.join(skill, 'library/index.json'), { entries: [] });
  return idx.entries.map((e) => ({
    id: e.id, site: e.site, url: e.url, sector: e.sector || 'other', styleGroup: e.styleGroup || null,
    owner: e.scores ? { visual: e.scores.ownerVisual ?? null, ship: e.scores.ownerShip ?? null, overall: e.scores.ownerOverall ?? null } : null,
    ai: e.scores ? e.scores.ai ?? null : null,
  }));
}

// The pictures a pair shows: the first screen after loading (or after an entrance), two scroll
// frames that differ, the phone. Falls back to the inspector's fold screenshots.
function picturesOf(id) {
  const d = path.join(captures, id);
  const rf = path.join(d, 'read-frames');
  const pick = [];
  if (fs.existsSync(rf)) {
    const has = (f) => fs.existsSync(path.join(rf, f));
    pick.push(['first', has('entered.jpg') ? path.join(rf, 'entered.jpg') : has('load-4500.jpg') ? path.join(rf, 'load-4500.jpg') : null]);
    const scrolls = fs.readdirSync(rf).filter((f) => /^scroll-\d+\.jpg$/.test(f)).sort();
    const sizes = new Set();
    const distinct = scrolls.filter((f) => {
      const s = fs.statSync(path.join(rf, f)).size;
      const k = Math.round(s / 2048);
      if (sizes.has(k)) return false;
      sizes.add(k);
      return true;
    });
    const at = (q) => distinct[Math.min(distinct.length - 1, Math.floor(distinct.length * q))];
    if (distinct.length) pick.push(['scroll-a', path.join(rf, at(0.25))]);
    if (distinct.length > 2) pick.push(['scroll-b', path.join(rf, at(0.7))]);
    pick.push(['phone', has('phone.jpg') ? path.join(rf, 'phone.jpg') : null]);
  }
  if (!pick.find(([k, f]) => k === 'first' && f) && fs.existsSync(path.join(d, 'desktop-fold.png'))) pick.unshift(['first', path.join(d, 'desktop-fold.png')]);
  if (!pick.find(([k, f]) => k === 'phone' && f) && fs.existsSync(path.join(d, 'mobile-fold.png'))) pick.push(['phone', path.join(d, 'mobile-fold.png')]);
  const out = [];
  const used = new Set();
  for (const [k, f] of pick) if (f && !used.has(k)) {
    used.add(k);
    out.push({ kind: k, file: f });
  }
  return out;
}

if (cmd === 'pairs') {
  const items = libraryItems().filter((x) => picturesOf(x.id).length);
  const pairs = makePairs(items, { n: Number(args.n || 72), repeats: Number(args.repeats || 6), seed: Number(args.seed || 1) });
  writeJson(path.join(dir, 'pairs.json'), { made: new Date().toISOString(), seed: Number(args.seed || 1), items: items.length, heldOutShare: 0.35, pairs });
  const counts = {};
  for (const p of pairs) for (const x of [p.a, p.b]) counts[x] = (counts[x] || 0) + 1;
  const vals = Object.values(counts);
  console.log(`${pairs.length} pairs over ${Object.keys(counts).length} references (each in ${Math.min(...vals)}-${Math.max(...vals)}), ${pairs.filter((p) => p.near).length} within a sector or style, ${pairs.filter((p) => p.repeatOf).length} repeats, ${pairs.filter((p) => p.heldOut).length} held out → ${path.relative(process.cwd(), path.join(dir, 'pairs.json'))}`);
} else if (cmd === 'history') {
  // The owner's earlier scores as ground truth (visual where given, else the one overall score).
  const scored = libraryItems()
    .map((x) => ({ ...x, o: x.owner ? x.owner.visual ?? x.owner.overall : null }))
    .filter((x) => x.o != null && picturesOf(x.id).length && x.id !== 'ref-0005'); // ref-0005 is a second page of ref-0004
  const gap = Number(args['min-gap'] || 1);
  const r = rng(Number(args.seed || 3));
  const all = [];
  for (let i = 0; i < scored.length; i++) for (let j = i + 1; j < scored.length; j++) if (Math.abs(scored[i].o - scored[j].o) >= gap) all.push([scored[i], scored[j]]);
  const chosen = shuffle(all, r).slice(0, Number(args.n || 30));
  const pairs = chosen.map(([x, y], i) => {
    const [a, b] = r() < 0.5 ? [x, y] : [y, x];
    return { id: `h${String(i + 1).padStart(3, '0')}`, a: a.id, b: b.id, near: a.sector === b.sector, heldOut: true };
  });
  const votes = pairs.map((p) => {
    const oa = scored.find((x) => x.id === p.a).o;
    const ob = scored.find((x) => x.id === p.b).o;
    return { pair: p.id, a: p.a, b: p.b, choice: Math.sign(oa - ob) * (Math.abs(oa - ob) >= 2 ? 2 : 1), reason: `owner scores ${oa} vs ${ob}`, from: 'scores' };
  });
  const hdir = path.resolve(args.dir || path.join(repo, 'data/references/shadow/history'));
  writeJson(path.join(hdir, 'pairs.json'), { made: new Date().toISOString(), from: "the owner's earlier scores", minGap: gap, items: scored.length, pairs });
  writeJson(path.join(hdir, 'owner-votes.json'), { imported: new Date().toISOString(), count: votes.length, votes });
  // The old jurors on the same pairs: the library's AI score, for comparison.
  const ai = new Map(scored.map((x) => [x.id, x.ai]));
  writeJson(path.join(hdir, 'verdicts-old-jurors.json'), pairs.map((p) => ({ pair: p.id, choice: ai.get(p.a) == null || ai.get(p.b) == null || ai.get(p.a) === ai.get(p.b) ? 0 : Math.sign(ai.get(p.a) - ai.get(p.b)), confidence: 0.5 })));
  console.log(`${pairs.length} pairs from ${scored.length} scored references (${all.length} possible with a gap of ${gap}+) → ${path.relative(process.cwd(), hdir)}/ (pairs, owner-votes, verdicts-old-jurors)`);
} else if (cmd === 'page') {
  const set = readJson(path.join(dir, 'pairs.json'));
  if (!set) {
    console.error('Run shadow.mjs pairs first.');
    process.exit(2);
  }
  const out = path.resolve(args.out || path.join(dir, 'page'));
  fs.mkdirSync(path.join(out, 'img'), { recursive: true });
  const used = new Set(set.pairs.flatMap((p) => [p.a, p.b]));
  const items = libraryItems().filter((x) => used.has(x.id));
  const browser = await launch();
  const page = await browser.newPage();
  for (const it of items) {
    it.pictures = [];
    for (const pic of picturesOf(it.id)) {
      const w = pic.kind === 'phone' ? 360 : 960;
      const name = `${it.id}-${pic.kind}.webp`;
      const dest = path.join(out, 'img', name);
      if (!fs.existsSync(dest)) {
        const r = await toWebp(page, fs.readFileSync(pic.file), mimeOf(pic.file), [w], 0.72);
        if (!r.res[0].webp) throw new Error('This browser cannot write WebP');
        fs.writeFileSync(dest, r.res[0].buf);
      }
      it.pictures.push({ kind: pic.kind, src: `img/${name}` });
    }
  }
  await browser.close();
  writeJson(path.join(out, 'data.json'), { pairs: set.pairs.map(({ id, a, b }) => ({ id, a, b })), items: items.map(({ id, site, url, sector, pictures, owner }) => ({ id, site, url, sector, pictures, earlier: owner })) });
  fs.copyFileSync(path.join(skill, 'rubric/shadow-page.html'), path.join(out, 'index.html'));
  const kb = Math.round(fs.readdirSync(path.join(out, 'img')).reduce((a, f) => a + fs.statSync(path.join(out, 'img', f)).size, 0) / 1024);
  console.log(`voting page: ${path.relative(process.cwd(), out)}/ (index.html, data.json, ${fs.readdirSync(path.join(out, 'img')).length} pictures, ${kb} KB). Publish the folder as an artifact, then declare capabilities {db:{}}; the votes land in the "votes" and "scores" collections.`);
} else if (cmd === 'votes') {
  // The artifact's db rows, exported as a JSON list of { id, data } or of plain vote objects.
  if (!arg || !fs.existsSync(arg)) {
    console.error('Usage: node shadow.mjs votes <exported.json>');
    process.exit(2);
  }
  const raw = JSON.parse(fs.readFileSync(arg, 'utf8'));
  const rows = (Array.isArray(raw) ? raw : raw.votes || []).map((r) => r.data || r).filter((v) => v && v.pair && Number.isFinite(v.choice));
  const set = readJson(path.join(dir, 'pairs.json'), { pairs: [] });
  const byId = new Map(set.pairs.map((p) => [p.id, p]));
  const votes = rows.filter((v) => byId.has(v.pair)).map((v) => ({ pair: v.pair, a: byId.get(v.pair).a, b: byId.get(v.pair).b, choice: Math.max(-2, Math.min(2, Math.round(v.choice))), reason: String(v.reason || '').slice(0, 500), at: v.at || null }));
  writeJson(path.join(dir, 'owner-votes.json'), { imported: new Date().toISOString(), count: votes.length, votes });
  console.log(`${votes.length} owner votes → ${path.relative(process.cwd(), path.join(dir, 'owner-votes.json'))} (${rows.length - votes.length} rows ignored: unknown pair or no choice)`);
} else if (cmd === 'brief') {
  const set = readJson(path.join(dir, 'pairs.json'), { pairs: [] });
  const votes = readJson(path.join(dir, 'owner-votes.json'), { votes: [] }).votes;
  const items = new Map(libraryItems().map((x) => [x.id, x]));
  const name = (id) => `${items.get(id)?.site || id} (${id}, ${items.get(id)?.sector || '?'})`;
  const word = { 2: 'A much better', 1: 'A better', 0: "can't choose", '-1': 'B better', '-2': 'B much better' };
  const meta = new Map(set.pairs.map((p) => [p.id, p]));
  const train = votes.filter((v) => !meta.get(v.pair)?.heldOut && !meta.get(v.pair)?.repeatOf);
  const test = set.pairs.filter((p) => !p.repeatOf && (args.all || p.heldOut));
  // Anchors come only from sites judged in NONE of this brief's pairs: one brief shows every pair,
  // so a site's score shown as an anchor in one pair would give away another pair's answer
  // (found by the jurors themselves on 2026-12-23).
  const inBrief = [...new Set(test.flatMap((p) => [p.a, p.b]))];
  const swap = !!args.swap;
  const labelsOf = (id) => compactLabels(readLabels(path.join(captures, id, 'labels.json')));
  const scoredRefs = libraryItems().map((x) => ({ ...x, o: x.owner ? x.owner.visual ?? x.owner.overall : null, L: labelsOf(x.id) })).filter((x) => x.o != null && x.L);
  const labelLine = (L) => (L ? [L.sector, L.pageType, L.layout && `layout ${L.layout}`, L.typeExpression && `type ${L.typeExpression}/${L.typeStyle || '?'}`, L.colour && `colour ${L.colour} ${L.colourEnergy || ''}`.trim(), L.imagery && `imagery ${[].concat(L.imagery).join('+')}`, L.compositions && L.compositions.length && `compositions ${L.compositions.join(', ')}`, L.motionRecipes && L.motionRecipes.length && `motion ${L.motionRecipes.join(', ')}`, L.weight && `weight ${L.weight}`, L.entrance && L.entrance !== 'none' && `entrance ${L.entrance}`, L.brandDevice && `brand device: ${L.brandDevice}`, L.avoid && L.avoid.length && `avoid: ${L.avoid.join(', ')}`].filter(Boolean).join(' · ') : 'no labels');
  const anchorsFor = (id, exclude) => {
    const L = labelsOf(id);
    const n = Number(args.anchors || 0);
    if (!n || !L) return '';
    // By id and by site name: two pages of one site (ref-0004, ref-0005) are one answer.
    const names = new Set(exclude.map((e) => (items.get(e) || {}).site).filter(Boolean));
    const near = scoredRefs.filter((x) => !exclude.includes(x.id) && !names.has(x.site)).map((x) => ({ x, sim: similarity(L, x.L) })).sort((a, b) => b.sim - a.sim).slice(0, n);
    return `\n    the owner's scores for the most similar other sites: ${near.map(({ x, sim }) => `${x.site} ${x.o}/10 (similarity ${sim.toFixed(2)}${x.L.brandDevice ? `; ${x.L.brandDevice}` : ''})`).join(' · ')}`;
  };
  const side = (id, exclude = []) => {
    // --sheets: one image per site (read-sheet.png: load, scroll and phone frames) instead of four.
    const sheet = path.join(captures, id, 'read-sheet.png');
    const pics = args.sheets && fs.existsSync(sheet) ? `sheet: ${path.relative(repo, sheet)}` : picturesOf(id).map((p) => `${p.kind}: ${path.relative(repo, p.file)}`).join(' · ');
    const read = fs.existsSync(path.join(captures, id, 'read.md')) ? path.relative(repo, path.join(captures, id, 'read.md')) : 'none';
    const sp = readJson(path.join(captures, id, 'speed.json'));
    return `${name(id)}\n    pictures: ${pics}\n    reading notes: ${read}${sp ? `\n    lab speed: LCP ${sp.lcpMs != null ? (sp.lcpMs / 1000).toFixed(1) + ' s' : '?'}, first load ${sp.firstLoad.kb} KB` : ''}${args['no-labels'] ? '' : `\n    labels: ${labelLine(labelsOf(id))}`}${anchorsFor(id, exclude)}`;
  };
  const lines = [
    `# Shadow juror input${swap ? ' (sides swapped)' : ''}`,
    '',
    `Brief: rubric/shadow.md → The juror's brief. ${train.length} training votes, ${test.length} pairs to judge.`,
    '',
    '## How the owner chose (training pairs; their words where they gave a reason)',
    '',
    ...train.map((v) => `- ${name(v.a)} vs ${name(v.b)}: **${word[v.choice]}**${v.reason ? `: "${v.reason}"` : ''}`),
    '',
    '## Pairs to judge',
    '',
    ...test.map((p) => {
      const [a, b] = swap ? [p.b, p.a] : [p.a, p.b];
      return `### ${p.id}${swap ? ' (swapped)' : ''}\nA: ${side(a, inBrief)}\nB: ${side(b, inBrief)}\n`;
    }),
    '## Answer',
    '',
    `Write JSON to data/references/shadow/verdicts${swap ? '-swapped' : ''}.json: [{ "pair": "p001", "choice": -2..2 (positive = A as shown here), "confidence": 0..1, "reason": "one line in the owner's terms" }]. Choose 0 only when you would genuinely not know which the owner prefers.`,
  ];
  const out = path.join(dir, swap ? 'brief-swapped.md' : 'brief.md');
  fs.writeFileSync(out, lines.join('\n') + '\n');
  console.log(`${path.relative(process.cwd(), out)}: ${train.length} training votes, ${test.length} pairs${swap ? ', sides swapped' : ''}`);
} else if (cmd === 'knn') {
  const set = readJson(path.join(dir, 'pairs.json'), { pairs: [] });
  const k = Number(args.k || 3);
  const L = (id) => compactLabels(readLabels(path.join(captures, id, 'labels.json')));
  const scored = libraryItems().map((x) => ({ id: x.id, o: x.owner ? x.owner.visual ?? x.owner.overall : null, L: L(x.id) })).filter((x) => x.o != null && x.L && x.id !== 'ref-0005');
  const predict = (id, exclude) => {
    const me = L(id);
    if (!me) return null;
    const near = scored.filter((x) => !exclude.includes(x.id)).map((x) => ({ o: x.o, sim: similarity(me, x.L) })).sort((a, b) => b.sim - a.sim).slice(0, k);
    const w = near.reduce((a, n) => a + n.sim, 0);
    return w ? near.reduce((a, n) => a + n.o * n.sim, 0) / w : null;
  };
  const verdicts = set.pairs.filter((p) => !p.repeatOf).map((p) => {
    const ex = [p.a, p.b, 'ref-0004', 'ref-0005'].filter((x) => x === p.a || x === p.b || ([p.a, p.b].some((y) => ['ref-0004', 'ref-0005'].includes(y)) && ['ref-0004', 'ref-0005'].includes(x)));
    const pa = predict(p.a, ex);
    const pb = predict(p.b, ex);
    const d = pa == null || pb == null ? 0 : pa - pb;
    return { pair: p.id, choice: Math.abs(d) < 0.15 ? 0 : Math.sign(d) * (Math.abs(d) >= 1 ? 2 : 1), confidence: Math.min(1, Math.abs(d)), reason: `predicted ${pa?.toFixed(2)} vs ${pb?.toFixed(2)}` };
  });
  writeJson(path.join(dir, 'verdicts-knn.json'), verdicts);
  console.log(`${verdicts.length} kNN verdicts (k=${k}), ${verdicts.filter((v) => v.choice === 0).length} too close to call → verdicts-knn.json`);
} else if (cmd === 'merge') {
  // Two runs, the second with sides swapped: a verdict stands only when both agree on the same site.
  const a = readJson(path.resolve(arg || path.join(dir, 'verdicts.json')), []);
  const b = readJson(path.resolve(args.swapped || path.join(dir, 'verdicts-swapped.json')), []);
  const bm = new Map(b.map((x) => [x.pair, x]));
  const merged = a.map((x) => {
    const y = bm.get(x.pair);
    if (!y) return { ...x, abstain: true, why: 'no swapped run' };
    const yChoice = -y.choice; // back to the original orientation
    if (Math.sign(x.choice) !== Math.sign(yChoice) || x.choice === 0) return { pair: x.pair, choice: 0, abstain: true, why: 'the two orders disagree (position bias or a close call)' };
    return { pair: x.pair, choice: Math.sign(x.choice) * Math.min(Math.abs(x.choice), Math.abs(yChoice)), confidence: Math.min(x.confidence ?? 0.5, y.confidence ?? 0.5), reason: x.reason };
  });
  writeJson(path.join(dir, 'verdicts-merged.json'), merged);
  console.log(`${merged.length} verdicts merged, ${merged.filter((m) => m.abstain).length} abstained (the two orders disagreed) → verdicts-merged.json`);
} else if (cmd === 'score') {
  if (!arg || !fs.existsSync(arg)) {
    console.error('Usage: node shadow.mjs score <verdicts.json>   (verdicts: [{ pair, choice -2..2, confidence 0..1 }])');
    process.exit(2);
  }
  const report = scoreJuror(readJson(path.join(dir, 'owner-votes.json'), { votes: [] }).votes, readJson(path.resolve(arg)), readJson(path.join(dir, 'pairs.json'), { pairs: [] }).pairs, libraryItems());
  writeJson(path.join(dir, 'report.json'), { time: new Date().toISOString(), verdicts: path.relative(repo, path.resolve(arg)), ...report });
  const pct = (x) => (x == null ? 'n/a' : `${Math.round(x * 100)}%`);
  const iv = report.heldOut.interval90 ? ` (90% range ${pct(report.heldOut.interval90[0])}-${pct(report.heldOut.interval90[1])})` : '';
  console.log(`held-out agreement ${pct(report.heldOut.agreement)}${iv} on ${report.heldOut.n} pairs (all pairs ${pct(report.all.agreement)} on ${report.all.n}); the owner's own consistency ${pct(report.ownerConsistency.agreement)} on ${report.ownerConsistency.n} repeats; the juror abstained on ${report.abstained}`);
  for (const [s, v] of Object.entries(report.bySector)) console.log(`  ${s}: ${pct(v.agreement)} on ${v.n}`);
  console.log(`status: ${report.status} (${report.why})`);
  process.exit(0);
} else if (cmd) {
  console.error('Usage: node shadow.mjs pairs | page | votes <exported.json> | brief [--swap] [--all] | merge [verdicts.json --swapped f] | score <verdicts.json>');
  process.exit(2);
}

// Agreement = the juror picks the same side the owner did, on pairs where the owner chose a side
// (choice ≠ 0) and the juror did not abstain. Strong owner choices (±2) are reported apart: a
// juror that misses those is worse than one that misses close calls.
export function scoreJuror(ownerVotes, verdicts, pairs = [], items = []) {
  const sideOf = (c) => Math.sign(c);
  const sector = new Map(items.map((x) => [x.id, x.sector]));
  const meta = new Map(pairs.map((p) => [p.id, p]));
  const v = new Map((verdicts || []).map((x) => [x.pair, x]));
  const rows = [];
  let abstained = 0;
  for (const o of ownerVotes.filter((x) => x.choice !== 0 && !meta.get(x.pair)?.repeatOf)) {
    const j = v.get(o.pair);
    if (!j) continue;
    if (j.choice === 0 || j.abstain) {
      abstained++;
      continue;
    }
    const p = meta.get(o.pair) || {};
    rows.push({ pair: o.pair, held: !!p.heldOut, strong: Math.abs(o.choice) === 2, ok: sideOf(j.choice) === sideOf(o.choice), sectors: [sector.get(o.a), sector.get(o.b)] });
  }
  // The Wilson 90% interval: with 15-25 pairs the uncertainty is wide, and the report says so.
  const wilson = (k, n, z = 1.645) => {
    if (!n) return null;
    const p = k / n, d = 1 + (z * z) / n, c = p + (z * z) / (2 * n), m = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
    return [Math.round(((c - m) / d) * 100) / 100, Math.round(((c + m) / d) * 100) / 100];
  };
  const agg = (list) => {
    const k = list.filter((r) => r.ok).length;
    return { n: list.length, agreement: list.length ? k / list.length : null, interval90: wilson(k, list.length) };
  };
  const bySector = {};
  for (const r of rows) for (const s of new Set(r.sectors.filter(Boolean))) (bySector[s] ||= []).push(r);
  // The owner's consistency: a repeated pair (sides swapped) should get the opposite sign.
  const firstOf = new Map(ownerVotes.map((x) => [`${x.a}|${x.b}`, x]));
  const reps = [];
  for (const o of ownerVotes) {
    const p = meta.get(o.pair);
    if (!p || !p.repeatOf) continue;
    const first = firstOf.get(p.repeatOf);
    if (!first || first.choice === 0 || o.choice === 0) continue;
    reps.push({ ok: sideOf(first.choice) === -sideOf(o.choice) });
  }
  const held = agg(rows.filter((r) => r.held));
  const status = held.n < MIN_HELD_OUT ? 'not-calibrated' : held.agreement >= DECIDE_ALONE ? 'may-decide' : held.agreement >= ADVISE ? 'advise-only' : 'not-trusted';
  const why = held.n < MIN_HELD_OUT ? `${held.n} held-out pairs with an owner choice; at least ${MIN_HELD_OUT} are needed` : `held-out agreement ${Math.round(held.agreement * 100)}% (decide alone from ${DECIDE_ALONE * 100}%, advise from ${ADVISE * 100}%)`;
  return {
    all: agg(rows), heldOut: held, strong: agg(rows.filter((r) => r.strong)),
    bySector: Object.fromEntries(Object.entries(bySector).map(([s, l]) => [s, agg(l)])),
    ownerConsistency: agg(reps), abstained, status, why,
  };
}
