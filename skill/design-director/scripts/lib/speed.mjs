// Page speed, measured in the lab: one load on an emulated mid-range phone on a slow 4G line
// (rules/objective.md → Speed). Used by inspect.mjs (its `speed` check) and speed.mjs (on its own,
// for references). What it measures:
//   - bytes on first load and after a full scroll, by type (html, css, js, font, image, video,
//     other), as they would travel compressed: real transfer sizes for a live site, gzip of the
//     body for text served by the local file server (it does not compress);
//   - the largest contentful paint (LCP), first contentful paint and long-task blocking time
//     under the throttle, and which element was the LCP;
//   - images: bytes each, far larger than shown, no width/height, lazy on the LCP image,
//     eager below the first screen, old formats;
//   - fonts: files, bytes, formats, font-display; scripts in <head> that block rendering.
// It is a lab estimate on this machine, not field data: say so when you report it.
import zlib from 'node:zlib';

// DevTools' "Slow 4G" preset, the applied form of Lighthouse's mobile default (150 ms RTT x 3.75,
// 1.6 Mbps x 0.9; bytes per second) with Lighthouse's 4x CPU: rules/objective.md → Speed (sources).
// The CPU factor assumes a fast desktop host; on a slow machine it over-throttles (said in the report).
export const THROTTLE = { latency: 562.5, down: 180000, up: 84375, cpu: 4 };

// The team's starting budget (rubric/council.md) when the spec names none.
export const DEFAULT_BUDGET = { page: 1500, image: 200, js: 150, source: 'starting budget (rubric/council.md)' };

// Reads the budget from spec.md's "## Council" Engineering line:
// "budget ≤ 900 KB first load, images ≤ 200 KB, JS ≤ 30 KB".
export function parseBudget(text) {
  if (!text) return null;
  const line = (text.match(/^[-*]\s*Engineering\s*:(.*)$/im) || [])[1];
  if (!line) return null;
  const out = {};
  const kb = (n, unit) => Math.round(parseFloat(n.replace(',', '.')) * (/mb/i.test(unit) ? 1024 : 1));
  for (const part of line.split(/[;,](?!\d)/)) {
    const m = part.match(/(\d+(?:[.,]\d+)?)\s*(kb|mb)\b/i);
    if (!m) continue;
    if (/\bjs\b|javascript|script/i.test(part)) out.js = kb(m[1], m[2]);
    else if (/image|gambar|foto|photo|picture/i.test(part)) out.image = kb(m[1], m[2]);
    else if (/first load|page|halaman|total|budget/i.test(part)) out.page = kb(m[1], m[2]);
  }
  if (!Object.keys(out).length) return null;
  return { ...DEFAULT_BUDGET, ...out, source: 'spec.md ## Council, Engineering line' };
}

const TEXT = /^(html|css|js|svg|json|other-text)$/;
function kind(type, mime, url) {
  mime = String(mime || '').toLowerCase();
  if (type === 'Document') return 'html';
  if (type === 'Stylesheet' || mime.includes('css')) return 'css';
  if (type === 'Script' || mime.includes('javascript')) return 'js';
  if (type === 'Font' || mime.startsWith('font/') || /\.(woff2?|ttf|otf)(\?|$)/i.test(url)) return 'font';
  if (mime.includes('svg')) return 'svg';
  if (type === 'Image' || mime.startsWith('image/')) return 'image';
  if (type === 'Media' || mime.startsWith('video/') || mime.startsWith('audio/')) return 'video';
  if (mime.includes('json')) return 'json';
  if (mime.startsWith('text/')) return 'other-text';
  return 'other';
}

// Everything the page itself reports: LCP, FCP, long tasks, images, fonts, head scripts.
function pageFacts() {
  const vh = innerHeight;
  const lcp = window.__ddLcp || null;
  const imgs = [...document.images].map((img) => {
    const r = img.getBoundingClientRect();
    const cs = getComputedStyle(img);
    const top = r.top + scrollY;
    return {
      src: img.currentSrc || img.src,
      natural: [img.naturalWidth, img.naturalHeight],
      shown: [Math.round(r.width), Math.round(r.height)],
      loading: img.getAttribute('loading') || 'eager',
      fetchpriority: img.getAttribute('fetchpriority') || '',
      sized: (img.hasAttribute('width') && img.hasAttribute('height')) || (cs.aspectRatio && cs.aspectRatio !== 'auto'),
      firstScreen: top < vh && r.width > 0,
      visible: r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden',
      srcset: img.hasAttribute('srcset') || !!img.closest('picture'),
    };
  });
  const fonts = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => ({ family: f.family.replace(/["']/g, ''), weight: f.weight, style: f.style, display: f.display }));
  const headScripts = [...document.querySelectorAll('head script[src]')]
    .filter((s) => !s.async && !s.defer && s.type !== 'module')
    .map((s) => s.getAttribute('src'));
  const videos = [...document.querySelectorAll('video')].map((v) => ({ autoplay: v.autoplay, preload: v.getAttribute('preload') || 'auto', poster: !!v.poster, firstScreen: v.getBoundingClientRect().top < vh }));
  return {
    nodes: document.body ? document.body.getElementsByTagName('*').length : 0,
    lcp,
    title: window.__ddTitle || null,
    // An h1 that sits in the first screen once loaded (a hidden or lower h1 says nothing about loaders).
    hasH1: (() => {
      const h = document.querySelector('h1');
      if (!h) return false;
      const r = h.getBoundingClientRect();
      return r.width > 4 && r.height > 4 && r.top + scrollY < innerHeight;
    })(),
    fcp: (performance.getEntriesByName('first-contentful-paint')[0] || {}).startTime || null,
    blocking: Math.round(window.__ddBlocking || 0),
    imgs,
    fonts,
    headScripts,
    videos,
  };
}

export async function measureSpeed(browser, url, { budget = DEFAULT_BUDGET, settleMs = 2500, maxMs = 30000 } = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.__ddBlocking = 0;
    // When the page's title (h1) is first seen: in the screen, not transparent, not covered by a
    // loader or an entrance screen. A preloader can make LCP look fast while the title waits.
    const t0 = performance.now();
    const look = () => {
      const h = document.querySelector('h1');
      if (h) {
        const r = h.getBoundingClientRect();
        let op = 1;
        let shown = r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0;
        for (let e = h; shown && e && e.nodeType === 1; e = e.parentElement) {
          const cs = getComputedStyle(e);
          op *= parseFloat(cs.opacity);
          if (cs.visibility === 'hidden' || cs.display === 'none') shown = false;
        }
        if (shown && op > 0.5) {
          const x = Math.min(Math.max(r.left + r.width / 2, 1), innerWidth - 1);
          const y = Math.min(Math.max(r.top + Math.min(r.height, 60) / 2, 1), innerHeight - 1);
          const top = document.elementFromPoint(x, y);
          if (top && (h.contains(top) || top.contains(h))) {
            window.__ddTitle = Math.round(performance.now());
            return;
          }
        }
      }
      if (performance.now() - t0 < 40000) setTimeout(look, 100);
    };
    setTimeout(look, 50);
    try {
      new PerformanceObserver((list) => {
        const last = list.getEntries().at(-1);
        if (!last) return;
        const el = last.element;
        window.__ddLcp = {
          time: Math.round(last.startTime),
          size: last.size,
          url: last.url || '',
          tag: el ? el.tagName.toLowerCase() : '',
          lazy: el && el.tagName === 'IMG' ? el.getAttribute('loading') === 'lazy' : false,
          fetchpriority: el && el.getAttribute ? el.getAttribute('fetchpriority') || '' : '',
          text: el ? (el.innerText || el.getAttribute('alt') || '').trim().slice(0, 60) : '',
        };
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) window.__ddBlocking += Math.max(0, e.duration - 50);
      }).observe({ type: 'longtask', buffered: true });
    } catch {}
  });
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: THROTTLE.latency, downloadThroughput: THROTTLE.down, uploadThroughput: THROTTLE.up });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: THROTTLE.cpu });

  const reqs = new Map();
  let phase = 'first';
  cdp.on('Network.requestWillBeSent', (e) => {
    if (/^data:|^blob:/.test(e.request.url)) return;
    reqs.set(e.requestId, { url: e.request.url, type: e.type, phase, at: Date.now(), bytes: 0, mime: '', encoded: false, status: 0 });
  });
  cdp.on('Network.responseReceived', (e) => {
    const r = reqs.get(e.requestId);
    if (!r) return;
    r.mime = e.response.mimeType;
    r.status = e.response.status;
    r.type = e.type || r.type;
    const h = Object.fromEntries(Object.entries(e.response.headers || {}).map(([k, v]) => [k.toLowerCase(), v]));
    r.encoded = !!h['content-encoding'] && h['content-encoding'] !== 'identity';
  });
  const pending = [];
  cdp.on('Network.loadingFinished', (e) => {
    const r = reqs.get(e.requestId);
    if (!r) return;
    r.done = true;
    r.bytes = e.encodedDataLength;
    r.kind = kind(r.type, r.mime, r.url);
    // The local file server does not compress; a real host does. Estimate the gzip size of text.
    if (!r.encoded && TEXT.test(r.kind) && r.bytes > 1024) {
      pending.push(
        cdp.send('Network.getResponseBody', { requestId: e.requestId }).then((b) => {
          const body = b.base64Encoded ? Buffer.from(b.body, 'base64') : Buffer.from(b.body);
          r.raw = body.length;
          r.bytes = Math.min(r.bytes, zlib.gzipSync(body, { level: 6 }).length + 300);
          r.estimated = true;
        }).catch(() => {})
      );
    }
  });

  const t0 = Date.now();
  let loadError = null;
  try {
    await page.goto(url, { waitUntil: 'load', timeout: maxMs });
  } catch (e) {
    loadError = String(e.message || e).split('\n')[0];
  }
  // Settle: wait until nothing new has been asked for during settleMs, within maxMs.
  let last = reqs.size;
  let quietSince = Date.now();
  // A request still open after 8 s is a stream or a long poll (analytics, chat): it does not hold the settle.
  while (!/net::ERR/.test(loadError || '') && Date.now() - t0 < maxMs) {
    await page.waitForTimeout(400);
    const open = [...reqs.values()].filter((r) => !r.done && r.phase === 'first' && Date.now() - r.at < 8000).length;
    if (reqs.size !== last || open) {
      last = reqs.size;
      quietSince = Date.now();
    } else if (Date.now() - quietSince >= settleMs) break;
  }
  // A loader may still cover the title after the network went quiet: wait for it, within maxMs.
  while (!/net::ERR/.test(loadError || '') && Date.now() - t0 < maxMs) {
    const waiting = await page.evaluate(() => !window.__ddTitle && !!document.querySelector('h1')).catch(() => false);
    if (!waiting) break;
    await page.waitForTimeout(250);
  }
  const facts = await page.evaluate(pageFacts).catch(() => null);
  const loadMs = Date.now() - t0;

  // After the first load: scroll through so lazy pictures and late scripts load, without the throttle.
  phase = 'scroll';
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  for (let i = 0; i < 80; i++) {
    const end = await page.evaluate(() => innerHeight + scrollY >= document.documentElement.scrollHeight - 2).catch(() => true);
    if (end) break;
    await page.mouse.wheel(0, 700);
    await page.waitForTimeout(120);
  }
  await page.waitForTimeout(1200);
  await Promise.all(pending);
  const after = await page.evaluate(pageFacts).catch(() => null);
  await context.close();

  const done = [...reqs.values()].filter((r) => r.done && r.status < 400);
  const sum = (list) => Math.round(list.reduce((a, r) => a + r.bytes, 0) / 1024);
  const byKind = (list) => {
    const out = {};
    for (const r of list) out[r.kind] = (out[r.kind] || 0) + r.bytes;
    for (const k of Object.keys(out)) out[k] = Math.round(out[k] / 1024);
    return out;
  };
  const first = done.filter((r) => r.phase === 'first');
  const bytesOf = (src) => {
    const r = done.find((x) => x.url === src);
    return r ? Math.round(r.bytes / 1024) : null;
  };
  // One entry per picture file (a logo used twice is one file).
  const seen = new Set();
  const imgs = (after || facts || { imgs: [] }).imgs.filter((i) => i.src && !seen.has(i.src) && seen.add(i.src)).map((i) => ({ ...i, kb: bytesOf(i.src) }));
  const fontReqs = first.filter((r) => r.kind === 'font');
  const report = {
    lab: { device: '390x844 phone, DPR 2', network: `Slow 4G: ${Math.round(THROTTLE.latency)} ms latency, ${((THROTTLE.down * 8) / 1e6).toFixed(2)} Mbps`, cpu: `${THROTTLE.cpu}x slower` },
    budget,
    loadError,
    loadMs,
    lcpMs: facts && facts.lcp ? facts.lcp.time : null,
    lcpElement: facts ? facts.lcp : null,
    fcpMs: facts && facts.fcp ? Math.round(facts.fcp) : null,
    titleMs: facts && facts.title ? facts.title : null,
    hasH1: facts ? facts.hasH1 : null,
    blockingMs: facts ? facts.blocking : null,
    firstLoad: { kb: sum(first), requests: first.length, byKind: byKind(first) },
    afterScroll: { kb: sum(done), requests: done.length, byKind: byKind(done) },
    estimatedCompression: done.some((r) => r.estimated),
    images: imgs.filter((i) => i.visible || i.kb),
    fonts: { files: fontReqs.length, kb: sum(fontReqs), formats: [...new Set(fontReqs.map((r) => (r.url.match(/\.(woff2|woff|ttf|otf)(\?|$)/i) || [, r.mime])[1]))], faces: facts ? facts.fonts : [] },
    headScripts: facts ? facts.headScripts : [],
    domNodes: facts ? facts.nodes : null,
    videos: facts ? facts.videos : [],
  };
  return report;
}

// Turns the measures into findings (severity, rule, message, sample), following rules/objective.md → Speed.
export function speedFindings(s) {
  const out = [];
  const add = (severity, rule, message, sample) => out.push({ severity, rule, message, ...(sample ? { sample } : {}) });
  const b = s.budget || DEFAULT_BUDGET;
  if (/timeout/i.test(s.loadError || '')) add('WARN', 'speed-unmeasured', 'The page had not finished loading after 30 s on the lab phone (the load event never fired): what follows is measured at that moment');
  else if (s.loadError) add('WARN', 'speed-unmeasured', `The throttled load did not finish: ${s.loadError}`);
  if (/net::ERR/.test(s.loadError || '')) return out; // the page never arrived: nothing else describes it
  const lcp = s.lcpMs;
  const lab = 'lab: phone on slow 4G, CPU 4x';
  if (lcp != null) {
    if (lcp > 4000) add('FAIL', 'speed-lcp', `The main content appears after ${(lcp / 1000).toFixed(1)} s (${lab}; poor is over 4.0 s): lighten the first screen (rules/objective.md → Speed)`, s.lcpElement ? [`${s.lcpElement.tag} ${s.lcpElement.url || s.lcpElement.text}`] : undefined);
    else if (lcp > 2500) add('WARN', 'speed-lcp', `The main content appears after ${(lcp / 1000).toFixed(1)} s (${lab}; good is 2.5 s or less)`, s.lcpElement ? [`${s.lcpElement.tag} ${s.lcpElement.url || s.lcpElement.text}`] : undefined);
  } else if (!s.loadError) add('INFO', 'speed-lcp-unmeasured', 'The browser reported no largest contentful paint');
  // A loader or an entrance screen before the title (motion/functions.md → No loader before the content).
  if (s.titleMs != null && s.titleMs > 2500 && (lcp == null || s.titleMs - lcp > 1000))
    add('WARN', 'speed-title-late', `The title (h1) is first seen, uncovered, after ${(s.titleMs / 1000).toFixed(1)} s${lcp != null ? `, ${((s.titleMs - lcp) / 1000).toFixed(1)} s after the largest paint` : ''}: a loader, an entrance screen or a slow reveal holds it back (${lab})`);
  else if (s.titleMs == null && s.hasH1 && !s.loadError) add('WARN', 'speed-title-late', `The title (h1) was never seen uncovered during the load (${lab}): a loader, an entrance screen or a pop-up stays over it`);
  if (s.blockingMs > 600) add('WARN', 'speed-blocking', `Scripts block the main thread for ${s.blockingMs} ms during load (${lab}; aim for 200 ms or less): less JavaScript, or later`);
  const page = s.firstLoad.kb;
  if (page > b.page * 2) add('FAIL', 'speed-weight', `First load is ${page} KB, more than twice the budget of ${b.page} KB (${b.source})`, [JSON.stringify(s.firstLoad.byKind)]);
  else if (page > b.page) add('WARN', 'speed-weight', `First load is ${page} KB, over the budget of ${b.page} KB (${b.source})`, [JSON.stringify(s.firstLoad.byKind)]);
  const js = s.firstLoad.byKind.js || 0;
  if (js > b.js) add('WARN', 'speed-js', `${js} KB of JavaScript on first load, over the budget of ${b.js} KB (${b.source})`);
  if (s.lcpElement && s.lcpElement.lazy) add('FAIL', 'speed-lcp-lazy', 'The largest picture of the first screen has loading="lazy": the browser waits to fetch the one picture that matters most; remove it and add fetchpriority="high"', [s.lcpElement.url]);
  else if (s.lcpElement && s.lcpElement.tag === 'img' && s.lcpElement.fetchpriority !== 'high') add('INFO', 'speed-lcp-priority', 'The first screen\'s main picture has no fetchpriority="high"', [s.lcpElement.url]);
  const heavy = s.images.filter((i) => i.kb != null && i.kb > b.image);
  if (heavy.length) add('WARN', 'speed-image-weight', `${heavy.length} picture(s) over ${b.image} KB each: resize to the size shown and use AVIF or WebP`, heavy.slice(0, 4).map((i) => `${i.kb} KB ${i.src.slice(-80)}`));
  // Shown at DPR 2: a picture more than twice the pixels it needs is wasted bytes (ignore small files).
  const oversize = s.images.filter((i) => i.visible && i.kb > 40 && i.shown[0] > 0 && i.natural[0] > i.shown[0] * 2 * 1.5 && !i.srcset);
  if (oversize.length) add('WARN', 'speed-image-oversize', `${oversize.length} picture(s) far larger than shown (more than 3x the width on screen, no srcset): give sizes that fit, or srcset`, oversize.slice(0, 4).map((i) => `${i.natural[0]}px file shown at ${i.shown[0]}px, ${i.kb} KB ${i.src.slice(-60)}`));
  const unsized = s.images.filter((i) => i.visible && !i.sized && i.shown[0] > 40);
  if (unsized.length) add('WARN', 'speed-image-unsized', `${unsized.length} picture(s) without width and height (or aspect-ratio): the page jumps while they load`, unsized.slice(0, 4).map((i) => i.src.slice(-80)));
  const eager = s.images.filter((i) => !i.firstScreen && i.loading !== 'lazy' && i.kb > 30);
  if (eager.length >= 3) add('INFO', 'speed-image-eager', `${eager.length} pictures below the first screen load at once: add loading="lazy"`, eager.slice(0, 3).map((i) => i.src.slice(-80)));
  const old = s.images.filter((i) => i.kb > 100 && /\.(jpe?g|png)(\?|$)/i.test(i.src));
  if (old.length) add('INFO', 'speed-image-format', `${old.length} JPEG or PNG picture(s) over 100 KB: AVIF or WebP is usually 30-50% smaller`, old.slice(0, 3).map((i) => `${i.kb} KB ${i.src.slice(-60)}`));
  if (s.fonts.files > 4) add('WARN', 'speed-fonts', `${s.fonts.files} font files on first load (${s.fonts.kb} KB): keep to 2-4 files, WOFF2, subset to the languages used`);
  else if (s.fonts.kb > 150) add('WARN', 'speed-fonts', `${s.fonts.kb} KB of fonts on first load: subset, or fewer weights (a variable font)`);
  const notWoff2 = s.fonts.formats.filter((f) => f && !/woff2/i.test(f));
  if (notWoff2.length) add('WARN', 'speed-font-format', `Fonts served as ${notWoff2.join(', ')}: serve WOFF2`);
  const blockingFace = (s.fonts.faces || []).filter((f) => f.display === 'block' || f.display === 'auto');
  if (blockingFace.length) add('INFO', 'speed-font-display', `${blockingFace.length} font face(s) with font-display ${[...new Set(blockingFace.map((f) => f.display))].join('/')}: text stays invisible while they load; use swap (or optional with a matched fallback)`, blockingFace.slice(0, 3).map((f) => f.family));
  if (s.headScripts.length) add('WARN', 'speed-blocking-script', `${s.headScripts.length} script(s) in <head> without defer or async block the first paint`, s.headScripts.slice(0, 3));
  if (s.domNodes > 1400) add('INFO', 'speed-dom-size', `${s.domNodes} elements in the page body (Lighthouse warns above about 800, errs above about 1,400): every style and layout pass pays for each`);
  const autoVideo = (s.videos || []).filter((v) => v.autoplay && !v.poster);
  if (autoVideo.length) add('WARN', 'speed-video-poster', `${autoVideo.length} autoplaying video(s) without a poster: the screen is empty until the video arrives`);
  return out;
}

export function speedLine(s) {
  const k = s.firstLoad.byKind;
  const parts = ['html', 'css', 'js', 'font', 'image', 'svg', 'video'].filter((x) => k[x]).map((x) => `${x} ${k[x]}`);
  return `LCP ${s.lcpMs != null ? (s.lcpMs / 1000).toFixed(1) + ' s' : '?'} · title seen ${s.titleMs != null ? (s.titleMs / 1000).toFixed(1) + ' s' : s.hasH1 ? 'never' : 'no h1 in the first screen'} · first load ${s.firstLoad.kb} KB in ${s.firstLoad.requests} requests (${parts.join(', ')})${s.estimatedCompression ? ' [text sizes estimated as gzip]' : ''} · after scroll ${s.afterScroll.kb} KB · blocking ${s.blockingMs ?? '?'} ms · budget ${s.budget.page} KB (${s.budget.source})`;
}
