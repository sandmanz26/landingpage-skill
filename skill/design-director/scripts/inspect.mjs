#!/usr/bin/env node
// Opens a page in a real browser at three widths, measures it, saves screenshots
// and writes .design/inspect/report.json. Exit code 1 when anything FAILs.
//
//   node inspect.mjs <url | index.html | folder> [--out .design/inspect]
//        [--rules extra-rules.json] [--allow rule1,rule2] [--app] [--quiet]
//
// It also measures speed on an emulated phone on slow 4G (lib/speed.mjs; `--allow speed` skips it).
//
// Objective checks (contrast, overflow, fonts that never loaded, tap targets,
// hidden content...) are always on. Style checks (AI defaults such as purple
// gradients or icon-card rows) take their severity from rules/style-defaults.json,
// overridden by team/taste-rules.json, then .design/rules.json (brand), then --rules.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, resolveTarget, parseArgs, gotoStable, dismissOverlays } from './lib/browser.mjs';
import { measure, hiddenText, markSeen, tableSelectionProbe, pageAudit, focusObscured } from './lib/measure.mjs';
import { decodePng } from './lib/png.mjs';
import { measureSpeed, speedFindings, speedLine, parseBudget, DEFAULT_BUDGET } from './lib/speed.mjs';

const args = parseArgs(process.argv.slice(2));
const target = args._[0];
if (!target) {
  console.error('Usage: node inspect.mjs <url | index.html | folder> [--out dir] [--rules file] [--allow a,b] [--app]');
  process.exit(2);
}

const skillDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.resolve(args.out || '.design/inspect');
fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (/\.(png|jpg)$/.test(f)) fs.unlinkSync(path.join(outDir, f));

function readJson(p) {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return {};
  }
}
const rules = {
  ...readJson(path.join(skillDir, 'rules/style-defaults.json')),
  ...readJson(path.join(skillDir, 'team/taste-rules.json')),
  ...readJson(path.resolve('.design/rules.json')),
  ...(args.rules ? readJson(path.resolve(args.rules)) : {}),
};
delete rules._comment;
for (const r of String(args.allow || '').split(',').filter(Boolean)) rules[r] = 'off';
if (args.app) rules.__app = true;

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];

const report = {
  target,
  time: new Date().toISOString(),
  rules,
  viewports: {},
  checks: {},
  summary: { fail: 0, warn: 0 },
};

const { url, close } = await resolveTarget(target);
report.url = url;
const browser = await launch();

// Every check loads the page again; any load that ends on a server error page is recorded, so a
// check never silently describes an error page.
const loadFailures = [];
let noFavicon = false;
async function open(ctxOpts) {
  const context = await browser.newContext({ deviceScaleFactor: 1, ...ctxOpts });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.message || e)));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    // The browser asks for /favicon.ico by itself; its absence is polish, not a page error.
    if (/\/favicon\.ico(\?|$)/.test((m.location() || {}).url || '')) noFavicon = true;
    else errors.push(m.text());
  });
  await page.addInitScript(() => {
    window.__cls = 0;
    window.__clsBy = {};
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (e.hadRecentInput) continue;
          window.__cls += e.value;
          // Which element moved, so the finding can name it (an image without size, a late font, a banner).
          for (const src of e.sources || []) {
            const n = src.node && src.node.nodeType === 1 ? src.node : src.node && src.node.parentElement;
            if (!n) continue;
            const key = `<${n.tagName.toLowerCase()}${n.id ? `#${n.id}` : ''}${typeof n.className === 'string' && n.className.trim() ? `.${n.className.trim().split(/\s+/)[0]}` : ''}>`;
            window.__clsBy[key] = (window.__clsBy[key] || 0) + e.value;
          }
        }
      }).observe({ type: 'layout-shift', buffered: true });
    } catch {}
  });
  const load = await gotoStable(page, url);
  // Pages with scroll-behavior: smooth would still be gliding when a screenshot is taken after
  // scrollTo or scrollIntoView, so contrast and page screenshots would measure the wrong place.
  // (Skipped without JavaScript: the style tag is injected by script and would wait forever.)
  if (ctxOpts.javaScriptEnabled !== false) await page.addStyleTag({ content: 'html, body { scroll-behavior: auto !important; }' }).catch(() => {});
  if (load.failed)
    loadFailures.push(ctxOpts.reducedMotion ? 'reduced motion' : ctxOpts.javaScriptEnabled === false ? 'no JavaScript' : `${ctxOpts.viewport ? ctxOpts.viewport.width : '?'}px`);
  await page.waitForTimeout(1200);
  return { context, page, errors, load };
}

// Scrolls with real wheel input so scroll-triggered effects fire, counting the
// elements that animate on the way down.
async function scrollThrough(page, vh) {
  const moved = new Set();
  const sample = async () => {
    const n = await page.evaluate(() => {
      const ids = [];
      for (const a of document.getAnimations()) {
        const t = a.effect && a.effect.target;
        if (!t) continue;
        if (!t.__ddId) t.__ddId = Math.random().toString(36).slice(2);
        ids.push(t.__ddId);
      }
      return ids;
    });
    n.forEach((id) => moved.add(id));
    await page.evaluate(markSeen);
  };
  await sample();
  await page.mouse.move(200, 200);
  // Half-screen steps: text that fades in only while it sits in one part of the
  // screen is caught before it fades out again.
  for (let i = 0; i < 140; i++) {
    const done = await page.evaluate(() => innerHeight + scrollY >= document.documentElement.scrollHeight - 2);
    if (done) break;
    await page.mouse.wheel(0, Math.round(vh * 0.45));
    await page.waitForTimeout(220);
    await sample();
  }
  await page.waitForTimeout(600);
  await sample();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  return moved.size;
}

// Re-measures suspected contrast failures on what the screen really shows: the
// text colour against the pixels around the text, so photos, videos and layered
// backgrounds count. Returns { failures, unverified }.
async function verifyContrast(page, candidates) {
  const failures = [];
  let unverified = 0;
  const lum = (r, g, b) => {
    const f = (x) => ((x /= 255) <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratioOf = (l1, l2) => (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  for (const c of candidates) {
    const loc = page.locator(`[data-dd-lc="${c.id}"]`).first();
    try {
      // Centre it: at the screen's edge a sticky bar (a WhatsApp button, a cookie banner) can sit
      // on top of it and its pixels would be measured instead.
      await loc.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }), null, { timeout: 2000 });
      await page.waitForTimeout(150);
      const box = await loc.boundingBox();
      if (!box || box.width < 2 || box.height < 2) throw new Error('no box');
      const png = decodePng(await page.screenshot({ clip: { x: Math.max(0, box.x), y: Math.max(0, box.y), width: Math.min(box.width, 1200), height: Math.min(box.height, 400) } }));
      const fr = parseInt(c.fg.slice(1, 3), 16), fgG = parseInt(c.fg.slice(3, 5), 16), fb = parseInt(c.fg.slice(5, 7), 16);
      const fl = lum(fr, fgG, fb);
      // Background = pixels clearly different from the text colour (anti-aliased
      // glyph edges mostly drop out). Decide on the median; report the worst tenth
      // too, which matters for text over photographs.
      const ratios = [];
      for (let i = 0; i < png.data.length; i += png.channels * 2) {
        const r = png.data[i], g = png.data[i + 1], b = png.data[i + 2];
        if (Math.abs(r - fr) + Math.abs(g - fgG) + Math.abs(b - fb) < 90) continue;
        ratios.push(ratioOf(fl, lum(r, g, b)));
      }
      if (ratios.length < 20) throw new Error('no background pixels');
      ratios.sort((a, b) => a - b);
      const median = ratios[Math.floor(ratios.length * 0.5)];
      const worst = ratios[Math.floor(ratios.length * 0.1)];
      if (median < c.need) failures.push(`${c.fg} on screen = ${median.toFixed(2)}:1 median, ${worst.toFixed(2)}:1 in the worst tenth (needs ${c.need}) ${c.text}`);
    } catch {
      unverified++;
      if (c.styleBg) failures.push(`${c.fg} on ${c.styleBg} = ${c.styleRatio}:1 (needs ${c.need}, not re-checked on screen) ${c.text}`);
    }
  }
  return { failures, unverified };
}

function add(list, severity, rule, message, sample) {
  list.push({ severity, rule, message, ...(sample ? { sample } : {}) });
}

for (const vp of VIEWPORTS) {
  const { context, page, errors } = await open({ viewport: { width: vp.width, height: vp.height } });
  const shots = [];
  const fold = path.join(outDir, `${vp.name}-fold.png`);
  await page.screenshot({ path: fold });
  shots.push(fold);
  // Pop-ups and cookie banners: photograph the first impression with them, then close them
  // so the screens below show the content.
  await page.waitForTimeout(1500);
  const overlayShot = path.join(outDir, `${vp.name}-overlay.png`);
  await page.screenshot({ path: overlayShot });
  const overlays = await dismissOverlays(page);
  if (overlays.length) shots.push(overlayShot);
  else fs.rmSync(overlayShot, { force: true });
  const animated = await scrollThrough(page, vp.height);
  const m = await page.evaluate(measure, { rules, viewport: vp.name });
  // WCAG 2.2 AA checks a script can decide, and the share preview (rules/objective.md → Accessibility).
  if (vp.name === 'desktop') m.findings.push(...(await page.evaluate(pageAudit).catch(() => [])).filter((f) => rules[f.rule] !== 'off'));
  const contrastCheck = await verifyContrast(page, m.contrastCandidates || []);
  await page.evaluate(() => window.scrollTo(0, 0));
  const hidden = await page.evaluate(hiddenText);
  const cls = await page.evaluate(() => window.__cls || 0);
  const clsBy = await page.evaluate(() => Object.entries(window.__clsBy || {}).sort((x, y) => y[1] - x[1]).slice(0, 4).map(([k, v]) => `${k} ${v.toFixed(3)}`)).catch(() => []);

  // Screens as a visitor sees them: scroll, then photograph the viewport, so
  // sticky and fixed elements appear where they really are.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const sliceH = vp.height;
  const slices = Math.min(Math.ceil(height / sliceH), 14);
  for (let i = 0; i < slices; i++) {
    const p = path.join(outDir, `${vp.name}-page-${String(i + 1).padStart(2, '0')}.png`);
    await page.evaluate((y) => window.scrollTo(0, y), i * sliceH);
    await page.waitForTimeout(250);
    await page.screenshot({ path: p });
    shots.push(p);
  }
  await page.evaluate(() => window.scrollTo(0, 0));

  // Data tables with selectable rows: does selecting a row bring up the bulk actions (admin/table.md T11)?
  // Desktop only, after the screenshots; the selection is cleared again.
  let selection = null;
  const bulkSeverity = { fail: 'FAIL', warn: 'WARN', info: 'INFO' }[String(rules['table-bulk-actions'] || 'off').toLowerCase()];
  if (vp.name === 'desktop' && bulkSeverity) selection = await page.evaluate(tableSelectionProbe).catch((e) => ({ status: 'unclickable', why: String(e.message || e).slice(0, 120) }));

  const findings = m.findings;
  if (selection && selection.status === 'no-bulk')
    add(findings, bulkSeverity, 'table-bulk-actions', `Selecting a row in "${selection.table}" brings up no action to apply to the selection${selection.count ? ` (only the count "${selection.count}")` : ''}: show a bulk-action bar with the count and the actions, or tie always-visible actions to the selection (admin/table.md T11)`);
  if (selection && selection.status === 'unclickable')
    add(findings, 'INFO', 'table-bulk-unmeasured', `Bulk actions not measured: ${selection.why}; check by hand that selecting rows shows the count and the actions`);
  if (overlays.length) add(findings, 'INFO', 'overlays-dismissed', `Closed ${overlays.length} pop-up or banner(s) before capturing the screens`, overlays);
  if (contrastCheck.failures.length)
    add(findings, 'FAIL', 'contrast', `${contrastCheck.failures.length} text elements below WCAG AA (measured on screen pixels)`, contrastCheck.failures.slice(0, 5));
  if (contrastCheck.unverified)
    add(findings, 'INFO', 'contrast-unverified', `${contrastCheck.unverified} suspected contrast problems could not be re-measured on screen`);
  if (hidden.count > 0)
    add(findings, 'FAIL', 'hidden-content', `${hidden.count} text elements were never visible during a full scroll (a reveal that never fires?)`, hidden.samples);
  if (hidden.carousel > 0) add(findings, 'INFO', 'carousel-slides', `${hidden.carousel} text elements sit in carousel slides the visitor turns to; check the controls work by keyboard and touch`);
  if (cls > 0.25) add(findings, 'FAIL', 'layout-shift', `Layout shift ${cls.toFixed(3)} (over 0.25): give the moving element its size before it loads`, clsBy);
  else if (cls > 0.1) add(findings, 'WARN', 'layout-shift', `Layout shift ${cls.toFixed(3)} (over 0.1): give the moving element its size before it loads`, clsBy);
  if (errors.length) add(findings, 'WARN', 'console-errors', `${errors.length} console or page errors`, errors.slice(0, 5));
  if (height > sliceH * 14) add(findings, 'WARN', 'screenshots-capped', `Page is ${height}px tall; only the first ${slices} screens were captured`);

  report.viewports[vp.name] = {
    width: vp.width,
    pageHeight: height,
    findings,
    inventory: { ...m.inventory, animatedElements: animated, cls: Number(cls.toFixed(3)) },
    screenshots: shots.map((s) => path.relative(process.cwd(), s)),
  };
  await context.close();
}

// Keyboard focus (rules/fundamentals.md F9, WCAG 2.4.7 AA): tab through the first controls and
// compare the pixels of each with and without focus. No visible change = a keyboard user is lost.
if (rules['focus-visible'] !== 'off') {
  const { context, page } = await open({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await dismissOverlays(page);
  await page.mouse.move(1439, 899);
  const missing = [];
  let checked = 0;
  const seenStops = new Set();
  for (let i = 0; i < 16 && checked < 10; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(250);
    const info = await page.evaluate((n) => {
      const el = document.activeElement;
      if (!el || el === document.body || el.tagName === 'IFRAME') return null;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > innerHeight) return { skip: true };
      el.setAttribute('data-dd-focus', String(n));
      const label = ((el.getAttribute('aria-label') || el.innerText || el.value || el.getAttribute('href') || '') + '').trim().replace(/\s+/g, ' ').slice(0, 40);
      return { box: { x: r.x, y: r.y, w: r.width, h: r.height }, label: `<${el.tagName.toLowerCase()}> "${label}"` };
    }, i).catch(() => null);
    if (!info) break;
    if (info.skip || seenStops.has(info.label)) continue;
    seenStops.add(info.label);
    const pad = 8;
    const clip = { x: Math.max(0, info.box.x - pad), y: Math.max(0, info.box.y - pad) };
    clip.width = Math.min(1440 - clip.x, info.box.w + pad * 2, 1200);
    clip.height = Math.min(900 - clip.y, info.box.h + pad * 2, 400);
    if (clip.width < 2 || clip.height < 2) continue;
    const focused = decodePng(await page.screenshot({ clip }));
    await page.evaluate((n) => document.querySelector(`[data-dd-focus="${n}"]`)?.blur(), i);
    await page.waitForTimeout(250);
    const blurred = decodePng(await page.screenshot({ clip }));
    let changed = 0;
    for (let j = 0; j < focused.data.length; j += focused.channels) {
      const d = Math.abs(focused.data[j] - blurred.data[j]) + Math.abs(focused.data[j + 1] - blurred.data[j + 1]) + Math.abs(focused.data[j + 2] - blurred.data[j + 2]);
      if (d > 40) changed++;
    }
    checked++;
    if (changed < 6) missing.push(info.label);
    // Back on the control, so the next Tab moves on from here.
    await page.evaluate((n) => document.querySelector(`[data-dd-focus="${n}"]`)?.focus(), i);
  }
  const findings = [];
  if (missing.length) add(findings, 'FAIL', 'focus-visible', `${missing.length} of ${checked} controls reached by Tab show no visible focus: a keyboard user cannot see where they are (WCAG 2.4.7); give :focus-visible an outline in the action colour, 2px, offset 2-3px`, missing.slice(0, 5));
  report.checks.focus = { findings, checked };
  await context.close();
}

// 2.4.11 Focus not obscured (WCAG 2.2 AA): Tab through up to 40 stops, the page scrolling with the
// focus; a control fully covered by a fixed or sticky layer (floating WhatsApp button, cookie bar,
// sticky header) is a FAIL. Fix: scroll-padding on html, or keep the layer clear of the content.
if (rules['focus-obscured'] !== 'off') {
  const { context, page } = await open({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await dismissOverlays(page);
  const hidden = [];
  const seen = new Set();
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(120);
    const r = await page.evaluate(focusObscured).catch(() => null);
    if (r && r.obscured && !seen.has(r.label)) { seen.add(r.label); hidden.push(`${r.label} under ${r.by}`); }
  }
  const findings = [];
  if (hidden.length) add(findings, 'FAIL', 'focus-obscured', `${hidden.length} control(s) are fully hidden under a fixed or sticky layer when they get keyboard focus: add scroll-padding (top or bottom) to html, or move the layer (WCAG 2.4.11)`, hidden.slice(0, 5));
  report.checks.focusObscured = { findings };
  await context.close();
}

// 1.4.10 Reflow (WCAG AA): at 320 CSS px (a phone at 400% zoom, the smallest phones) nothing
// scrolls sideways.
if (rules['reflow-320'] !== 'off') {
  const { context, page } = await open({ viewport: { width: 320, height: 640 } });
  await dismissOverlays(page);
  const wide = await page.evaluate(() => {
    const over = document.documentElement.scrollWidth - innerWidth;
    if (over <= 1) return null;
    const culprits = [...document.querySelectorAll('body *')].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.right > innerWidth + 1 && r.width > 0 && getComputedStyle(el).position !== 'fixed';
    }).filter((el, _, all) => !all.some((o) => o !== el && o.contains(el))).slice(0, 5).map((el) => `<${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? `.${el.className.trim().split(/\s+/)[0]}` : ''}> ${Math.round(el.getBoundingClientRect().width)}px`);
    return { over, culprits };
  }).catch(() => null);
  const findings = [];
  if (wide) add(findings, 'FAIL', 'reflow-320', `At 320px wide the page scrolls sideways by ${wide.over}px: a phone zoomed in, or a small phone, has to pan (WCAG 1.4.10); let the widest element wrap or shrink`, wide.culprits);
  report.checks.reflow = { findings };
  await context.close();
}

// Reduced motion: every piece of content must still be there.
{
  const { context, page } = await open({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await scrollThrough(page, 900);
  const hidden = await page.evaluate(hiddenText);
  const p = path.join(outDir, 'reduced-motion-fold.png');
  await page.screenshot({ path: p });
  const findings = [];
  if (hidden.count > 0)
    add(findings, 'FAIL', 'reduced-motion', `${hidden.count} text elements stay hidden when the visitor asks for reduced motion`, hidden.samples);
  report.checks.reducedMotion = { findings, screenshot: path.relative(process.cwd(), p) };
  await context.close();
}

// Without JavaScript: the content should still be readable.
{
  const visibleChars = async (js) => {
    const { context, page } = await open({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: js });
    const n = await page.evaluate(() => {
      let total = 0;
      const walk = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const el = walk.currentNode.parentElement;
        if (!el) continue;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < 0.05 || r.width === 0) continue;
        total += walk.currentNode.textContent.trim().length;
      }
      return total;
    });
    await context.close();
    return n;
  };
  const withJs = await visibleChars(true);
  const withoutJs = await visibleChars(false);
  const findings = [];
  if (withJs > 200 && withoutJs < withJs * 0.5)
    add(findings, 'WARN', 'needs-javascript', `Without JavaScript only ${withoutJs} of ${withJs} characters of text are visible`);
  report.checks.noJavaScript = { findings, withJs, withoutJs };
}

// Speed (rules/objective.md → Speed): one load on an emulated phone on slow 4G, against the
// spec's budget (rubric/council.md). `--allow speed` skips it; `--allow speed-<rule>` drops one rule.
if (rules.speed !== 'off') {
  const specPath = path.resolve('.design/spec.md');
  const budget = (fs.existsSync(specPath) && parseBudget(fs.readFileSync(specPath, 'utf8'))) || DEFAULT_BUDGET;
  try {
    const s = await measureSpeed(browser, url, { budget });
    const findings = speedFindings(s).filter((f) => rules[f.rule] !== 'off');
    report.checks.speed = { findings, line: speedLine(s), ...s };
  } catch (e) {
    report.checks.speed = { findings: [{ severity: 'WARN', rule: 'speed-unmeasured', message: `Speed not measured: ${String(e.message || e).split('\n')[0]}` }] };
  }
}

await browser.close();
await close();

if (loadFailures.length) {
  const findings = [];
  add(findings, 'FAIL', 'page-did-not-load', `The server answered with an error page after 3 tries for: ${[...new Set(loadFailures)].join(', ')}. Results of those checks describe the error page; capture again`);
  report.checks.load = { findings };
}
if (noFavicon) report.checks.favicon = { findings: [{ severity: 'INFO', rule: 'no-favicon', message: 'No favicon: the browser tab shows a blank page icon; add <link rel="icon" href="…svg"> (the brand mark)' }] };
const all = [
  ...Object.entries(report.viewports).flatMap(([k, v]) => v.findings.map((f) => ({ ...f, where: k }))),
  ...Object.entries(report.checks).flatMap(([k, v]) => v.findings.map((f) => ({ ...f, where: k }))),
];
// The same finding at several widths is one problem: group it.
const grouped = new Map();
for (const f of all) {
  const key = `${f.severity}|${f.rule}|${f.message}`;
  if (grouped.has(key)) {
    if (!grouped.get(key).where.includes(f.where)) grouped.get(key).where.push(f.where);
  }
  else grouped.set(key, { ...f, where: [f.where] });
}
report.findings = [...grouped.values()].sort((a, b) => (a.severity === b.severity ? 0 : a.severity === 'FAIL' ? -1 : 1));
report.summary.fail = report.findings.filter((f) => f.severity === 'FAIL').length;
report.summary.warn = report.findings.filter((f) => f.severity === 'WARN').length;
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));

if (!args.quiet) {
  for (const f of report.findings.filter((x) => x.severity !== 'INFO')) {
    console.log(`${f.severity.padEnd(4)} ${f.rule} [${f.where.join(', ')}]: ${f.message}`);
    if (f.sample) for (const s of [].concat(f.sample).slice(0, 3)) console.log(`       · ${typeof s === 'string' ? s : JSON.stringify(s)}`);
  }
  const d = report.viewports.desktop.inventory;
  console.log('\nInventory (desktop):');
  console.log(`  fonts: ${d.families.map((f) => `${f.family} ${f.share}%`).join(', ')}`);
  console.log(`  font sizes (${d.fontSizes.length}): ${d.fontSizes.join(', ')}`);
  console.log(`  colours: ${d.textColours.length} text, ${d.backgroundColours.length} background, ${d.chromaticColours} chromatic`);
  console.log(`  spacing values: ${d.spacing.distinct} distinct, ${d.spacing.offScale} off the 4px grid`);
  console.log(`  radii: ${d.radii.join(', ') || 'none'} · shadows: ${d.shadows} · gradients: ${d.gradients} · blur panels: ${d.backdropBlur}`);
  console.log(`  moving elements: ${d.animatedElements} · transitions declared: ${d.transitions} · layout shift: ${d.cls}`);
  if (report.checks.speed && report.checks.speed.line) console.log(`  speed (lab, phone on slow 4G): ${report.checks.speed.line}`);
  console.log(`\n${report.summary.fail} FAIL, ${report.summary.warn} WARN. Screenshots and report.json in ${path.relative(process.cwd(), outDir) || '.'}`);
}
process.exit(report.summary.fail > 0 ? 1 : 0);
