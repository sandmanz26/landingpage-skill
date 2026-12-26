#!/usr/bin/env node
// Checks that the scripts work on this machine: run `npm test` in the skill folder.
// Uses the fixtures in evals/fixtures and a temporary folder; changes nothing else.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.resolve(here, '..');
const fixtures = path.join(skill, 'evals/fixtures');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'design-director-'));
let failed = 0;

const run = (script, args, cwd = tmp) => spawnSync(process.execPath, [path.join(here, script), ...args], { cwd, encoding: 'utf8' });
// A research report and a roast that pass the substantive checks (three sources; every point answered).
const RESEARCH = '# Research\nSources read: 5 · Competitors: 3 · Customer-voice sources: 1 · Web access: yes\n## What changes the design\n| # | Finding | Type | Evidence | What it changes |\n| --- | --- | --- | --- | --- |\n| 1 | Buyers ask the price first | Fact | 14 of 40 reviews | Price in the first screen |\n| 2 | Competitors hide the price | Fact | 3 of 3 sites | Show it: a difference |\n| 3 | Office buyers order for a team | Inference | reviews 4, 9; competitor B | A team order path |\n## Competitors\n| Competitor | Promise | Offer / price | Page structure | Proof used | Visual conventions |\n| --- | --- | --- | --- | --- | --- |\n| A | Healthy lunch | Rp 50.000 | hero, menu | logos | green |\n| B | Diet catering | on request | menu first | photos | white |\n| C | Office lunch | Rp 40.000 | price grid | reviews | orange |\n## Customers\n| # | Question or fear | How often | Typical wording (verbatim) |\n| --- | --- | --- | --- |\n| 1 | Price | 14 | "berapa sebulan?" |\n| 2 | Portion size | 9 | "kenyang nggak?" |\n| 3 | Delivery time | 7 | "jam berapa sampai?" |\n## Sources\n| # | Source | What it gave | Date read |\n| --- | --- | --- | --- |\n| 1 | Brief from the owner | offer and price | 2026-11-04 |\n| 2 | Competitor site A | their pricing page | 2026-11-04 |\n| 3 | 40 Google reviews | the fear of pain | 2026-11-04 |\n| 4 | Competitor site B | menu first | 2026-11-04 |\n| 5 | Competitor site C | price grid | 2026-11-04 |\n';
const ROAST = '# Roast\n## Points\n| # | Voice | Point | Evidence | Severity |\n| 1 | Customer | Price too late | R1 | high |\n| 2 | Competitor | Same hero as A | R2 | medium |\n| 3 | Owner | No proof | R3 | low |\n## Response\n| # | Decision | What changed |\n| 1 | Accepted | Price moved to the first screen |\n| 2 | Accepted | Hero built from the clinic photo |\n| 3 | Rejected | Proof waits for real reviews; marked as a gap |\n';
// A brand kit with the five headings of brand/method.md §8 and the five tests recorded.
const BRANDKIT = '# Brand kit: Test\n## Sources\n| Source | Ask | Answer |\n| The product | form | bento box |\n## Elements\n| Family | Decision | Source |\n| Shape | radius 28 | box |\n## Hero element\nThe box that fills by day.\n## Rules of use\n| Element | Where | How often | Never | Effect |\n| Box | hero, price | 3 | decoration | shows progress |\n## Tests\n- Cover-the-logo: pass\n- Blur: pass\n- Swap: pass\n- Down-the-page: every section has two\n- Source: all traced\n';
// A brief with the materials asked for (rules/brief-interview.md → Materials).
const BRIEF = '# Brief\n- What: test\n## Visitor facts\n| Fact | Value | On the page |\n| --- | --- | --- |\n| Hours | Mon-Fri 11.00-14.00 | hero, footer |\n| Delivery area | Jakarta Selatan offices | area section |\n| Price | Rp 45.000 a box | price |\n| Menu | five boxes a week | menu |\n| Contact | WhatsApp [SAMPLE] | action, footer |\n| Payment | transfer, weekly | steps |\n## Materials\n| Material | What exists | Plan |\n| --- | --- | --- |\n| Photos | none | photos.mjs: 0 usable; no image tool → drawn and dummy pictures, user told |\n| Product UI | n/a | - |\n| Brand assets | logo.svg | use it |\n## Product\n- Vision: office lunch that arrives ready, every weekday\n- User and outcome: office workers stop queueing at lunch\n- Metric: weekly subscriptions\n- Scope: in the landing page · out the ordering app (next quarter)\n- Patterns: n/a: new product\n';
// The council's sign-off in the spec (rubric/council.md): a line per head, a metric, a budget.
const COUNCIL = '## Council\n- Product: vision office lunch ready; outcome no queue; metric weekly subscriptions; scope in landing / out app\n- Business: competitors hide the price (research #2); action that pays is the WhatsApp order\n- Design: one 12-column grid, type ratio 1.333, the lunch box leads every screen\n- Creative: the lunch box becomes the page grid; signature box filling on scroll\n- Engineering: static HTML + CSS; no component library; budget ≤ 900 KB first load, images ≤ 200 KB, JS ≤ 30 KB; tokens only\n';
// A motion spec with the message, its signature motion, the entrance and the state transitions (motion/functions.md).
const MOTION = '## Motion spec\nMessage: lunch arrives ready, every weekday\nSignature motion: the lunch box fills compartment by compartment on scroll, once\nRecipes: staged-entrance, build-on-scroll, state-change\nEntrance: headline, sub, action, photo rise in 700ms · reduced: cross-fade 150ms\nState transitions: FAQ rows open with height-free reveal · reduced: instant\nLoops: none\n';
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'pass' : 'FAIL'}  ${name}${ok ? '' : `\n      ${detail}`}`);
  if (!ok) failed++;
};

// lint
{
  const r = run('lint.mjs', [path.join(fixtures, 'slop.html')]);
  check('lint fails on placeholder text', r.status === 1 && /Lorem ipsum/i.test(r.stdout), r.stdout + r.stderr);
  check('lint flags stock copy', /supercharge/i.test(r.stdout) && /seamless/i.test(r.stdout), r.stdout);
  const c = run('lint.mjs', [path.join(fixtures, 'clean.html')]);
  check('lint passes the clean page', c.status === 0, c.stdout + c.stderr);
}

// inspect
{
  const out = path.join(tmp, 'slop');
  const r = run('inspect.mjs', [path.join(fixtures, 'slop.html'), '--out', out, '--quiet']);
  const report = fs.existsSync(path.join(out, 'report.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8')) : null;
  check('inspect runs and writes a report', !!report, r.stderr);
  if (report) {
    const rules = new Set(report.findings.map((f) => f.rule));
    for (const rule of ['overflow', 'font-not-loaded', 'contrast', 'hidden-content', 'reduced-motion', 'img-alt', 'purple-gradient', 'icon-card-row', 'centred-hero-two-ctas', 'display-sizes', 'fixed-cover'])
      check(`inspect detects ${rule}`, rules.has(rule), [...rules].join(', '));
    check('inspect exits 1 when something fails', r.status === 1);
    check('inspect saves screenshots', fs.readdirSync(out).some((f) => f.endsWith('.png')));
  }
  const c = run('inspect.mjs', [path.join(fixtures, 'clean.html'), '--out', path.join(tmp, 'clean'), '--quiet']);
  check('inspect passes the clean page', c.status === 0, c.stdout + c.stderr);
  const cr = path.join(tmp, 'clean', 'report.json');
  if (fs.existsSync(cr)) check('a closed drawer is not a fixed cover', !JSON.parse(fs.readFileSync(cr, 'utf8')).findings.some((f) => f.rule === 'fixed-cover'));
}

// speed (rules/objective.md → Speed): bytes, LCP on an emulated phone, pictures, blocking scripts; budget from the spec
{
  const cr = path.join(tmp, 'clean', 'report.json');
  const clean = fs.existsSync(cr) ? JSON.parse(fs.readFileSync(cr, 'utf8')) : null;
  check('inspect measures speed (LCP and first-load bytes)', !!(clean && clean.checks.speed && clean.checks.speed.firstLoad && clean.checks.speed.lcpMs != null), clean ? JSON.stringify(clean.checks.speed || {}).slice(0, 300) : 'no report');
  const spec = path.join(tmp, 'speed-spec.md');
  fs.writeFileSync(spec, '## Council\n- Engineering: static HTML; budget ≤ 20 KB first load, images ≤ 10 KB, JS ≤ 1 KB; tokens only\n');
  const out = path.join(tmp, 'speed.json');
  const r = run('speed.mjs', [path.join(fixtures, 'slow.html'), '--spec', spec, '--out', out, '--quiet']);
  const rep = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : null;
  const rules = new Set(rep ? rep.findings.map((f) => f.rule) : []);
  check('speed reads the budget from the spec', rep && rep.budget.page === 20 && rep.budget.image === 10, rep ? JSON.stringify(rep.budget) : r.stderr);
  for (const rule of ['speed-lcp-lazy', 'speed-weight', 'speed-image-oversize', 'speed-image-unsized', 'speed-blocking-script'])
    check(`speed detects ${rule}`, rules.has(rule), [...rules].join(', ') + r.stderr);
  check('speed exits 1 on a FAIL', r.status === 1);
  const lo = path.join(tmp, 'loader-speed.json');
  run('speed.mjs', [path.join(fixtures, 'loader.html'), '--out', lo, '--quiet']);
  const lr = fs.existsSync(lo) ? JSON.parse(fs.readFileSync(lo, 'utf8')) : null;
  check('speed sees a loader that covers the title (speed-title-late)', !!lr && lr.findings.some((f) => f.rule === 'speed-title-late') && lr.titleMs > 3500, lr ? `title ${lr.titleMs} lcp ${lr.lcpMs}` : 'no report');
}

// accessibility (rules/objective.md → Accessibility, WCAG 2.2 AA) and the share preview: each broken once in the fixture, no FAIL on the clean page
{
  const out = path.join(tmp, 'a11y');
  const r = run('inspect.mjs', [path.join(fixtures, 'a11y.html'), '--out', out, '--quiet', '--allow', 'speed']);
  const rep = fs.existsSync(path.join(out, 'report.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8')) : null;
  const got = new Map(rep ? rep.findings.map((f) => [f.rule, f.severity]) : []);
  const A = { 'page-lang': 'FAIL', 'page-title': 'FAIL', 'control-name': 'FAIL', 'field-label': 'FAIL', 'focus-obscured': 'FAIL', 'reflow-320': 'FAIL', 'heading-order': 'WARN', 'moving-content': 'WARN', 'share-preview': 'WARN' };
  for (const [rule, sev] of Object.entries(A)) check(`inspect detects ${rule} (${sev}, accessibility)`, got.get(rule) === sev, [...got].join(', ') + r.stderr);
  const cr = path.join(tmp, 'clean', 'report.json');
  const clean = fs.existsSync(cr) ? JSON.parse(fs.readFileSync(cr, 'utf8')).findings : [{ rule: 'no report', severity: 'FAIL' }];
  check('the clean page passes the accessibility checks', !clean.some((f) => A[f.rule] === 'FAIL' && f.severity === 'FAIL'), clean.map((f) => f.rule).join(', '));
}

// layout shift: measured, and the finding names the element that moved
{
  const page = path.join(tmp, 'shift.html');
  fs.writeFileSync(page, '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Shift</title><style>body{margin:0;font:18px/1.5 Georgia,serif}main{padding:24px}.late{height:600px;background:#ddd}</style></head><body><main><h1>Late banner</h1><p class="lead">This paragraph is pushed down when the banner arrives without a reserved size.</p><p>More text below it.</p></main><script>setTimeout(()=>{const d=document.createElement("div");d.className="late";document.querySelector("main").prepend(d)},600)</script></body></html>');
  const out = path.join(tmp, 'shift');
  run('inspect.mjs', [page, '--out', out, '--quiet', '--allow', 'speed']);
  const rep = fs.existsSync(path.join(out, 'report.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8')) : null;
  const f = rep ? rep.findings.find((x) => x.rule === 'layout-shift') : null;
  check('inspect measures a layout shift and names the element that moved', !!f && Array.isArray(f.sample) && f.sample.some((x) => /<(p|h1|main)/.test(x)), JSON.stringify(f || (rep ? rep.findings.map((x) => x.rule) : 'no report')));
}

// design fundamentals (rules/fundamentals.md F1-F9): each broken once in the fixture, none on the clean page
{
  const out = path.join(tmp, 'fundamentals');
  const r = run('inspect.mjs', [path.join(fixtures, 'fundamentals.html'), '--out', out, '--quiet', '--allow', 'speed']);
  const rep = fs.existsSync(path.join(out, 'report.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8')) : null;
  const rules = new Set(rep ? rep.findings.map((f) => f.rule) : []);
  const F = ['leading-body', 'leading-display', 'caps-tracking', 'centred-text', 'heading-proximity', 'focal-point', 'button-styles', 'heading-widow', 'focus-visible'];
  for (const rule of F) check(`inspect detects ${rule} (fundamentals)`, rules.has(rule), [...rules].join(', ') + r.stderr);
  check('a control with no visible focus is a FAIL (WCAG 2.4.7)', r.status === 1 && rep && rep.findings.some((f) => f.rule === 'focus-visible' && f.severity === 'FAIL'));
  const cr = path.join(tmp, 'clean', 'report.json');
  const clean = fs.existsSync(cr) ? new Set(JSON.parse(fs.readFileSync(cr, 'utf8')).findings.map((f) => f.rule)) : new Set(['no report']);
  check('the clean page breaks none of the fundamentals', F.every((x) => !clean.has(x)), [...clean].join(', '));
}

// shadow juror (rubric/shadow.md): pairs, scoring against the owner, merged orders, and jury.mjs counting it only when calibrated
{
  const { makePairs, scoreJuror, heldOut } = await import(path.join(here, 'shadow.mjs'));
  const items = Array.from({ length: 12 }, (_, i) => ({ id: `ref-${String(i + 1).padStart(4, '0')}`, sector: i % 3 ? 'food' : 'health', styleGroup: null }));
  const ps = makePairs(items, { n: 20, repeats: 3, seed: 7 });
  const base = ps.filter((p) => !p.repeatOf);
  const keys = new Set(base.map((p) => [p.a, p.b].sort().join('|')));
  check('shadow pairs: 20 distinct pairs + 3 swapped repeats, nothing paired with itself, rebuilt the same from its seed',
    base.length === 20 && keys.size === 20 && ps.length === 23 && ps.every((p) => p.a !== p.b) && ps.filter((p) => p.repeatOf).every((r) => r.repeatOf === `${r.b}|${r.a}`) && JSON.stringify(makePairs(items, { n: 20, repeats: 3, seed: 7 })) === JSON.stringify(ps),
    JSON.stringify(ps.slice(0, 3)));
  check('shadow held-out split does not depend on the order of the two sites', heldOut('ref-0001', 'ref-0002') === heldOut('ref-0002', 'ref-0001'));
  // 20 held-out owner choices; the juror gets 16 right → 80% → may decide. Then 13 of 20 → advise only.
  const pairs = Array.from({ length: 20 }, (_, i) => ({ id: `p${i}`, a: 'ref-0001', b: 'ref-0002', heldOut: true }));
  const owner = pairs.map((p, i) => ({ pair: p.id, a: p.a, b: p.b, choice: i % 2 ? 1 : -2 }));
  const juror = (right) => owner.map((o, i) => ({ pair: o.pair, choice: i < right ? Math.sign(o.choice) : -Math.sign(o.choice) }));
  const good = scoreJuror(owner, juror(16), pairs, items);
  const mid = scoreJuror(owner, juror(13), pairs, items);
  const few = scoreJuror(owner.slice(0, 5), juror(5), pairs, items);
  check('shadow score: 80% held-out agreement may decide, 65% advises only, 5 pairs is not calibrated, with a 90% range',
    good.status === 'may-decide' && Math.abs(good.heldOut.agreement - 0.8) < 1e-9 && good.heldOut.interval90[0] < 0.8 && mid.status === 'advise-only' && few.status === 'not-calibrated',
    JSON.stringify([good.status, mid.status, few.status, good.heldOut]));
  const reps = [{ id: 'q1', a: 'x', b: 'y', heldOut: false }, { id: 'q2', a: 'y', b: 'x', heldOut: false, repeatOf: 'x|y' }];
  const cons = scoreJuror([{ pair: 'q1', a: 'x', b: 'y', choice: 2 }, { pair: 'q2', a: 'y', b: 'x', choice: -1 }], [], reps, []);
  check('shadow score measures the owner\'s own consistency on swapped repeats', cons.ownerConsistency.n === 1 && cons.ownerConsistency.agreement === 1, JSON.stringify(cons.ownerConsistency));
  // merge: a verdict stands only when both orders pick the same site.
  const sd = path.join(tmp, 'shadow');
  fs.mkdirSync(sd, { recursive: true });
  fs.writeFileSync(path.join(sd, 'verdicts.json'), JSON.stringify([{ pair: 'p1', choice: 2, confidence: 0.9 }, { pair: 'p2', choice: 1, confidence: 0.6 }]));
  fs.writeFileSync(path.join(sd, 'verdicts-swapped.json'), JSON.stringify([{ pair: 'p1', choice: -1, confidence: 0.7 }, { pair: 'p2', choice: 1, confidence: 0.6 }]));
  const m = run('shadow.mjs', ['merge', path.join(sd, 'verdicts.json'), '--swapped', path.join(sd, 'verdicts-swapped.json'), '--dir', sd]);
  const merged = fs.existsSync(path.join(sd, 'verdicts-merged.json')) ? JSON.parse(fs.readFileSync(path.join(sd, 'verdicts-merged.json'), 'utf8')) : [];
  check('shadow merge keeps a verdict both orders agree on, abstains where the order changed the answer',
    merged.length === 2 && merged[0].choice === 1 && !merged[0].abstain && merged[1].abstain === true, m.stdout + m.stderr + JSON.stringify(merged));
  // jury.mjs: the shadow juror counts in the human column only while its calibration allows it.
  const jd = path.join(tmp, 'shadow-jury');
  fs.mkdirSync(jd, { recursive: true });
  fs.writeFileSync(path.join(jd, 'ai.json'), JSON.stringify({ juror: 'art', kind: 'ai', scores: { distinctiveness: 6, craft: 6 } }));
  fs.writeFileSync(path.join(jd, 'shadow.json'), JSON.stringify({ juror: 'shadow', kind: 'shadow', scores: { distinctiveness: 9, craft: 9 }, overall: 9 }));
  const rep = path.join(tmp, 'shadow-report.json');
  fs.writeFileSync(rep, JSON.stringify({ status: 'advise-only', why: 'held-out agreement 70%' }));
  const adv = run('jury.mjs', ['score', jd, '--shadow-report', rep, '--json']);
  fs.writeFileSync(rep, JSON.stringify({ status: 'may-decide', why: 'held-out agreement 80%' }));
  const may = run('jury.mjs', ['score', jd, '--shadow-report', rep, '--json']);
  const sa = (() => { try { return JSON.parse(adv.stdout); } catch { return {}; } })();
  const sm = (() => { try { return JSON.parse(may.stdout); } catch { return {}; } })();
  check('jury.mjs leaves an uncalibrated shadow juror out of the scores and counts a calibrated one as the owner\'s proxy',
    sa.humans === 0 && (sa.shadowAdvice || []).includes('shadow') && sa.weighted === 6 && sm.humans === 1 && sm.final > 6, adv.stdout.slice(0, 300) + may.stdout.slice(0, 300) + adv.stderr + may.stderr);
}

// labels (library/labels.md): gallery facts parsed, facts measured from the reader, descriptions held to the vocabulary
{
  const { parseCssdaText } = await import(path.join(here, 'gallery.mjs'));
  const g = parseCssdaText('SUBMIT\nWEBSITE OF THE DAY 2026 DEC 8\nDirty Hands — interior ceramics\nSkip Design ARMENIA\nABOUT: Ceramics that rarely look like ceramics.\nTAGS: animated, one page, scroll\nCATEGORY: art\nUI DESIGN\n8.50 20/20V\nUX DESIGN\n8.19 20/20V\nINNOVATION\n8.46 20/20V\nFINAL JUDGE\'S SCORE\n8.67\nFred\nUI\n9\nUX\n8\nINN\n9\nDaria\nUI\n8\nUX\n7\nINN\n8\n');
  check('gallery parses a CSS Design Awards page: award, date, name, tags, category, public and judges\' scores',
    g.award === 'website of the day' && g.date === '2026 DEC 8' && g.name === 'Dirty Hands — interior ceramics' && g.tags.length === 3 && g.category === 'art' && g.public.ux === 8.19 && g.judgesScore === 8.67 && g.judges.n === 2 && g.judges.ui === 8.5 && g.judges.ux === 7.5,
    JSON.stringify(g));
  check('gallery skips a month award written after the date when reading the name', parseCssdaText('WEBSITE OF THE DAY 2026 AUG 3\n/ WOTM AUG\nSantioni Spirits\nABOUT: x\n').name === 'Santioni Spirits');
  const { measureFacts, checkDescription, VOCAB } = await import(path.join(here, 'label.mjs'));
  const read = { load: [{ atMs: 400, visibleText: 0 }, { atMs: 2500, visibleText: 1 }], entered: [], motion: { libraries: ['gsap'], canvases: [{ share: 100, webgl: true }], videos: 1, autoplayVideos: 1, pageHeight: 14000, sticky: [{ el: '<header>', height: 64 }, { el: '<section>', height: 900 }] },
    scroll: [{ pinned: { count: 6 }, sideways: { count: 3 } }, { pinned: { count: 6 }, sideways: { count: 5 }, slower: { count: 2 } }, { pinned: { count: 7 }, sideways: { count: 4 }, faster: { count: 1 } }] };
  const f = measureFacts(read, { lcpMs: 3200, firstLoad: { kb: 5000, byKind: { js: 700 } } }, null);
  check('label facts: loader, length, weight, WebGL, pinned, sideways and parallax measured from the reader',
    f.entrance === 'loader' && f.length === 'long' && f.speed.weight === 'heavy' && f.speed.lcpS === 3.2 && f.motion.webgl && f.motion.pinned && f.motion.sideways && f.motion.parallax && f.motion.libraries[0] === 'gsap',
    JSON.stringify(f));
  const marquee = measureFacts({ ...read, motion: { ...read.motion, sticky: [{ height: 64 }] }, scroll: [1, 2, 3, 4].map(() => ({ pinned: { count: 95 }, sideways: { count: 41 } })) });
  check('label facts: a fixed header and an always-running marquee are not pinned chapters or sideways scrolling', !marquee.motion.pinned && !marquee.motion.sideways, JSON.stringify(marquee.motion));
  check('label facts: an entrance button is a gate, a cookie button alone is not', measureFacts({ ...read, load: [], entered: ['Accept cookies', 'Enter with music'] }).entrance === 'gate' && measureFacts({ ...read, load: [], entered: ['Accept all'] }).entrance === 'none');
  const good = { sector: { value: 'food', evidence: 'read.md title: raw local honey' }, compositions: { value: ['offset-pair'], evidence: 'scroll-03: two photos staggered' }, brandDevice: 'the hive as chapters', takeaways: [{ pattern: 'numbered chapters', does: 'orders the story' }] };
  const bad = { sector: { value: 'bakery', evidence: 'x' }, layout: 'wild', mood: { value: 'warm', evidence: 'frame 1 is warm' } };
  const pb = checkDescription(bad);
  check('label check accepts a description in the vocabulary with evidence, refuses unknown values, keys and missing evidence',
    checkDescription(good).length === 0 && pb.some((x) => /bakery/.test(x)) && pb.some((x) => /mood/.test(x)) && pb.some((x) => /layout.*evidence/.test(x)) && VOCAB.motionRecipes.includes('chapter-ground'),
    JSON.stringify(pb));
}

// library labels: build copies labels.json into the index; find filters with --label and --not
{
  const data = path.join(tmp, 'lib-data');
  fs.mkdirSync(path.join(data, 'captures', 'ref-9001'), { recursive: true });
  fs.mkdirSync(path.join(data, 'captures', 'ref-9002'), { recursive: true });
  fs.writeFileSync(path.join(data, 'batch-900.json'), JSON.stringify({ batch: 'batch-900', entries: [{ id: 'ref-9001', url: 'https://a.example', site: 'honey', sector: 'food', business: 'honey shop', jury_scores: { weighted: 7 } }, { id: 'ref-9002', url: 'https://b.example', site: 'jam', sector: 'food', business: 'jam shop', jury_scores: { weighted: 8 } }] }));
  fs.writeFileSync(path.join(data, 'captures/ref-9001/labels.json'), JSON.stringify({ facts: { entrance: 'none', speed: { weight: 'light' } }, description: { layout: { value: 'composed', evidence: 'scroll-03 staggered' }, avoid: { value: [], evidence: 'none seen in any frame' }, brandDevice: 'the hive as chapters' } }));
  fs.writeFileSync(path.join(data, 'captures/ref-9002/labels.json'), JSON.stringify({ facts: { entrance: 'loader', speed: { weight: 'heavy' } }, description: { layout: { value: 'composed', evidence: 'scroll-02 overlap' }, avoid: { value: ['loader'], evidence: 'load-2500 shows a counter' } } }));
  const idx = path.join(tmp, 'lib-index.json');
  const b = run('library.mjs', ['build', '--data', data, '--index', idx]);
  const f1 = run('library.mjs', ['find', 'shop', '--label', 'layout=composed', '--index', idx, '--n', '5']);
  const f2 = run('library.mjs', ['find', 'shop', '--label', 'layout=composed', '--not', 'avoid=loader', '--index', idx, '--n', '5']);
  check('library build carries labels, find filters by a label and leaves out what --not names',
    b.status === 0 && /ref-9001/.test(f1.stdout) && /ref-9002/.test(f1.stdout) && /ref-9001/.test(f2.stdout) && !/ref-9002/.test(f2.stdout) && /brand device: the hive as chapters/.test(f2.stdout),
    b.stderr + f1.stdout + f2.stdout);
}

// cost.mjs: a run's tokens and dollars from the transcripts, each message counted once
{
  const d = path.join(tmp, 'cost');
  const sess = path.join(d, 'sess.jsonl');
  fs.mkdirSync(path.join(d, 'sess', 'subagents'), { recursive: true });
  const msg = (id, t, inp, write, read, out) => JSON.stringify({ timestamp: t, message: { id, model: 'm', usage: { input_tokens: inp, cache_creation_input_tokens: write, cache_read_input_tokens: read, output_tokens: out, cache_creation: { ephemeral_1h_input_tokens: write } } } });
  fs.writeFileSync(sess, [msg('a', '2026-01-01T00:00:00Z', 10, 1000, 0, 100), msg('b', '2026-01-02T00:00:00Z', 10, 0, 50000, 200), msg('b', '2026-01-02T00:00:00Z', 10, 0, 50000, 200), msg('c', '2026-01-02T01:00:00Z', 10, 100, 60000, 300)].join('\n'));
  fs.writeFileSync(path.join(d, 'sess', 'subagents', 'agent-x.jsonl'), [msg('s1', '2026-01-02T00:30:00Z', 0, 66000, 0, 50), msg('s2', '2026-01-02T00:40:00Z', 0, 4000, 66000, 900)].join('\n'));
  fs.writeFileSync(path.join(d, 'sess', 'subagents', 'agent-x.meta.json'), JSON.stringify({ description: 'Juror' }));
  const out = path.join(d, 'cost.json');
  const r = run('cost.mjs', ['--session', sess, '--since', '2026-01-02T00:00:00Z', '--out', out]);
  const c = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : { agents: [], total: {} };
  const main = c.agents.find((a) => a.name === 'main session') || {};
  const juror = c.agents.find((a) => a.name === 'Juror') || {};
  check('cost.mjs counts each message once, keeps the run window, and reads subagents by name',
    r.status === 0 && main.calls === 2 && main.output === 500 && main.base === 50010 && juror.base === 66000 && juror.peak === 70900 && c.total.subagents === 1 && c.total.dollars > 0,
    r.stderr + JSON.stringify(c.total) + JSON.stringify(main));
}

// shadow brief: anchors never name a site that is judged anywhere in the same brief (no leaked answers)
{
  const lib = JSON.parse(fs.readFileSync(path.join(skill, 'library/index.json'), 'utf8')).entries.filter((e) => e.scores && (e.scores.ownerVisual ?? e.scores.ownerOverall) != null);
  if (lib.length >= 6) {
    const d = path.join(tmp, 'shadow-anchor');
    fs.mkdirSync(d, { recursive: true });
    const [a, b, c, e2] = lib;
    fs.writeFileSync(path.join(d, 'pairs.json'), JSON.stringify({ pairs: [{ id: 'x1', a: a.id, b: b.id, heldOut: true }, { id: 'x2', a: c.id, b: e2.id, heldOut: true }] }));
    const r = run('shadow.mjs', ['brief', '--all', '--anchors', '5', '--dir', d]);
    const brief = fs.existsSync(path.join(d, 'brief.md')) ? fs.readFileSync(path.join(d, 'brief.md'), 'utf8') : '';
    const anchorLines = brief.split('\n').filter((l) => /most similar other sites/.test(l)).join(' ');
    const judged = [a, b, c, e2].map((x) => x.site);
    check('shadow brief anchors leave out every site judged in the brief', r.status === 0 && anchorLines.length > 0 && judged.every((n) => !anchorLines.includes(`${n} `)), r.stderr + anchorLines.slice(0, 300));
  }
}

// photos.mjs fit: pictures resized to the widths they are shown at, as WebP, with the srcset to paste
{
  const d = path.join(tmp, 'fit');
  fs.mkdirSync(d, { recursive: true });
  fs.copyFileSync(path.join(fixtures, 'img/photo.jpg'), path.join(d, 'photo.jpg'));
  const r = run('photos.mjs', ['fit', path.join(d, 'photo.jpg'), '--widths', '120,240,480']);
  const made = fs.readdirSync(d).filter((f) => f.endsWith('.webp')).sort();
  check('photos fit writes WebP at each width, never enlarging', made.join(',') === 'photo-120w.webp,photo-240w.webp', made.join(',') + r.stdout + r.stderr);
  check('photos fit prints the srcset with width and height', /srcset="[^"]*120w[^"]*240w" [^>]*width="240" height="240"/.test(r.stdout), r.stdout);
}

// progress
{
  const p = (...a) => run('progress.mjs', a);
  p('init', '--mode', 'create');
  check('progress starts a page at lean effort unless asked otherwise', /effort lean/.test(p('status').stdout));
  check('progress refuses a step out of order', p('done', 'research').status === 1);
  check('progress refuses a gate without approval', p('done', 'brief').status === 1);
  check('progress refuses self-approval outside autopilot', p('approve', 'brief', '--by', 'claude').status === 1);
  const early = p('approve', 'final');
  const noFile = p('approve', 'brief');
  check('progress refuses to approve a gate before its steps are done or its file exists', early.status !== 0 && /Nothing to approve yet/.test(early.stderr) && noFile.status !== 0 && /brief\.md/.test(noFile.stderr), early.stderr + noFile.stderr);
  fs.writeFileSync(path.join(tmp, '.design/brief.md'), BRIEF);
  p('approve', 'brief', '--note', 'ok');
  check('progress accepts an approved, evidenced step', p('done', 'brief').status === 0);
  fs.writeFileSync(path.join(tmp, '.design/research.md'), '# research\nno sources section');
  check('progress refuses research without sources', p('done', 'research').status === 1);
  fs.appendFileSync(path.join(tmp, '.design/research.md'), '\n## Sources\n| 1 | brief | ... | today |');
  check('progress refuses research with one source', p('done', 'research').status === 1);
  // research/method.md → Effort: findings that change the design, three competitors, three customer questions, five sources at lean
  const thin = RESEARCH.replace(/\| 4 \| Competitor site B[^\n]*\n\| 5 \| Competitor site C[^\n]*\n/, '');
  fs.writeFileSync(path.join(tmp, '.design/research.md'), thin);
  const fewSources = p('done', 'research');
  fs.writeFileSync(path.join(tmp, '.design/research.md'), RESEARCH.replace(/\| C \| Office lunch[^\n]*\n/, ''));
  const twoRivals = p('done', 'research');
  fs.writeFileSync(path.join(tmp, '.design/research.md'), RESEARCH.replace(/\| 3 \| Office buyers[^\n]*\n/, ''));
  const twoFindings = p('done', 'research');
  fs.writeFileSync(path.join(tmp, '.design/research.md'), thin.replace('Web access: yes', 'Web access: no').replace(/## Competitors[\s\S]*?## Customers/, '## Customers'));
  const offline = p('done', 'research');
  check('progress wants the research depth of the effort (five sources at lean, three competitors, three findings that change the design), and less when the report says there was no web access',
    fewSources.status !== 0 && /at least 5/.test(fewSources.stderr) && twoRivals.status !== 0 && /Competitors/.test(twoRivals.stderr) && twoFindings.status !== 0 && /What changes the design/.test(twoFindings.stderr) && offline.status === 0,
    [fewSources, twoRivals, twoFindings].map((r) => r.stderr).join(' | '));
  fs.writeFileSync(path.join(tmp, '.design/research.md'), RESEARCH);
  check('progress accepts research with sources', p('done', 'research').status === 0);
  fs.writeFileSync(path.join(tmp, '.design/strategy.md'), '# strategy');
  p('done', 'strategy');
  fs.writeFileSync(path.join(tmp, '.design/roast.md'), '# roast\n## Points\n| 1 | ... |');
  p('approve', 'strategy', '--note', 'ok');
  check('progress refuses a roast nobody answered', p('done', 'roast').status === 1);
  fs.appendFileSync(path.join(tmp, '.design/roast.md'), '\n## Response\n| 1 | Accepted | ... |');
  check('progress refuses a roast of one point with an empty answer', p('done', 'roast').status === 1);
  fs.writeFileSync(path.join(tmp, '.design/roast.md'), ROAST.replace('| 3 | Rejected | Proof waits for real reviews; marked as a gap |\n', ''));
  check('progress refuses a roast with an unanswered point', p('done', 'roast').status === 1);
  fs.writeFileSync(path.join(tmp, '.design/roast.md'), ROAST);
  check('progress accepts an answered roast', p('done', 'roast').status === 0);
  const back = p('back', 'brief', '--reason', 'audience changed');
  check('progress turns back and reopens later steps', back.status === 0 && /Reopened: brief, research, strategy, roast/.test(back.stdout), back.stdout + back.stderr);
  check('progress logs decisions', fs.readFileSync(path.join(tmp, '.design/decisions.log'), 'utf8').includes('back brief'));
}

// jury
{
  const dir = path.join(tmp, 'jury');
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, 'ad.json'), JSON.stringify({ juror: 'art-director', kind: 'ai', scores: { clarity: 8, craft: 6 }, ranking: ['A', 'B'] }));
  fs.writeFileSync(path.join(dir, 'eng.json'), JSON.stringify({ juror: 'engineer', kind: 'ai', scores: { craft: 2 }, veto: 'contrast 2.1:1', ranking: ['B', 'A'] }));
  fs.writeFileSync(path.join(dir, 'rina.json'), JSON.stringify({ juror: 'Rina', kind: 'human', scores: { clarity: 6 }, overall: 9, ranking: ['B', 'A'] }));
  const sc = run('jury.mjs', ['score', dir, '--json']);
  const s = JSON.parse(sc.stdout);
  check('jury blends AI and human scores', s.rows.find((r) => r.criterion === 'clarity').final === 7, sc.stdout);
  check('jury flags disagreement', s.rows.find((r) => r.criterion === 'craft').flag === true);
  check('jury keeps vetoes', s.vetoes.length === 1);
  check('jury blends a human overall score', s.humanOverall === 9 && s.final !== null);
  const rk = JSON.parse(run('jury.mjs', ['rank', dir, '--json']).stdout);
  check('jury ranks with human votes', rk.winner === 'B' && rk.humanTop === 'B');
}

// jury: two-score human votes
{
  const dir = path.join(tmp, 'jury2');
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, 'ad.json'), JSON.stringify({ juror: 'art-director', kind: 'ai', scores: { distinctiveness: 7, craft: 7 } }));
  fs.writeFileSync(path.join(dir, 'cs.json'), JSON.stringify({ juror: 'conversion-strategist', kind: 'ai', scores: { business: 4 } }));
  fs.writeFileSync(path.join(dir, 'owner.json'), JSON.stringify({ juror: 'owner', kind: 'human', visual: 9, ship: 6 }));
  const s = JSON.parse(run('jury.mjs', ['score', dir, '--json']).stdout);
  check('jury reads a human visual score as distinctiveness and craft', s.rows.find((r) => r.criterion === 'craft').human === 9);
  check('jury reads a human ship score as the overall', s.humanOverall === 6 && s.visualVsShip === 3, JSON.stringify(s));
}

// jury: one file judging several references
{
  const dir = path.join(tmp, 'jury3');
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, 'ad.json'), JSON.stringify({ juror: 'art-director', kind: 'ai', refs: { 'ref-1': { scores: { craft: 6 } }, 'ref-2': { scores: { craft: 4 } } } }));
  run('jury.mjs', ['score', dir]);
  check('jury scores every reference in a batch file', fs.existsSync(path.join(dir, 'summary-ref-1.json')) && fs.existsSync(path.join(dir, 'summary-ref-2.json')));
}

// evidence
{
  const dir = path.join(tmp, 'evidence');
  const r = run('evidence.mjs', [path.join(fixtures, 'motion.html'), '--dir', dir, '--idle', '3']);
  const ev = fs.existsSync(path.join(dir, 'evidence.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'evidence.json'), 'utf8')) : null;
  check('evidence runs and writes evidence.json', !!ev, r.stdout + r.stderr);
  if (ev) {
    check('evidence catches a page that navigates by itself', !!ev.idleNavigation, JSON.stringify(ev.idleNavigation));
    check('evidence catches motion with no input', ev.motion.movingWithoutInput > 0);
    check('evidence finds sticky panels used as a scroll device', ev.motion.stickyPanels.length >= 2, JSON.stringify(ev.motion.stickyPanels));
    check('evidence catches endless moving text', ev.motion.infiniteLoopsWithText > 0 && !ev.motion.pauseControl, JSON.stringify(ev.motion));
    check('evidence catches motion that ignores reduced motion', ev.reducedMotion.movingWithoutInput > 0, JSON.stringify(ev.reducedMotion));
    check('evidence outlines headings and actions', ev.outline.headings.length === 3 && ev.outline.actions.some((a) => a.label === 'Start today' && !a.firstScreen), JSON.stringify(ev.outline));
    check('evidence flags no price and no action on the first screen', /no price/.test(r.stdout) && /no styled action in the first screen/.test(r.stdout), r.stdout);
    fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify({ url: ev.url, viewports: {}, findings: [{ severity: 'FAIL', rule: 'contrast', message: 'low contrast', where: ['desktop'] }] }));
    const d = run('digest.mjs', [dir]);
    const digest = fs.existsSync(path.join(dir, 'digest.md')) ? fs.readFileSync(path.join(dir, 'digest.md'), 'utf8') : '';
    check('digest summarises outline, motion, findings and text', /Loved by teams/.test(digest) && /sticky panels \(CSS scroll device\): 2/.test(digest) && /FAIL contrast/.test(digest) && /Start today/.test(digest), d.stdout + d.stderr + digest.slice(0, 600));
    check('evidence draws a motion sheet and saves the page text', fs.existsSync(path.join(dir, 'motion-sheet.png')) && /Start today/.test(fs.readFileSync(path.join(dir, 'page-text.txt'), 'utf8')));
  }
}

// pop-ups are closed before the outline is read
{
  const dir = path.join(tmp, 'popup');
  run('evidence.mjs', [path.join(fixtures, 'popup.html'), '--dir', dir, '--idle', '1']);
  const ev = fs.existsSync(path.join(dir, 'evidence.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'evidence.json'), 'utf8')) : null;
  check('evidence closes a newsletter pop-up', !!ev && ev.overlaysDismissed.some((l) => /no thanks/i.test(l)) && !ev.idleNavigation, ev && JSON.stringify(ev.overlaysDismissed));
}

// a server error page is reported, never judged as the page
{
  const dir = path.join(tmp, 'error-page');
  const r = spawnSync(process.execPath, [path.join(here, 'evidence.mjs'), path.join(fixtures, 'error-page.html'), '--dir', dir, '--idle', '1'], { cwd: tmp, encoding: 'utf8', env: { ...process.env, DD_LOAD_TRIES: '1' } });
  check('evidence reports a page that did not load', /did not load/.test(r.stdout) && /loaded an error page/.test(r.stdout), r.stdout + r.stderr);
  const rl = spawnSync(process.execPath, [path.join(here, 'evidence.mjs'), path.join(fixtures, 'rate-limited.html'), '--dir', path.join(tmp, 'rate-limited'), '--idle', '1'], { cwd: tmp, encoding: 'utf8', env: { ...process.env, DD_LOAD_TRIES: '1' } });
  check('a rate-limit answer ("Too many requests", Solflare batch-010) is reported, not judged', /did not load/.test(rl.stdout), rl.stdout + rl.stderr);
}

// smoothness: a page that blocks while scrolling stutters, a plain one does not
{
  const r = run('smooth.mjs', [path.join(fixtures, 'jank.html')]);
  const m = r.stdout.match(/page: .*?(\d+) long frames[\s\S]*baseline: .*?(\d+) long frames/);
  check('smoothness catches a page that stutters while scrolling', !!m && Number(m[1]) >= 10 && Number(m[2]) <= 2, r.stdout + r.stderr);
}

// capture
{
  const list = path.join(tmp, 'empty.txt');
  fs.writeFileSync(list, '# nothing here\nnot-a-url line\n');
  const r = run('capture.mjs', [list, '--out', path.join(tmp, 'captures')]);
  check('capture refuses a list without "<id> <url>" lines', r.status === 2 && /No "<id> <url>" lines/.test(r.stderr), r.stdout + r.stderr);
}

// style card from an inspector report (the slop fixture inspected above)
{
  const dir = path.join(tmp, 'slop');
  const st = run('style.mjs', [dir]);
  const card = fs.existsSync(path.join(dir, 'style.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'style.json'), 'utf8')) : null;
  check('style reads a style card with tags and a do-not-copy list', !!card && Array.isArray(card.tags) && card.doNotCopy.some((d) => /contrast/.test(d)) && card.type.body > 0, st.stdout + st.stderr);
}

// fit: the built page against the visual dials
{
  const dir = path.join(tmp, 'slop');
  const t1 = path.join(tmp, 'targets-hard.json');
  const t2 = path.join(tmp, 'targets-easy.json');
  fs.writeFileSync(t1, JSON.stringify({ typeRatio: 50, priceNearAction: false }));
  fs.writeFileSync(t2, JSON.stringify({ typeRatio: 1, priceNearAction: false }));
  const miss = run('fit.mjs', [dir, '--targets', t1]);
  const ok = run('fit.mjs', [dir, '--targets', t2]);
  check('fit reports a missed visual target', miss.status === 1 && /MISS type/.test(miss.stdout), miss.stdout + miss.stderr);
  check('fit passes a met visual target', ok.status === 0 && /All targets met/.test(ok.stdout), ok.stdout + ok.stderr);
}

// progress: the direction gate needs the dials
{
  const proj = path.join(tmp, 'dials');
  fs.mkdirSync(proj);
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'create', '--effort', 'quick', '--gates', 'autopilot');
  const d = path.join(proj, '.design');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF);
  p('approve', 'brief'); p('done', 'brief');
  fs.writeFileSync(path.join(d, 'research.md'), RESEARCH);
  p('done', 'research');
  fs.writeFileSync(path.join(d, 'strategy.md'), '# Strategy');
  p('done', 'strategy');
  fs.writeFileSync(path.join(d, 'roast.md'), ROAST);
  p('approve', 'strategy'); p('done', 'roast');
  fs.mkdirSync(path.join(d, 'directions'));
  p('approve', 'direction');
  fs.writeFileSync(path.join(d, 'targets.json'), JSON.stringify({ colour: 'bold', typeRatio: 6 }));
  const noKit = p('done', 'direction');
  check('progress refuses an autopilot direction with no brand kit and no logged default', noKit.status !== 0 && /brand-kit default/.test(noKit.stderr), noKit.stderr);
  p('log', 'brand-kit default: hero = the product photo in an arch; supporting = arch radius, two-colour chapters');
  fs.rmSync(path.join(d, 'targets.json'));
  const without = p('done', 'direction');
  fs.writeFileSync(path.join(d, 'targets.json'), JSON.stringify({ colour: 'bold', typeRatio: 6 }));
  const withDials = p('done', 'direction');
  check('progress refuses a direction without the visual dials', without.status !== 0 && /targets\.json/.test(without.stdout + without.stderr), without.stdout + without.stderr);
  check('progress accepts a direction with the visual dials', withDials.status === 0, withDials.stdout + withDials.stderr);
}

// library: build from judged batches with style cards, then find by business words
{
  const data = path.join(tmp, 'refs');
  fs.mkdirSync(path.join(data, 'captures', 'ref-9'), { recursive: true });
  fs.writeFileSync(path.join(data, 'batch-099.json'), JSON.stringify({ batch: 'batch-099', entries: [{ id: 'ref-9', site: 'demo', url: 'https://example.com', business: { type: 'clinic', what: 'dental clinic' }, jury_scores: { weighted: 6 }, library_candidates: ['Price beside the booking button'] }] }));
  fs.writeFileSync(path.join(data, 'captures', 'ref-9', 'style.json'), JSON.stringify({ tags: ['flat'], type: { families: [{ family: 'Inter', share: 100 }], display: 64, body: 16, ratio: 4, sizes: { desktop: [64, 16] } }, palette: { chromatic: 2, gradients: 0, shadows: 0, backgrounds: ['#ffffff'] }, shape: { radii: ['8px'] }, motion: null, doNotCopy: ['contrast: low'] }));
  const index = path.join(skill, 'library', 'index.json');
  const saved = fs.existsSync(index) ? fs.readFileSync(index) : null;
  const b = run('library.mjs', ['build', '--data', data]);
  const f = run('library.mjs', ['find', 'dental', 'clinic', '--tags', 'flat']);
  if (saved) fs.writeFileSync(index, saved);
  else fs.rmSync(index, { force: true });
  check('library builds an index with style cards', /1 references/.test(b.stdout), b.stdout + b.stderr);
  check('library finds a reference with its style and do-not-copy list', /ref-9/.test(f.stdout) && /style: flat/.test(f.stdout) && /do not copy: contrast/.test(f.stdout), f.stdout + f.stderr);
}

// variants: the run builds each one and someone chooses before the look
{
  const proj = path.join(tmp, 'variants');
  fs.mkdirSync(proj);
  const p = (...a) => run('progress.mjs', a, proj);
  const init = p('init', '--mode', 'section', '--effort', 'quick', '--gates', 'guided', '--variants', '2', '--choose', 'user');
  check('progress starts a run with variants', init.status === 0 && /2 variants, chosen by the user/.test(init.stdout), init.stdout + init.stderr);
  const d = path.join(proj, '.design');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF);
  p('approve', 'brief'); p('done', 'brief');
  fs.writeFileSync(path.join(d, 'research.md'), RESEARCH); p('done', 'research');
  fs.writeFileSync(path.join(d, 'spec.md'), '# Spec');
  check('progress refuses a spec without its Interactions section', p('done', 'spec').status !== 0);
  fs.writeFileSync(path.join(d, 'spec.md'), '# Spec\n## Interactions\n| Element | Visitor does | They get | Purpose | Phone |\n| Flavour card | hover | the bowl |  | tap |');
  check('progress refuses an interaction with no purpose', p('done', 'spec').status !== 0);
  fs.writeFileSync(path.join(d, 'spec.md'), '# Spec\n## Interactions\nnone'); p('done', 'spec');
  fs.writeFileSync(path.join(d, 'roast.md'), ROAST); p('done', 'roast');
  const noVariants = p('done', 'build');
  for (const v of ['v1', 'v2']) {
    fs.mkdirSync(path.join(d, 'variants', v), { recursive: true });
    fs.copyFileSync(path.join(fixtures, 'clean.html'), path.join(d, 'variants', v, 'index.html'));
  }
  const built = p('done', 'build');
  check('progress refuses the build until every variant exists', noVariants.status !== 0 && /variants\/v1\/index\.html/.test(noVariants.stderr) && built.status === 0, noVariants.stderr + built.stderr);
  const cmp = run('compare.mjs', [path.join(d, 'variants/v1/index.html'), path.join(d, 'variants/v2/index.html'), '--out', path.join(d, 'variants/compare.html'), '--labels', 'Satu,Dua']);
  const page = fs.existsSync(path.join(d, 'variants/compare.html')) ? fs.readFileSync(path.join(d, 'variants/compare.html'), 'utf8') : '';
  check('compare builds a page to choose between variants', cmp.status === 0 && /Variant 2 · Dua/.test(page) && /v1\/index\.html/.test(page), cmp.stdout + cmp.stderr);
}

// library groups references by sector and style on its own
{
  const data = path.join(tmp, 'refs-groups');
  const card = (tags, ratio, fam) => ({ tags, type: { families: [{ family: 'X', share: 100 }], display: ratio * 16, body: 16, ratio, sizes: { desktop: [ratio * 16, 16] } }, palette: { chromatic: fam, families: fam, gradients: 0, shadows: 0, backgrounds: [] }, shape: { radii: [] }, motion: null, doNotCopy: [] });
  const entries = [['g1', 'dental clinic', card(['flat', 'expressive-type'], 9, 5)], ['g2', 'health clinic', card(['flat', 'expressive-type', 'rounded-type'], 10, 5)], ['g3', 'saas tool', card(['glass', 'gradient-heavy', 'pill-shapes'], 3, 2)]];
  for (const [id, , st] of entries) {
    fs.mkdirSync(path.join(data, 'captures', id), { recursive: true });
    fs.writeFileSync(path.join(data, 'captures', id, 'style.json'), JSON.stringify(st));
  }
  fs.writeFileSync(path.join(data, 'batch-098.json'), JSON.stringify({ batch: 'batch-098', entries: entries.map(([id, what]) => ({ id, url: `https://${id}.example`, business: { what } })) }));
  const index = path.join(skill, 'library', 'index.json');
  const saved = fs.existsSync(index) ? fs.readFileSync(index) : null;
  run('library.mjs', ['build', '--data', data]);
  const g = run('library.mjs', ['groups']);
  if (saved) fs.writeFileSync(index, saved);
  check('library groups references by sector and by style', /health\s+g1, g2/.test(g.stdout) && /software\s+g3/.test(g.stdout) && /\(2\):.*\n\s+g1, g2/.test(g.stdout), g.stdout + g.stderr);
}

// dials: sites the user likes become suggested dials
{
  const out = path.join(tmp, 'targets.suggested.json');
  const r = run('dials.mjs', ['suggest', path.join(tmp, 'slop'), '--out', out]);
  const t = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : null;
  check('dials suggests targets from a liked site', r.status === 0 && !!t && [4, 6, 10].includes(t.suggested.typeRatio) && ['calm', 'bold'].includes(t.suggested.colour), r.stdout + r.stderr);
}

// false positives found on real references stay fixed (batch-007 Quite Nice and others)
{
  const out = path.join(tmp, 'shop');
  const r = run('inspect.mjs', [path.join(fixtures, 'shop.html'), '--out', out, '--quiet']);
  const rep = fs.existsSync(path.join(out, 'report.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8')) : null;
  const rules = rep ? new Set(Object.values(rep.viewports).flatMap((v) => v.findings.map((f) => f.rule))) : new Set();
  check('carousel slides are not hidden content', r.status === 0 && !rules.has('hidden-content') && rules.has('carousel-slides'), [...rules].join(', '));
  check('an announcement bar and a doubled hover label are not two hero buttons', !rules.has('centred-hero-two-ctas'), [...rules].join(', '));
  check('padded full-width text is not text at the edge', !rules.has('text-at-edge'), [...rules].join(', '));
  run('evidence.mjs', [path.join(fixtures, 'shop.html'), '--dir', out, '--idle', '2']);
  const ev = fs.existsSync(path.join(out, 'evidence.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'evidence.json'), 'utf8')) : null;
  const im = ev ? ev.outline.imagery : {};
  check('a drawn PNG counts as illustration, a cut-out photo and a <picture> as one photo each', im.photos === 2 && im.illustrations === 1, JSON.stringify(im));
  check('a doubled hover label is one action', ev && ev.outline.actions.some((a) => a.label === 'Pesan 1 kotak'), ev && ev.outline.actions.map((a) => a.label).join(' | '));
}

// copy: written for the reader, measured (copy/method.md)
{
  const cdir = path.join(fixtures, 'copy');
  const high = run('copycheck.mjs', [path.join(cdir, 'too-high.md'), '--voice', path.join(cdir, 'voice.md'), '--out', path.join(tmp, 'cc-high.json')]);
  const rules = fs.existsSync(path.join(tmp, 'cc-high.json')) ? JSON.parse(fs.readFileSync(path.join(tmp, 'cc-high.json'), 'utf8')).findings.map((f) => f.rule) : [];
  check('copycheck fails copy written above the reader', high.status === 1 && ['long-sentence', 'self-praise', 'abstract-words', 'glossary', 'long-headline'].every((r) => rules.includes(r)), rules.join(', '));
  const plain = run('copycheck.mjs', [path.join(cdir, 'plain.md'), '--voice', path.join(cdir, 'voice.md'), '--out', path.join(tmp, 'cc-plain.json')]);
  check('copycheck passes plain copy in the reader\'s words', plain.status === 0, plain.stdout);
  const proj = path.join(tmp, 'copygate');
  fs.mkdirSync(path.join(proj, '.design'), { recursive: true });
  const d = path.join(proj, '.design');
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'create', '--effort', 'quick', '--gates', 'autopilot');
  const st = JSON.parse(fs.readFileSync(path.join(d, 'progress.json'), 'utf8'));
  for (const k of ['brief', 'research', 'strategy', 'roast', 'direction', 'skeleton', 'spec']) st.steps[k] = { status: 'done' };
  fs.writeFileSync(path.join(d, 'progress.json'), JSON.stringify(st));
  fs.copyFileSync(path.join(cdir, 'too-high.md'), path.join(d, 'copy.md'));
  const noVoice = p('done', 'copy');
  fs.copyFileSync(path.join(cdir, 'voice.md'), path.join(d, 'voice.md'));
  run('copycheck.mjs', ['.design/copy.md', '--voice', '.design/voice.md'], proj);
  const failing = p('done', 'copy');
  fs.copyFileSync(path.join(cdir, 'plain.md'), path.join(d, 'copy.md'));
  const stale = p('done', 'copy');
  run('copycheck.mjs', ['.design/copy.md', '--voice', '.design/voice.md'], proj);
  const ok = p('done', 'copy');
  check('progress wants the voice file and a passing, fresh copycheck before the copy is done', noVoice.status !== 0 && /voice\.md/.test(noVoice.stderr) && failing.status !== 0 && /FAIL/.test(failing.stderr) && stale.status !== 0 && ok.status === 0, [noVoice.stderr, failing.stderr, stale.stderr, ok.stderr].join(' | '));
}

// kit: the tested sections stay tested, and their sample content cannot ship
{
  const out = path.join(tmp, 'kit');
  const r = run('inspect.mjs', [path.join(skill, 'kit', 'index.html'), '--out', out, '--quiet', '--allow', 'kit-sample,system-font-only']);
  const rep = fs.existsSync(path.join(out, 'report.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8')) : null;
  const all = rep ? [...Object.values(rep.viewports).flatMap((v) => v.findings), ...Object.values(rep.checks).flatMap((c) => c.findings || [])].filter((f) => f.severity !== 'INFO') : [{ rule: 'no report' }];
  check('the kit demo passes the inspector with no findings at three widths, under reduced motion, by keyboard and on speed', r.status === 0 && all.length === 0 && rep.checks.focus && rep.checks.focus.checked >= 5 && rep.checks.speed && rep.checks.speed.lcpMs != null, all.map((f) => `${f.rule}${f.sample ? ` ${JSON.stringify(f.sample)}` : ''}`).join(', '));
  const strict = run('inspect.mjs', [path.join(skill, 'kit', 'index.html'), '--out', path.join(tmp, 'kit-strict'), '--quiet']);
  check('the inspector fails a page that still carries kit sample content', strict.status === 1 && /kit-sample/.test(fs.readFileSync(path.join(tmp, 'kit-strict', 'report.json'), 'utf8')));
  const names = JSON.parse(fs.readFileSync(path.join(skill, 'kit', 'sections.json'), 'utf8')).sections.map((x) => x.name);
  const g = run('kit.mjs', ['get', ...names, '--out', path.join(tmp, 'kit-get')]);
  const html = fs.existsSync(path.join(tmp, 'kit-get', 'section.html')) ? fs.readFileSync(path.join(tmp, 'kit-get', 'section.html'), 'utf8') : '';
  const css = fs.existsSync(path.join(tmp, 'kit-get', 'kit.css')) ? fs.readFileSync(path.join(tmp, 'kit-get', 'kit.css'), 'utf8') : '';
  check('kit.mjs gives every listed section with its HTML and CSS', g.status === 0 && names.every((n) => html.includes(`kit:${n}`) && css.includes(`kit:${n}`)) && css.includes('kit:tokens'), g.stderr);
}

// reason roast: every element of the built page is numbered and needs a verdict
{
  const proj = path.join(tmp, 'reason');
  fs.mkdirSync(proj);
  const d = path.join(proj, '.design');
  const e = run('elements.mjs', [path.join(fixtures, 'slop.html'), '--out', path.join(d, 'reason')], proj);
  const ej = path.join(d, 'reason', 'elements.json');
  const els = fs.existsSync(ej) ? JSON.parse(fs.readFileSync(ej, 'utf8')).elements : [];
  const flags = new Set(els.flatMap((x) => x.flags));
  check('elements numbers the page and photographs each section', e.status === 0 && els.length >= 10 && fs.existsSync(path.join(d, 'reason', 'desktop-S01.png')) && fs.existsSync(path.join(d, 'reason', 'mobile-01.png')), e.stdout + e.stderr);
  check('elements flags template filler (emoji, twin cards, generic copy, unsourced numbers, eyebrows)', ['emoji', 'same-as-siblings', 'generic-copy', 'number-claim', 'eyebrow'].every((f) => flags.has(f)), [...flags].join(', '));
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'section', '--effort', 'quick', '--gates', 'quick');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF);
  p('approve', 'brief'); p('done', 'brief');
  fs.writeFileSync(path.join(d, 'research.md'), RESEARCH); p('done', 'research');
  fs.writeFileSync(path.join(d, 'spec.md'), '# Spec\n## Interactions\nnone'); p('done', 'spec');
  fs.writeFileSync(path.join(d, 'roast.md'), ROAST); p('done', 'roast');
  p('done', 'build');
  const rows = (verdict) => els.map((x) => `| ${x.id} | thing | job | lost | ${verdict(x)} |`).join('\n');
  fs.writeFileSync(path.join(d, 'reason.md'), `# Reason\n${rows(() => 'keep')}`.replace(/\| E01 \|.*\n/, ''));
  const partial = p('done', 'reason');
  fs.writeFileSync(path.join(d, 'reason.md'), `# Reason\n${rows((x) => (x.flags.includes('emoji') ? 'cut' : 'keep'))}`);
  const noResponse = p('done', 'reason');
  const cutIds = els.filter((x) => x.flags.includes('emoji')).map((x) => x.id);
  fs.writeFileSync(path.join(d, 'reason.md'), `# Reason\n${rows((x) => (x.flags.includes('emoji') ? 'cut' : 'keep'))}\n## Response\n- emoji cards cut`);
  const vague = p('done', 'reason');
  fs.writeFileSync(path.join(d, 'reason.md'), `# Reason\n${rows((x) => (x.flags.includes('emoji') ? 'cut' : 'keep'))}\n## Response\n- ${cutIds.join(', ')} cut`);
  const notPhotographed = p('done', 'reason');
  fs.mkdirSync(path.join(d, 'reason', 'after'), { recursive: true });
  fs.copyFileSync(ej, path.join(d, 'reason', 'after', 'elements.json'));
  const stillThere = p('done', 'reason');
  fs.writeFileSync(path.join(d, 'reason', 'after', 'elements.json'), JSON.stringify({ elements: els.filter((x) => !cutIds.includes(x.id)) }));
  const ok = p('done', 'reason');
  check('progress wants a verdict for every element, and a response to every cut', partial.status !== 0 && /E01/.test(partial.stderr) && noResponse.status !== 0 && vague.status !== 0 && ok.status === 0, partial.stderr + noResponse.stderr + vague.stderr + ok.stderr);
  check('progress checks on a new photograph that cut elements are gone', notPhotographed.status !== 0 && stillThere.status !== 0 && /still on the page/.test(stillThere.stderr), notPhotographed.stderr + stillThere.stderr);
  // look at standard effort: two AI jurors, and an inspection newer than the page
  const st = JSON.parse(fs.readFileSync(path.join(d, 'progress.json'), 'utf8'));
  st.effort = 'standard';
  fs.writeFileSync(path.join(d, 'progress.json'), JSON.stringify(st));
  fs.copyFileSync(path.join(fixtures, 'clean.html'), path.join(proj, 'index.html'));
  run('inspect.mjs', [path.join(proj, 'index.html'), '--out', path.join(d, 'inspect'), '--quiet'], proj);
  p('done', 'gate');
  fs.writeFileSync(path.join(d, 'critique.md'), '# Critique');
  const noJury = p('done', 'look');
  // lean effort (the default for a page): one independent all-round juror is enough, none is not
  const setEffort = (e) => { const x = JSON.parse(fs.readFileSync(path.join(d, 'progress.json'), 'utf8')); x.effort = e; fs.writeFileSync(path.join(d, 'progress.json'), JSON.stringify(x)); };
  setEffort('lean');
  const leanNone = p('done', 'look');
  fs.mkdirSync(path.join(d, 'jury', 'r1'), { recursive: true });
  fs.writeFileSync(path.join(d, 'jury', 'r1', 'all_round.json'), JSON.stringify({ juror: 'all-round', kind: 'ai', refs: {} }));
  const leanOne = p('done', 'look');
  setEffort('standard');
  const standardOne = p('done', 'look');
  fs.unlinkSync(path.join(d, 'jury', 'r1', 'all_round.json'));
  check('progress takes one all-round juror at lean effort (a file name with "_" counts, as in jury.mjs) and still wants two at standard',
    leanNone.status !== 0 && /one AI juror/.test(leanNone.stderr) && !/AI juror/.test(leanOne.stderr) && /engineering/.test(leanOne.stderr) && /two AI jurors/.test(standardOne.stderr),
    [leanNone, leanOne, standardOne].map((r) => r.stderr).join(' | '));
  fs.mkdirSync(path.join(d, 'jury', 'r1'), { recursive: true });
  for (const j of ['art', 'customer']) fs.writeFileSync(path.join(d, 'jury', 'r1', `${j}.json`), JSON.stringify({ juror: j, kind: 'ai', refs: {} }));
  // The Head of Engineering's code review (rubric/council.md): a verdict, and every blocking finding fixed or answered.
  const noEng = p('done', 'look');
  fs.mkdirSync(path.join(d, 'review'), { recursive: true });
  const eng = (o) => fs.writeFileSync(path.join(d, 'review', 'engineering.json'), JSON.stringify({ reviewer: 'head-of-engineering', kind: 'ai', ...o }));
  eng({ findings: [] });
  const noVerdict = p('done', 'look');
  const ENG1 = { id: 'ENG1', severity: 'blocking', area: 'a11y-code', where: 'index.html:12', issue: 'menu button has no name', fix: 'aria-label', status: 'open' };
  eng({ verdict: 'fix', findings: [ENG1, { id: 'ENG2', severity: 'minor', issue: 'unused class', status: 'open' }] });
  const openBlock = p('done', 'look');
  fs.writeFileSync(path.join(d, 'critique.md'), '# Critique\n## Engineering\n- ENG1: aria-label="Buka menu" added, checked in the code.');
  const answered = p('done', 'look');
  eng({ verdict: 'fix', findings: [{ ...ENG1, status: 'fixed' }] });
  fs.writeFileSync(path.join(d, 'critique.md'), '# Critique');
  check('progress wants the engineering review with a verdict before a standard look, and every blocking finding fixed or answered by id',
    noEng.status !== 0 && /engineering\.json/.test(noEng.stderr) && noVerdict.status !== 0 && /verdict/.test(noVerdict.stderr) && openBlock.status !== 0 && /ENG1/.test(openBlock.stderr) && !/ENG2/.test(openBlock.stderr) && !/ENG1/.test(answered.stderr),
    [noEng, noVerdict, openBlock, answered].map((r) => r.stderr).join(' | '));
  const future = new Date(Date.now() + 60000);
  fs.utimesSync(path.join(proj, 'index.html'), future, future);
  const stale = p('done', 'look');
  fs.utimesSync(path.join(proj, 'index.html'), new Date(Date.now() - 600000), new Date(Date.now() - 600000));
  fs.writeFileSync(path.join(d, 'targets.json'), '{"colour":"bold"}');
  fs.writeFileSync(path.join(d, 'inspect', 'fit.json'), JSON.stringify({ rows: [{ dial: 'colour', ok: false }, { dial: 'type', ok: true }], missed: 1 }));
  fs.writeFileSync(path.join(d, 'critique.md'), '# Critique\n## Fit\nWe like it.');
  const vagueFit = p('done', 'look');
  fs.writeFileSync(path.join(d, 'critique.md'), '# Critique\n## Fit\n- colour: the brand book allows two colours only.');
  const looked = p('done', 'look');
  check('progress wants every missed dial explained by name', vagueFit.status !== 0 && /colour/.test(vagueFit.stderr), vagueFit.stderr);
  check('progress wants two AI jurors and a fresh inspection before the look is done', noJury.status !== 0 && /two AI jurors/.test(noJury.stderr) && stale.status !== 0 && /inspect again/.test(stale.stderr) && looked.status === 0, noJury.stderr + stale.stderr + looked.stderr);
}

// guided gates: the user chooses the direction from sketches
{
  const proj = path.join(tmp, 'sketches');
  fs.mkdirSync(proj);
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'create', '--effort', 'standard', '--gates', 'guided');
  const d = path.join(proj, '.design');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF);
  p('approve', 'brief', '--note', 'ok'); p('done', 'brief');
  fs.writeFileSync(path.join(d, 'research.md'), RESEARCH); p('done', 'research');
  fs.writeFileSync(path.join(d, 'strategy.md'), '# S'); p('done', 'strategy');
  fs.writeFileSync(path.join(d, 'roast.md'), ROAST);
  p('approve', 'strategy', '--note', 'ok'); p('done', 'roast');
  fs.mkdirSync(path.join(d, 'directions'));
  fs.writeFileSync(path.join(d, 'targets.json'), '{}');
  p('approve', 'direction', '--note', 'A');
  const noKit = p('done', 'direction');
  check('progress wants a brand kit before a guided direction', noKit.status !== 0 && /brand-kit\.md/.test(noKit.stderr), noKit.stderr);
  fs.writeFileSync(path.join(d, 'brand-kit.md'), BRANDKIT);
  const without = p('done', 'direction');
  for (const x of ['a', 'b']) fs.copyFileSync(path.join(fixtures, 'clean.html'), path.join(d, 'directions', `sketch-${x}.html`));
  const withSketches = p('done', 'direction');
  check('progress wants first-screen sketches before a guided direction', without.status !== 0 && /sketch/.test(without.stderr) && withSketches.status === 0, without.stderr + withSketches.stderr);
}

// admin style variations: the options page, the logged choice or a logged decline (admin/method.md §4)
{
  const proj = path.join(tmp, 'admin-style');
  fs.mkdirSync(proj);
  const p = (...a) => run('progress.mjs', a, proj);
  const ADMIN_BRIEF = BRIEF.replace('- What: test', '- What: admin panel for orders and stock\n- Component library: shadcn/ui (React + Tailwind), default: none agreed; told the user');
  const toDirection = (dir) => {
    const d = path.join(dir, '.design');
    fs.writeFileSync(path.join(d, 'brief.md'), ADMIN_BRIEF);
    const q = (...a) => run('progress.mjs', a, dir);
    q('approve', 'brief', '--note', 'ok'); q('done', 'brief');
    fs.writeFileSync(path.join(d, 'research.md'), RESEARCH); q('done', 'research');
    fs.writeFileSync(path.join(d, 'strategy.md'), '# S'); q('done', 'strategy');
    fs.writeFileSync(path.join(d, 'roast.md'), ROAST);
    q('approve', 'strategy', '--note', 'ok'); q('done', 'roast');
    fs.mkdirSync(path.join(d, 'directions'));
    fs.writeFileSync(path.join(d, 'targets.json'), '{}');
    fs.writeFileSync(path.join(d, 'brand-kit.md'), BRANDKIT);
    q('approve', 'direction', '--note', 'ok');
    return d;
  };
  p('init', '--mode', 'create', '--effort', 'standard', '--gates', 'guided');
  const d = toDirection(proj);
  const none = p('done', 'direction');
  const made = run('adminoptions.mjs', ['--brief', 'Panel admin toko sambal', '--components', 'sidebar,modal,table', '--recommend', 'B', '--why', 'operasional seharian'], proj);
  const page = path.join(d, 'options/admin-options.html');
  const noPick = p('done', 'direction');
  p('log', 'admin-style: B dark-layered (user: Pick B)', '--step', 'direction', '--by', 'user');
  const picked = p('done', 'direction');
  check('progress wants an admin run with guided gates to show the style options and log the choice (the options page stands in for the sketches)',
    none.status !== 0 && /admin\/method\.md/.test(none.stderr) && made.status === 0 && fs.existsSync(page) && noPick.status !== 0 && /no choice is logged/.test(noPick.stderr) && picked.status === 0,
    [none, made, noPick, picked].map((r) => r.stdout + r.stderr).join(' | '));
  const proj2 = path.join(tmp, 'admin-declined');
  fs.mkdirSync(proj2);
  const p2 = (...a) => run('progress.mjs', a, proj2);
  p2('init', '--mode', 'create', '--effort', 'standard', '--gates', 'guided');
  const d2 = toDirection(proj2);
  p2('log', 'admin-variations declined: langsung saja, pakai bawaan', '--step', 'direction', '--by', 'user');
  const noSketch = p2('done', 'direction');
  for (const x of ['a', 'b']) fs.copyFileSync(path.join(fixtures, 'clean.html'), path.join(d2, 'directions', `sketch-${x}.html`));
  const declined = p2('done', 'direction');
  check('progress accepts a logged decline of the admin variations (then the sketches are needed)', noSketch.status !== 0 && /sketch/.test(noSketch.stderr) && declined.status === 0, noSketch.stderr + declined.stderr);
  const html = fs.existsSync(page) ? fs.readFileSync(page, 'utf8') : '';
  const json = fs.existsSync(page.replace(/\.html$/, '.json')) ? JSON.parse(fs.readFileSync(page.replace(/\.html$/, '.json'), 'utf8')) : { options: [] };
  check('adminoptions renders A/B/C with a sidebar, a modal and a table, the references, the reply and shadcn/ui variables',
    ['A', 'B', 'C'].every((l) => html.includes(`data-option="${l}"`)) && (html.match(/class="sb[ "]/g) || []).length === 3 && (html.match(/role="dialog"/g) || []).length === 3 && (html.match(/<table>/g) || []).length === 3 &&
      /sb-003/.test(html) && /md-005/.test(html) && /Pick/.test(html) && /Leave it to the AI/.test(html) && json.recommend === 'B' && json.options.every((o) => o.shadcn['--primary'] && o.shadcn['--radius'] && o.levers.length >= 3 && o.levers.length <= 4),
    html.slice(0, 300));
  const ins = run('inspect.mjs', [page, '--out', path.join(tmp, 'admin-inspect'), '--app', '--quiet'], proj);
  const ir = path.join(tmp, 'admin-inspect/report.json');
  const rep = fs.existsSync(ir) ? JSON.parse(fs.readFileSync(ir, 'utf8')) : { summary: { fail: -1 }, findings: [] };
  check('the admin options page passes inspect without FAIL', ins.status === 0 && rep.summary.fail === 0, ins.stdout + ins.stderr + rep.findings.filter((f) => f.severity === 'FAIL').map((f) => f.rule).join(', '));
  check('the admin options table follows its own rule: the amount column is right-aligned (admin/table.md T10)', /<th scope="col" class="num">Total/.test(html) && !rep.findings.some((f) => f.rule === 'table-numbers-align'), rep.findings.map((f) => f.rule).join(', '));
  const withKit = run('adminoptions.mjs', ['--kit', path.join(fixtures, 'brand/kit.json'), '--out', path.join(tmp, 'admin-kit/opts.html')], proj);
  const kj = fs.existsSync(path.join(tmp, 'admin-kit/opts.json')) ? JSON.parse(fs.readFileSync(path.join(tmp, 'admin-kit/opts.json'), 'utf8')) : { options: [] };
  check('adminoptions lets the brand kit override colours and shape', withKit.status === 0 && kj.kit === 'Dapur Seimbang' && kj.options.length === 3 && kj.options.every((o) => o.tokens.accent === '#E2A13B' && o.tokens.radius.surface === 28 && o.tokens.radius.button === 8),
    withKit.stdout + withKit.stderr + JSON.stringify(kj.options.map((o) => o.tokens.accent)));
  const bad = path.join(tmp, 'bad-directions.json');
  const dirs = JSON.parse(fs.readFileSync(path.join(skill, 'admin/directions.json'), 'utf8'));
  dirs.directions[0].levers = ['surface', 'active', 'primary', 'icons', 'type'];
  fs.writeFileSync(bad, JSON.stringify(dirs));
  const tooMany = run('adminoptions.mjs', ['--directions', bad, '--out', path.join(tmp, 'admin-bad/x.html')], proj);
  const one = run('adminoptions.mjs', ['--only', 'glass-dark', '--out', path.join(tmp, 'admin-bad/y.html')], proj);
  check('adminoptions refuses a direction that changes more than 4 levers, and fewer than two options', tooMany.status === 2 && /3-4 levers/.test(tooMany.stderr) && one.status === 2 && /2-3 directions/.test(one.stderr), tooMany.stderr + one.stderr);
}

// brand mode: board with directions, the kit, the PDF at delivery; brandboard renders and passes inspect
{
  const proj = path.join(tmp, 'brand');
  fs.mkdirSync(proj);
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'brand', '--gates', 'guided');
  const d = path.join(proj, '.design');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF);
  p('approve', 'brief', '--note', 'ok'); p('done', 'brief');
  fs.writeFileSync(path.join(d, 'research.md'), RESEARCH); p('done', 'research');
  fs.writeFileSync(path.join(d, 'strategy.md'), '# S'); p('done', 'strategy');
  fs.writeFileSync(path.join(d, 'roast.md'), ROAST);
  p('approve', 'strategy', '--note', 'ok'); p('done', 'roast');
  p('approve', 'direction', '--note', 'B');
  const noBoard = p('done', 'brand-directions');
  const one = run('brandboard.mjs', [path.join(fixtures, 'brand/kit.json'), '--out', path.join(d, 'brand'), '--no-pdf'], proj);
  const oneDir = p('done', 'brand-directions');
  const two = run('brandboard.mjs', [path.join(fixtures, 'brand/directions.json'), '--out', path.join(d, 'brand')], proj);
  const twoDir = p('done', 'brand-directions');
  check('progress wants a board with at least two brand directions', noBoard.status !== 0 && one.status === 0 && oneDir.status !== 0 && /2-3 brand directions/.test(oneDir.stderr) && two.status === 0 && twoDir.status === 0, noBoard.stderr + one.stderr + oneDir.stderr + two.stderr + twoDir.stderr);
  check('brandboard writes the board and a PDF', fs.existsSync(path.join(d, 'brand/board.html')) && fs.existsSync(path.join(d, 'brand/board.pdf')) && fs.readFileSync(path.join(d, 'brand/board.pdf')).slice(0, 4).toString() === '%PDF', two.stdout + two.stderr);
  const ins = run('inspect.mjs', [path.join(d, 'brand/board.html'), '--out', path.join(tmp, 'board-inspect'), '--quiet'], proj);
  const ir = path.join(tmp, 'board-inspect/report.json');
  const rep = fs.existsSync(ir) ? JSON.parse(fs.readFileSync(ir, 'utf8')) : { summary: { fail: -1 }, findings: [] };
  check('the brand board passes inspect without FAIL', ins.status === 0 && rep.summary.fail === 0, ins.stdout + ins.stderr);
  check('inspect reports a placeholder wordmark as INFO', rep.findings.some((f) => f.rule === 'placeholder-logo' && f.severity === 'INFO'), rep.findings.map((f) => f.rule).join(', '));
  fs.writeFileSync(path.join(d, 'brand-kit.md'), BRANDKIT.replace(/## Tests[\s\S]*/, ''));
  const noTests = p('done', 'kit');
  fs.writeFileSync(path.join(d, 'brand-kit.md'), BRANDKIT);
  const bad = JSON.parse(fs.readFileSync(path.join(fixtures, 'brand/kit.json'), 'utf8'));
  delete bad.wordmark;
  fs.writeFileSync(path.join(d, 'brand-kit.json'), JSON.stringify(bad));
  const badJson = p('done', 'kit');
  fs.copyFileSync(path.join(fixtures, 'brand/kit.json'), path.join(d, 'brand-kit.json'));
  const kit = p('done', 'kit');
  check('progress wants brand-kit.md with its sections and a valid brand-kit.json', noTests.status !== 0 && /Tests/.test(noTests.stderr) && badJson.status !== 0 && /wordmark/.test(badJson.stderr) && kit.status === 0, noTests.stderr + badJson.stderr + kit.stderr);
  const bad2 = run('brandboard.mjs', [path.join(d, 'brand-kit.md')], proj);
  check('brandboard refuses an input that is not a kit', bad2.status !== 0);
  fs.rmSync(path.join(d, 'brand/board.pdf'));
  p('approve', 'final', '--note', 'ok');
  const noPdf = p('done', 'deliver');
  run('brandboard.mjs', [path.join(d, 'brand-kit.json'), '--out', path.join(d, 'brand')], proj);
  const delivered = p('done', 'deliver');
  check('progress wants the board PDF before a brand delivery', noPdf.status !== 0 && /board\.pdf/.test(noPdf.stderr) && delivered.status === 0, noPdf.stderr + delivered.stderr);
}

// materials at the brief, the motion message in the spec, and what the deliver report must carry
{
  const proj = path.join(tmp, 'materials');
  fs.mkdirSync(proj);
  const d = path.join(proj, '.design');
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'create', '--effort', 'quick', '--gates', 'autopilot');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF); // a gate approves something written (progress.mjs approve)
  p('approve', 'brief');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF.replace(/## Materials[\s\S]*?(?=## Product)/, ''));
  const noMat = p('done', 'brief');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF.replace(/\| Product UI.*\n/, ''));
  const noUi = p('done', 'brief');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF.replace('| Product UI | n/a | - |', '| Product UI | none after a follow-up | user: "percayakan ke AI" → realistic mock with sample data (data-sample) |'));
  const okBrief = p('done', 'brief');
  check('progress wants a "## Materials" brief naming photos, product UI and brand assets', noMat.status !== 0 && /## Materials/.test(noMat.stderr) && noUi.status !== 0 && /product UI/.test(noUi.stderr) && okBrief.status === 0, noMat.stderr + noUi.stderr + okBrief.stderr);
  const st = JSON.parse(fs.readFileSync(path.join(d, 'progress.json'), 'utf8'));
  for (const k of ['research', 'strategy', 'roast', 'direction', 'skeleton']) st.steps[k] = { status: 'done' };
  fs.writeFileSync(path.join(d, 'progress.json'), JSON.stringify(st));
  const spec = (motion, council = COUNCIL) => fs.writeFileSync(path.join(d, 'spec.md'), `# Spec\n## Interactions\nnone\n${motion}${council}`);
  spec(MOTION, '');
  const noCouncil = p('done', 'spec');
  spec(MOTION, COUNCIL.replace(/- Creative:.*\n/, ''));
  const noCreative = p('done', 'spec');
  spec(MOTION, COUNCIL.replace('metric weekly subscriptions', 'more orders'));
  const noMetric = p('done', 'spec');
  spec(MOTION, COUNCIL.replace(/budget ≤ 900 KB first load, images ≤ 200 KB, JS ≤ 30 KB/, 'fast enough'));
  const noBudget = p('done', 'spec');
  spec(MOTION);
  check('progress wants the spec\'s "## Council": a line per head, a metric on the Product line, a budget on the Engineering line (rubric/council.md)',
    noCouncil.status !== 0 && /## Council/.test(noCouncil.stderr) && noCreative.status !== 0 && /Creative/.test(noCreative.stderr) && noMetric.status !== 0 && /no metric/.test(noMetric.stderr) && noBudget.status !== 0 && /budget/.test(noBudget.stderr) && p('done', 'spec').status === 0,
    [noCouncil, noCreative, noMetric, noBudget].map((r) => r.stderr).join(' | '));
  spec('');
  const noMotion = p('done', 'spec');
  spec(MOTION.replace(/Message:.*\n/, ''));
  const noMessage = p('done', 'spec');
  spec(MOTION.replace(/Entrance:.*\n/, ''));
  const noEntrance = p('done', 'spec');
  spec(MOTION.replace(/Signature motion:.*\n/, ''));
  const noSignature = p('done', 'spec');
  spec(MOTION.replace(/Message:.*\nSignature motion:.*\n/, 'Message: none found\n'));
  const noOffer = p('done', 'spec');
  spec(MOTION.replace(/Message:.*\nSignature motion:.*\n/, 'Message: none found. Offered to the user: the menu card turning into the packed box, needs a real box photo\n'));
  const offered = p('done', 'spec');
  check('progress refuses a motion spec without Message, Entrance or a signature motion, and "none found" without an offer', [noMotion, noMessage, noEntrance, noSignature, noOffer].every((r) => r.status !== 0) && /Message:/.test(noMessage.stderr) && /Entrance:/.test(noEntrance.stderr) && /Signature motion/.test(noSignature.stderr) && /Offered to the user/.test(noOffer.stderr) && offered.status === 0, [noMotion, noMessage, noEntrance, noSignature, noOffer, offered].map((r) => r.stderr).join(' | '));
  const st2 = JSON.parse(fs.readFileSync(path.join(d, 'progress.json'), 'utf8'));
  for (const k of ['copy', 'build', 'reason', 'gate', 'look']) st2.steps[k] = { status: 'done' };
  fs.writeFileSync(path.join(d, 'progress.json'), JSON.stringify(st2));
  p('approve', 'final');
  const noReport = p('done', 'deliver');
  fs.writeFileSync(path.join(d, 'deliver.md'), '# Deliver\n## How to make it better\n1. Send real photographs of the kitchen.\n');
  const noMotionOffer = p('done', 'deliver');
  fs.appendFileSync(path.join(d, 'deliver.md'), '2. Motion: the menu card turns into the lunch box (needs a real photograph of the box).\n');
  const noShots = p('done', 'deliver');
  fs.appendFileSync(path.join(d, 'deliver.md'), '## Pictures\nDrawn and dummy pictures; shot list: kitchen at 10am, the box packed.\n');
  const noSampleUi = p('done', 'deliver');
  fs.appendFileSync(path.join(d, 'deliver.md'), '## Sample UI\nThe order screen is a mock with sample data (data-sample): send a screenshot to replace it.\n');
  // The design rationale (rules/rationale.md): the section, then three decisions that each name a trade-off.
  const noRationale = p('done', 'deliver');
  fs.appendFileSync(path.join(d, 'deliver.md'), '## Design rationale\n| Decision | UX reason | Trade-off / when not | Source |\n| --- | --- | --- | --- |\n| Price in the first screen | Buyers ask the price first | Wrong when the price is per project | R2 |\n| Real kitchen photographs | Proof the visitor can see | Needs a photo session | R1 |\n- **One main button**: the one action that pays (strategy)\n');
  const twoEntries = p('done', 'deliver');
  fs.appendFileSync(path.join(d, 'deliver.md'), '- **Numbers right-aligned in the table**: units line up, easy to compare · Trade-off: order numbers stay left-aligned · Source: admin/table.md T10\n');
  const noCost = p('done', 'deliver');
  fs.appendFileSync(path.join(d, 'deliver.md'), '## Cost\nWe kept it cheap.\n');
  const vagueCost = p('done', 'deliver');
  fs.appendFileSync(path.join(d, 'deliver.md'), 'cost.mjs: main session 214k, 2 subagents 251k, about $3.10.\n');
  const delivered = p('done', 'deliver');
  check('progress wants a "## Cost" section in deliver.md with measured tokens or the reason it was not measured',
    noCost.status !== 0 && /## Cost/.test(noCost.stderr) && vagueCost.status !== 0 && /no number/.test(vagueCost.stderr) && delivered.status === 0,
    [noCost, vagueCost, delivered].map((r) => r.stderr).join(' | '));
  check('progress wants deliver.md with the motion offer, the shot list for dummy pictures and the sample UI', [noReport, noMotionOffer, noShots, noSampleUi].every((r) => r.status !== 0) && /deliver\.md/.test(noReport.stderr) && /signature motion/.test(noMotionOffer.stderr) && /shot list/.test(noShots.stderr) && /sample UI/.test(noSampleUi.stderr) && delivered.status === 0, [noReport, noMotionOffer, noShots, noSampleUi, delivered].map((r) => r.stderr).join(' | '));
  check('progress wants "## Design rationale" in deliver.md with at least three key decisions, each with its reason and trade-off (rules/rationale.md)',
    noRationale.status !== 0 && /Design rationale/.test(noRationale.stderr) && twoEntries.status !== 0 && /has 2 decision/.test(twoEntries.stderr) && delivered.status === 0,
    [noRationale, twoEntries, delivered].map((r) => r.stderr).join(' | '));
  const clean = path.join(tmp, 'clean', 'report.json');
  const rep = fs.existsSync(clean) ? JSON.parse(fs.readFileSync(clean, 'utf8')) : { findings: [] };
  check('inspect reports data-sample elements as INFO sample-ui', rep.findings.some((f) => f.rule === 'sample-ui' && f.severity === 'INFO'), rep.findings.map((f) => f.rule).join(', '));
}

// data tables (admin/table.md): each measured rule fires on the broken table and stays quiet on the good one
{
  const rules = ['table-numbers-align', 'table-checkbox-align', 'table-checkbox-target', 'table-truncation', 'table-sticky-columns', 'table-bulk-actions'];
  const report = (name, file) => {
    run('inspect.mjs', [path.join(fixtures, file), '--out', path.join(tmp, name), '--quiet']);
    const f = path.join(tmp, name, 'report.json');
    return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : { findings: [] };
  };
  const bad = report('table-bad', 'table.html');
  const good = report('table-good', 'table-good.html');
  const find = (rep, rule) => rep.findings.find((f) => f.rule === rule);
  for (const rule of rules) check(`inspect reports ${rule} on a data table that breaks it`, !!find(bad, rule), bad.findings.map((f) => f.rule).join(', '));
  const nums = JSON.stringify((find(bad, 'table-numbers-align') || {}).sample || []);
  check('table-numbers-align flags amounts and counts (also in an ARIA table) but not SKUs or dates', /Stok/.test(nums) && /Harga/.test(nums) && /Jumlah/.test(nums) && !/SKU|Dibuat/.test(nums), nums);
  check('table-checkbox-target is a WARN off the phone (the phone has the tap-target FAIL), table-sticky-columns is INFO',
    (find(bad, 'table-checkbox-target') || {}).severity === 'WARN' && !(find(bad, 'table-checkbox-target') || { where: ['mobile'] }).where.includes('mobile') && (find(bad, 'table-sticky-columns') || {}).severity === 'INFO',
    JSON.stringify([find(bad, 'table-checkbox-target'), find(bad, 'table-sticky-columns')]));
  check('the data table done to the rules passes: right-aligned numbers, aligned 24px checkboxes, readable cut values, a bulk bar, sticky columns',
    !good.findings.some((f) => rules.includes(f.rule) || f.rule === 'table-bulk-unmeasured' || f.severity === 'FAIL'), good.findings.map((f) => `${f.severity} ${f.rule}`).join(', '));
  check('sticky table cells are not fixed covers, and a checkbox label counts toward its tap target',
    !good.findings.some((f) => ['fixed-cover', 'tap-target', 'text-at-edge'].includes(f.rule)), good.findings.map((f) => f.rule).join(', '));
}

// the Head of Product's part of the brief (rubric/council.md): vision, outcome, metric, scope
{
  const proj = path.join(tmp, 'product');
  fs.mkdirSync(proj);
  const d = path.join(proj, '.design');
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'create', '--effort', 'quick', '--gates', 'autopilot');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF); // a gate approves something written (progress.mjs approve)
  p('approve', 'brief');
  const brief = (product) => fs.writeFileSync(path.join(d, 'brief.md'), BRIEF.replace(/## Product[\s\S]*/, product));
  brief('');
  const none = p('done', 'brief');
  brief('- Product: vision: office lunch, ready; outcome: no queue at noon; scope: in landing / out app');
  const noMetric = p('done', 'brief');
  brief('- Product: vision: office lunch, ready; outcome: no queue at noon; metric: weekly subscriptions (AI proposal); scope: in landing / out app; patterns: n/a');
  const line = p('done', 'brief');
  check('progress wants the brief\'s Product part (vision, outcome, metric, scope) as a section or one line',
    none.status !== 0 && /## Product/.test(none.stderr) && noMetric.status !== 0 && /metric/.test(noMetric.stderr) && line.status === 0,
    [none, noMetric, line].map((r) => r.stderr).join(' | '));
}

// an admin request names its component library; the shadcn/ui default is logged (rules/stack.md)
{
  const proj = path.join(tmp, 'stack');
  fs.mkdirSync(proj);
  const d = path.join(proj, '.design');
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'create', '--effort', 'quick', '--gates', 'autopilot');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF); // a gate approves something written (progress.mjs approve)
  p('approve', 'brief');
  const brief = (what, lib) => fs.writeFileSync(path.join(d, 'brief.md'), BRIEF.replace('- What: test', `- What: ${what}${lib ? `\n- Component library: ${lib}` : ''}`));
  brief('landing page for an analytics dashboard product');
  const page = p('done', 'brief');
  p('back', 'brief', '--reason', 'test');
  p('approve', 'brief');
  brief('admin panel for orders and stock');
  const noLib = p('done', 'brief');
  brief('admin panel for orders and stock', 'MUI because it looks nice');
  const unagreed = p('done', 'brief');
  brief('admin panel for orders and stock', 'shadcn/ui (React + Tailwind), default: none agreed; told the user');
  const dflt = p('done', 'brief');
  const logged = fs.readFileSync(path.join(d, 'decisions.log'), 'utf8');
  p('back', 'brief', '--reason', 'user chose MUI');
  p('approve', 'brief');
  brief('panel admin pesanan', 'MUI (the user\'s design system, agreed 2026-11-07)');
  const agreed = p('done', 'brief');
  check('progress wants an admin brief to name its component library, shadcn/ui unless the user agreed another, and logs the default',
    page.status === 0 && noLib.status !== 0 && /Component library/.test(noLib.stderr) && unagreed.status !== 0 && /agreement/.test(unagreed.stderr) && dflt.status === 0 && /component-library default: shadcn\/ui/.test(logged) && agreed.status === 0,
    [page, noLib, unagreed, dflt, agreed].map((r) => r.stderr).join(' | '));
}

// photos: credits and a clear refusal without a search
{
  const proj = path.join(tmp, 'photos');
  fs.mkdirSync(proj);
  const none = run('photos.mjs', ['credits'], proj);
  const get = run('photos.mjs', ['get', 'unsplash:abc'], proj);
  check('photos keeps credits and refuses a download it has not searched', /No photographs recorded/.test(none.stdout) && get.status === 2 && /search first/.test(get.stderr), none.stdout + get.stderr);
}

// photos: a pasted Unsplash link, parsed and credited; fetch is mocked, no network
{
  const { parseUnsplashLink, linkCredit } = await import(path.join(here, 'lib/unsplash-link.mjs'));
  const img = parseUnsplashLink('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?ixlib=rb-4.0.3&w=800');
  const pg = parseUnsplashLink('https://unsplash.com/photos/a-close-up-of-a-flower-W9dLVt7Y0FU?utm_source=x');
  const old = parseUnsplashLink('https://unsplash.com/photos/W9dLVt7Y0FU');
  const loc = parseUnsplashLink('https://unsplash.com/de/fotos/eine-blume-W9dLVt7Y0FU');
  check('photos parses image links, photo pages (new, old, localised) and refuses Unsplash+ and other sites',
    img.kind === 'image' && img.key === 'photo-1500530855697-b586d89ba3ee' && pg.kind === 'page' && pg.id === 'W9dLVt7Y0FU' && old.id === 'W9dLVt7Y0FU' && loc.id === 'W9dLVt7Y0FU' &&
      parseUnsplashLink('https://plus.unsplash.com/premium_photo-1').kind === 'plus' && parseUnsplashLink('https://example.com/photos/x') === null && parseUnsplashLink('not a link') === null,
    JSON.stringify([img, pg, old, loc]));
  const unknown = linkCredit({ ref: 'unsplash-img:photo-1', file: 'a.jpg', imageUrl: 'https://images.unsplash.com/photo-1' });
  const known = linkCredit({ ref: 'unsplash:W9dLVt7Y0FU', file: 'b.jpg', imageUrl: 'https://images.unsplash.com/photo-2', pageUrl: 'https://unsplash.com/photos/W9dLVt7Y0FU', creator: 'Rina Putri' });
  check('photos records "photographer unknown" for an image link and the name when it is given',
    unknown.creator === 'unknown' && unknown.creatorKnown === false && /unknown/.test(unknown.credit) && /--by/.test(unknown.note) && known.credit === 'Photo by Rina Putri on Unsplash' && !known.note,
    JSON.stringify([unknown, known]));
  // The CLI with fetch replaced: images answer a tiny JPEG, a photo page answers HTML (or a bot wall).
  const mock = path.join(tmp, 'fetch-mock.mjs');
  fs.writeFileSync(mock, `globalThis.fetch = async (u) => {
  u = String(u);
  if (u.startsWith('https://images.unsplash.com/')) return new Response(new Uint8Array([255, 216, 255, 224, 0, 16]), { headers: { 'content-type': 'image/jpeg' } });
  throw new Error('unexpected fetch ' + u);
};\n`);
  const proj = path.join(tmp, 'photos-link');
  fs.mkdirSync(proj);
  const cli = (env, ...a) => spawnSync(process.execPath, ['--import', mock, path.join(here, 'photos.mjs'), ...a], { cwd: proj, encoding: 'utf8', env: { ...process.env, UNSPLASH_ACCESS_KEY: '', ...env } });
  const a = cli({}, 'get', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800');
  const b = cli({}, 'get', 'https://images.unsplash.com/photo-2?w=800', '--by', 'Rina Putri', '--page', 'https://unsplash.com/photos/a-flower-W9dLVt7Y0FU');
  const c = cli({}, 'get', 'https://unsplash.com/photos/a-flower-W9dLVt7Y0FU');
  const credits = fs.existsSync(path.join(proj, '.design/photos/credits.json')) ? JSON.parse(fs.readFileSync(path.join(proj, '.design/photos/credits.json'), 'utf8')) : [];
  check('photos downloads a pasted image link without a key and writes its credit; a photo page without a key asks for the image address (never scraped)',
    a.status === 0 && b.status === 0 && credits.length === 2 && credits.some((x) => x.creator === 'unknown' && x.note) && credits.some((x) => x.credit === 'Photo by Rina Putri on Unsplash') &&
      c.status === 1 && /Copy image address/.test(c.stderr),
    [a, b, c].map((r) => r.stdout + r.stderr).join(' | '));
}

// pictures that stand in: stock providers, the free generator, designed placeholders (rules/illustration.md)
{
  const stock = await import(path.join(here, 'lib/stock.mjs'));
  const px = stock.mapPexels({ photos: [{ id: 7, width: 4000, height: 3000, url: 'https://www.pexels.com/photo/x-7/', photographer: 'Ana', photographer_url: 'https://www.pexels.com/@ana', alt: 'Yoga mat', src: { original: 'https://images.pexels.com/photos/7/o.jpeg', large2x: 'https://images.pexels.com/photos/7/l.jpeg', medium: 'https://images.pexels.com/photos/7/m.jpeg' } }, { id: 8, src: {} }] });
  const pb = stock.mapPixabay({ hits: [{ id: 9, pageURL: 'https://pixabay.com/photos/x-9/', tags: 'yoga, mat', webformatURL: 'https://pixabay.com/get/w.jpg', largeImageURL: 'https://pixabay.com/get/l.jpg', imageWidth: 3000, imageHeight: 2000, user: 'Budi', user_id: 42 }] });
  check('stock: Pexels and Pixabay answers become photo records with their credit',
    px.length === 1 && px[0].ref === 'pexels:7' && px[0].full.endsWith('l.jpeg') && px[0].license === 'Pexels License' && stock.creditLine(px[0]) === 'Photo by Ana on Pexels'
    && pb.length === 1 && pb[0].ref === 'pixabay:9' && pb[0].full.endsWith('l.jpg') && stock.creditLine(pb[0]) === 'Image by Budi from Pixabay',
    JSON.stringify([px, pb]));
  check('stock: keyed providers run first, the open ones always',
    stock.defaultProviders({}).join() === 'openverse,commons' && stock.defaultProviders({ PEXELS_API_KEY: 'k', UNSPLASH_ACCESS_KEY: 'k' }).join() === 'unsplash,pexels,openverse,commons');
  const gu = stock.generateUrl('rolled yoga mat, morning light', { width: 800, height: 600, seed: 4 });
  check('stock: the generator address carries the prompt, size and seed; the free limit gives a wait',
    gu.startsWith('https://image.pollinations.ai/prompt/rolled%20yoga%20mat') && /width=800/.test(gu) && /seed=4/.test(gu)
    && stock.retryAfterSeconds(402, null, '{"message":"Free limit reached. Retry after 6s"}') === 7 && stock.retryAfterSeconds(429, '30', '') === 30 && stock.retryAfterSeconds(500, null, '') === 0,
    gu);

  const { placeholderSvg, SHOTS, paletteFrom } = await import(path.join(here, 'placeholder.mjs'));
  const kit = JSON.parse(fs.readFileSync(path.join(fixtures, 'brand/kit.json'), 'utf8'));
  const all = SHOTS.map((shot, i) => placeholderSvg({ shot, label: 'trainer rolling out the mat & towel', ratio: '4:5', shape: ['rect', 'round', 'arch'][i % 3], seed: i + 1, colors: { kit } }));
  const pal = paletteFrom({ kit });
  check('placeholder: every shot is a labelled SVG in the kit\'s colours, marked data-placeholder-image',
    all.length === 8 && all.every((svg, i) => svg.startsWith('<svg') && svg.includes(`data-placeholder-image="${SHOTS[i]}"`) && /aria-label="Photo placeholder: trainer rolling out the mat &amp; towel"/.test(svg) && svg.includes(pal.field) && svg.includes('viewBox="0 0 1200 1500"'))
    && new Set(all).size === 8 && !all.join('').includes('NaN'),
    all[0].slice(0, 300));
  const bad = run('placeholder.mjs', ['--shot', 'unicorn']);
  const sheet = run('placeholder.mjs', ['sheet', '--out', path.join(tmp, 'ph/sheet.html')]);
  const one = run('placeholder.mjs', ['--shot', 'food', '--label', 'nasi kotak di meja kantor', '--ratio', '1:1', '--out', path.join(tmp, 'ph/food.svg')]);
  check('placeholder: the command writes a frame and a sheet, and refuses an unknown shot',
    bad.status === 2 && /Unknown shot/.test(bad.stderr) && sheet.status === 0 && fs.existsSync(path.join(tmp, 'ph/sheet.html')) && one.status === 0 && /nasi kotak/.test(fs.readFileSync(path.join(tmp, 'ph/food.svg'), 'utf8')),
    bad.stderr + sheet.stderr + one.stderr);

  const out = path.join(tmp, 'pictures');
  const r = run('inspect.mjs', [path.join(fixtures, 'pictures.html'), '--out', out, '--quiet']);
  const rep = fs.existsSync(path.join(out, 'report.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8')) : { summary: { fail: -1 }, findings: [] };
  const info = (rule) => rep.findings.find((f) => f.rule === rule && f.severity === 'INFO');
  check('inspect reports designed placeholders and AI-generated drafts as INFO, with no FAIL',
    rep.summary.fail === 0 && info('placeholder-image') && /1 designed placeholder/.test(info('placeholder-image').message) && info('generated-image'),
    r.stdout + r.stderr + rep.findings.map((f) => `${f.severity} ${f.rule}`).join(', '));

  const proj = path.join(tmp, 'ai-pictures');
  fs.mkdirSync(proj);
  const d = path.join(proj, '.design');
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'create', '--effort', 'quick', '--gates', 'autopilot');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF.replace(/\| Photos \|[^\n]*\n/, '| Photos | none | AI-generated draft pictures (photos.mjs generate), user told at the start; shot list at delivery |\n'));
  const st = JSON.parse(fs.readFileSync(path.join(d, 'progress.json'), 'utf8'));
  for (const k of Object.keys(st.steps)) if (k !== 'deliver' && k !== 'learn') st.steps[k] = { status: 'done' };
  fs.writeFileSync(path.join(d, 'progress.json'), JSON.stringify(st));
  p('approve', 'final');
  fs.writeFileSync(path.join(d, 'deliver.md'), '# Deliver\n## Supaya lebih bagus\n1. Kirim foto studio asli.\n## Pictures\nShot list: studio at 06.30, the mats rolled.\n## Alasan desain\n- **Harga di layar pertama**: pembeli bertanya harga dulu · Trade-off: kurang cocok bila harga per proyek\n- **Satu aksi**: tidak membagi perhatian · Trade-off: pengunjung yang belum siap tidak punya langkah kecil\n- **Jam di judul**: menjawab "kapan" · Trade-off: jadwal berubah berarti judul berubah\n');
  const noAi = p('done', 'deliver');
  fs.appendFileSync(path.join(d, 'deliver.md'), '## Gambar AI\nDua gambar adalah draf buatan AI (data-generated); ganti sebelum tayang.\n## Biaya\nTidak terukur: tidak ada transkrip.\n');
  const withAi = p('done', 'deliver');
  check('progress wants the deliver report to name AI-generated draft pictures when the brief planned them (Indonesian headings of earlier runs still count)',
    noAi.status !== 0 && /AI-generated draft pictures/.test(noAi.stderr) && withAi.status === 0, noAi.stderr + ' | ' + withAi.stderr);
}

// motion recipes: kept, tested and used (motion/functions.md → Recipes); the fast read of a reference
{
  const out = path.join(tmp, 'motion');
  const r = run('inspect.mjs', [path.join(skill, 'motion', 'index.html'), '--out', out, '--quiet', '--allow', 'system-font-only']);
  const rep = fs.existsSync(path.join(out, 'report.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8')) : null;
  const all = rep ? [...Object.values(rep.viewports).flatMap((v) => v.findings), ...rep.checks.reducedMotion.findings].filter((f) => f.severity !== 'INFO') : [{ rule: 'no report' }];
  check('the motion recipes demo passes the inspector with no findings at three widths and under reduced motion', r.status === 0 && all.length === 0, all.map((f) => f.rule).join(', '));

  const recipes = JSON.parse(fs.readFileSync(path.join(skill, 'motion', 'recipes.json'), 'utf8')).recipes;
  const html = fs.readFileSync(path.join(skill, 'motion', 'index.html'), 'utf8');
  const kitNames = JSON.parse(fs.readFileSync(path.join(skill, 'kit', 'sections.json'), 'utf8')).sections.map((x) => x.name);
  const fields = ['id', 'name', 'function', 'shows', 'carries', 'not_when', 'trigger', 'timing', 'technique', 'reduced', 'cost', 'seen_in'];
  const incomplete = recipes.filter((x) => fields.some((f) => !x[f] || (f === 'seen_in' && !x.seen_in.every((s) => /^ref-\d{4}$/.test(s.ref) && s.measured))));
  const unbuilt = recipes.filter((x) => (x.kit ? !kitNames.includes(x.kit) : !html.includes(`<!-- motion:${x.id} -->`)));
  check('every motion recipe says what it shows, carries, when not, its timing, reduced version and where it was seen, and is built (in the demo or the kit)',
    recipes.length >= 10 && !incomplete.length && !unbuilt.length, `incomplete: ${incomplete.map((x) => x.id)}; unbuilt: ${unbuilt.map((x) => x.id)}`);

  const list = run('motion.mjs', ['list']);
  const find = run('motion.mjs', ['find', 'product', '--ref', 'ref-0021']);
  const get = run('motion.mjs', ['get', 'protagonist-travel', 'swap-reveal', '--out', path.join(tmp, 'motion-get')]);
  const bad = run('motion.mjs', ['get', 'wobble']);
  const got = (f) => (fs.existsSync(path.join(tmp, 'motion-get', f)) ? fs.readFileSync(path.join(tmp, 'motion-get', f), 'utf8') : '');
  check('motion.mjs lists, finds by words or reference, and gives a recipe with tokens, base and the core script',
    list.status === 0 && recipes.every((x) => list.stdout.includes(x.id)) && find.status === 0 && find.stdout.startsWith('protagonist-travel')
    && get.status === 0 && got('motion.html').includes('m-travel') && got('motion.css').includes('motion:tokens') && got('motion.css').includes('motion:protagonist-travel') && !got('motion.css').includes('motion:scatter-land')
    && got('motion.js').includes('motion:core') && /kit\.mjs get reveal-cards/.test(get.stderr) && bad.status === 2,
    list.stderr + find.stdout.slice(0, 200) + get.stderr + bad.stderr);

  const proj = path.join(tmp, 'motion-spec');
  fs.mkdirSync(proj);
  const d = path.join(proj, '.design');
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'create', '--effort', 'quick', '--gates', 'autopilot');
  const st = JSON.parse(fs.readFileSync(path.join(d, 'progress.json'), 'utf8'));
  for (const k of ['brief', 'research', 'strategy', 'roast', 'direction', 'skeleton']) st.steps[k] = { status: 'done' };
  fs.writeFileSync(path.join(d, 'progress.json'), JSON.stringify(st));
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF);
  const spec = (motion) => fs.writeFileSync(path.join(d, 'spec.md'), `# Spec\n## Interactions\nnone\n${motion}${COUNCIL}`);
  spec(MOTION.replace(/Recipes:.*\n/, ''));
  const none = p('done', 'spec');
  spec(MOTION.replace(/Recipes:.*\n/, 'Recipes: staged-entrance, wobble\n'));
  const unknown = p('done', 'spec');
  spec(MOTION.replace(/Recipes:.*\n/, 'Recipes: custom: the menu card folds into the lunch box; no recipe folds paper\n'));
  const custom = p('done', 'spec');
  check('progress wants the motion spec\'s "Recipes:" line: known recipe ids, or "custom:" with a reason',
    none.status !== 0 && /Recipes:/.test(none.stderr) && unknown.status !== 0 && /unknown recipe\(s\) wobble/.test(unknown.stderr) && custom.status === 0,
    [none, unknown, custom].map((x) => x.stderr).join(' | '));

  const rd = path.join(tmp, 'read');
  const t0 = Date.now();
  const read = run('read.mjs', [path.join(skill, 'motion', 'index.html'), '--out', rd, '--budget', '60', '--frames', '8']);
  const rj = fs.existsSync(path.join(rd, 'read.json')) ? JSON.parse(fs.readFileSync(path.join(rd, 'read.json'), 'utf8')) : { motion: {}, scroll: [], load: [] };
  // A step that starts or ends inside the pinned stretch shows the stage as moving slower than the page.
  const sawPinned = rj.scroll.some((x) => [x.pinned, x.slower].some((k) => k && k.examples.some((e) => /m-travel/.test(e))));
  const sawSideways = rj.scroll.some((x) => x.sideways && x.sideways.examples.some((e) => /m-bigtype-word/.test(e)));
  check('read.mjs reads a page inside its budget and says how it moves: running animations, a pinned stage, sideways type, the phone screen',
    read.status === 0 && Date.now() - t0 < 70000 && (rj.motion.keyframes || []).includes('m-rise') && (rj.motion.running || []).some((a) => a.name === 'm-rise' && a.durationMs === 600)
    && (rj.motion.sticky || []).length === 1 && sawPinned && sawSideways && rj.phone && fs.existsSync(path.join(rd, 'read-sheet.png')) && /How it moves/.test(fs.readFileSync(path.join(rd, 'read.md'), 'utf8')),
    read.stdout + read.stderr + JSON.stringify(rj.scroll).slice(0, 400));

  const { recipesForRef } = await import(path.join(here, 'motion.mjs'));
  const index = JSON.parse(fs.readFileSync(path.join(skill, 'library', 'index.json'), 'utf8'));
  const mana = index.entries.find((e) => e.id === 'ref-0021');
  check('the library keeps each reference\'s motion as recipes that can be built',
    recipesForRef('ref-0021').includes('protagonist-travel') && recipesForRef('ref-0013-product').includes('frame-grow') && !!mana && mana.motion.recipes.includes('protagonist-travel'),
    JSON.stringify(mana && mana.motion));
}

// the floor: what every delivered page has (rules/floor.md)
{
  const { visitorFacts, judge, FLOORS } = await import(path.join(here, 'floor.mjs'));
  const facts = visitorFacts(BRIEF);
  const withIds = visitorFacts('## Fakta pengunjung\n| Fakta | Nilai | Di halaman |\n| --- | --- | --- |\n| Jam buka (hours) | 08.00-17.00 | hero |\n| Parkir | tidak ada | - |\n');
  check('floor: the brief\'s visitor facts are read with their ids, and "n/a" facts are not required',
    facts.length === 6 && facts[0].id === 'hours' && facts.every((f) => f.needed) && withIds[0].id === 'hours' && withIds[1].id === 'parkir' && withIds[1].needed === false && visitorFacts('# Brief') === null,
    JSON.stringify([facts, withIds]));
  const briefPath = path.join(tmp, 'floor-brief.md');
  fs.writeFileSync(briefPath, '# Brief\n## Visitor facts\n| Fact | Value | On the page |\n| --- | --- | --- |\n| Hours | 06.30 | hero |\n| Price | Rp 120.000 | price |\n| Facilities | mats | facilities |\n| Address | Jl. Contoh [SAMPLE] | place |\n| Parking | motorbikes | place |\n| Contact | WhatsApp [SAMPLE] | place |\n| Payment | n/a: not decided | - |\n');
  const good = run('floor.mjs', [path.join(fixtures, 'floor-good.html'), '--brief', briefPath, '--out', path.join(tmp, 'floor-good.json')]);
  const gr = fs.existsSync(path.join(tmp, 'floor-good.json')) ? JSON.parse(fs.readFileSync(path.join(tmp, 'floor-good.json'), 'utf8')) : { rows: [], missed: -1 };
  check('floor: a page with sections, facts, interactions, shapes, a changing and composed layout, brand marks and pictures meets all eight measures',
    good.status === 0 && gr.missed === 0 && gr.rows.length === 8, good.stdout + good.stderr);
  const thin = run('floor.mjs', [path.join(fixtures, 'clean.html'), '--brief', briefPath, '--out', path.join(tmp, 'floor-thin.json')]);
  const tr = fs.existsSync(path.join(tmp, 'floor-thin.json')) ? JSON.parse(fs.readFileSync(path.join(tmp, 'floor-thin.json'), 'utf8')) : { rows: [] };
  const miss = (id) => tr.rows.some((r) => r.id === id && !r.ok);
  check('floor: a thin page misses content, facts, shape and brand, and each miss says how to fix it',
    thin.status === 1 && ['content', 'facts', 'shape', 'brand'].every(miss) && tr.rows.filter((r) => !r.ok).every((r) => r.fix && r.source), thin.stdout.slice(0, 600));
  const base = { words: 400, navLinks: 4, hasNav: true, hasFooter: true, footerWords: 20, kinds: ['scroll'], facts: [], height: 5000,
    sections: Array.from({ length: 8 }, () => ({ cues: [], pictures: 0, layout: '1col·left·text', brand: [] })) };
  const j = judge(base, { facts: [] });
  const ids = j.rows.filter((r) => !r.ok).map((r) => r.id).join();
  const typeOnly = judge(base, { facts: [], type: 'type' });
  check('floor: scroll motion alone is not interaction, eight identical flat sections miss shape, layout, composition, brand and pictures; a type-only page skips pictures; the layout and brand dials move their floors',
    ids === 'facts,interaction,shape,layout,composition,brand,pictures' && !typeOnly.rows.some((r) => r.id === 'pictures') && FLOORS.sections === 7
    && !judge(base, { facts: [], layout: 'grid' }).rows.some((r) => r.id === 'composition')
    && judge({ ...base, sections: base.sections.map((x, i) => ({ ...x, composed: i < 4 ? ['overlap'] : [], brand: i < 4 ? ['arch'] : [] })) }, { facts: [], layout: 'composed', brand: 'basic' }).rows.filter((r) => ['composition', 'brand'].includes(r.id)).every((r) => r.ok)
    && judge({ ...base, sections: base.sections.map((x, i) => ({ ...x, composed: i < 4 ? ['overlap'] : [], brand: i < 4 ? ['arch'] : [] })) }, { facts: [], layout: 'wild', brand: 'strong' }).rows.filter((r) => ['composition', 'brand'].includes(r.id)).every((r) => !r.ok), ids);

  const proj = path.join(tmp, 'floor-brief');
  fs.mkdirSync(proj);
  const d = path.join(proj, '.design');
  const p = (...a) => run('progress.mjs', a, proj);
  p('init', '--mode', 'create', '--effort', 'quick', '--gates', 'autopilot');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF); // a gate approves something written (progress.mjs approve)
  p('approve', 'brief');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF.replace(/## Visitor facts[\s\S]*?(?=## Materials)/, ''));
  const noFacts = p('done', 'brief');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF.replace(/\| Payment \|[^\n]*\n/, ''));
  const fewFacts = p('done', 'brief');
  fs.writeFileSync(path.join(d, 'brief.md'), BRIEF);
  const okFacts = p('done', 'brief');
  check('progress wants a "## Visitor facts" table with at least six facts in the brief',
    noFacts.status !== 0 && /Visitor facts/.test(noFacts.stderr) && fewFacts.status !== 0 && /lists 5 fact/.test(fewFacts.stderr) && okFacts.status === 0, [noFacts, fewFacts, okFacts].map((x) => x.stderr).join(' | '));
  // The gate (create, site, redesign): the floor measure, fresh, and every miss fixed or answered with a real reason.
  const st = JSON.parse(fs.readFileSync(path.join(d, 'progress.json'), 'utf8'));
  for (const k of Object.keys(st.steps)) if (!['gate', 'look', 'deliver', 'learn'].includes(k)) st.steps[k] = { status: 'done' };
  fs.writeFileSync(path.join(d, 'progress.json'), JSON.stringify(st));
  fs.copyFileSync(path.join(fixtures, 'clean.html'), path.join(proj, 'index.html'));
  run('inspect.mjs', [path.join(proj, 'index.html'), '--out', path.join(d, 'inspect'), '--quiet'], proj);
  const noFloor = p('done', 'gate');
  const floorRun = run('floor.mjs', [path.join(proj, 'index.html')], proj);
  const flr = fs.existsSync(path.join(d, 'inspect/floor.json')) ? JSON.parse(fs.readFileSync(path.join(d, 'inspect/floor.json'), 'utf8')) : { rows: [] };
  const missedIds = flr.rows.filter((r) => !r.ok).map((r) => r.id);
  const floorSilent = p('done', 'gate');
  fs.writeFileSync(path.join(d, 'floor.md'), missedIds.map((id) => `- ${id}: quick effort`).join('\n'));
  const floorThin = p('done', 'gate');
  fs.writeFileSync(path.join(d, 'floor.md'), missedIds.map((id) => `- ${id}: this fixture is a small test page; the owner accepted it for the selftest on 2026-11-16`).join('\n'));
  const floorAnswered = p('done', 'gate');
  check('progress wants the floor measure at the gate, and a real reason for every miss',
    noFloor.status !== 0 && /floor\.mjs/.test(noFloor.stderr) && floorRun.status === 1 && missedIds.length >= 3 && floorSilent.status !== 0 && /under the floor/.test(floorSilent.stderr) && floorThin.status !== 0 && floorAnswered.status === 0,
    [noFloor.stderr, floorRun.stdout.slice(0, 200), floorSilent.stderr, floorThin.stderr, floorAnswered.stderr].join(' | '));
}

// draw
{
  const a = run('draw.mjs', ['--sector', 'health', '--seed', '7']);
  const b = run('draw.mjs', ['--sector', 'health', '--seed', '7']);
  check('draw deals three directions', a.status === 0 && (a.stdout.match(/^[ABC]\. /gm) || []).length === 3, a.stdout + a.stderr);
  check('draw is reproducible from its seed', a.stdout === b.stdout);
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log(failed ? `\n${failed} check(s) failed.` : '\nAll checks passed.');
process.exit(failed ? 1 : 0);
