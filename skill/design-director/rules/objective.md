# Objective rules

Measured by `scripts/inspect.mjs` on every run, whatever the taste. FAIL blocks delivery.

| Rule | FAIL | WARN |
| --- | --- | --- |
| Overflow | The page scrolls sideways at any width | |
| Fonts | A named typeface never loaded (the browser shows a fallback) | More than 2 typefaces carry the text |
| Contrast | Text below WCAG AA: 4.5:1, or 3:1 for text ≥ 24px (≥ 18.66px bold) | |
| Text size | Any text under 10px | Text under 12px; running text under 16px |
| Title | No visible h1 | More than one h1 |
| Headlines | h1 over 3 lines at any width | Large headings over 3 lines |
| Line length | | Paragraphs above ~95 characters per line (aim for 55–75) |
| Phone | Controls under 24×24px | Text within 12px of the screen edge |
| Images | Missing alt attribute; image fails to load | |
| Hidden content | Text still invisible after scrolling the whole page; text hidden under reduced motion | |
| Stability | Layout shift over 0.25 | Layout shift over 0.1 (the finding names the elements that moved); console errors |
| Without JavaScript | | Less than half of the text visible |
| Speed (below) | Main content later than 4.0 s on the lab phone; the first screen's main picture lazy-loaded; first load over twice the budget | Main content later than 2.5 s; first load, JS or a picture over the budget; pictures far larger than shown or without width and height; blocking scripts in `<head>`; more than 4 font files or 150 KB of fonts, or fonts not in WOFF2; main-thread blocking over 600 ms; an autoplaying video without a poster |
| Data tables (`admin/table.md`; severities in `rules/style-defaults.json`) | | Numbers people compare not right-aligned (T10); row checkboxes more than 2px out of line or under 24×24px off the phone (T5); a cut value with no way to read it (T8); selecting a row shows no bulk action (T11, desktop). INFO: a wide table without sticky identifier and actions columns (T3) |

## Accessibility (WCAG 2.2 AA) and the page head

WCAG 2.2 (W3C Recommendation, October 2023) is the current standard; the European Accessibility Act
(in force since 28 June 2025) presumes conformity through EN 301 549, which cites WCAG 2.1 AA and is
moving to 2.2. The skill builds to **WCAG 2.2 AA**. Besides contrast, text size, targets (2.5.8) and
focus (2.4.7) above, the inspector measures (`lib/measure.mjs` → `pageAudit`, `focusObscured`):

| Rule | Severity | WCAG | What fails |
| --- | --- | --- | --- |
| `page-lang` | FAIL | 3.1.1 | No `<html lang>`: a screen reader reads Indonesian with an English voice |
| `page-title` | FAIL | 2.4.2 | No `<title>` |
| `viewport-meta` | FAIL | 1.4.4 | No `width=device-width`, or zoom forbidden (`user-scalable=no`, `maximum-scale=1`) |
| `control-name` | FAIL | 4.1.2, 2.4.4 | A link or button with no name (an icon alone, an empty link) |
| `field-label` | FAIL | 1.3.1, 3.3.2 | A form field without a label (a placeholder is not a label) |
| `focus-obscured` | FAIL | 2.4.11 | A control fully hidden under a fixed or sticky layer when it gets keyboard focus (40 Tab stops at desktop) |
| `reflow-320` | FAIL | 1.4.10 | The page scrolls sideways at 320 CSS px |
| `heading-order` | WARN | 1.3.1 | A heading level skipped (h2 → h4) |
| `moving-content` | WARN | 2.2.2 | A looping video without controls or an endless animation, and no pause control |
| `share-preview` | WARN | (none) | No meta description, `og:title` or `og:image`: a link shared on WhatsApp shows no picture or promise |

Checked by eye, not measured: text spacing (1.4.12), non-text contrast of controls and icons
(1.4.11), resize to 200% (1.4.4), dragging movements (2.5.7), error messages and consistent help in
forms (3.3.1, 3.2.6). The build defaults that prevent the measured ones are in `modes/create.md`
step 9.

Targets the inspector reports as inventory (not pass/fail), to keep the system tight:

- 5 or fewer font sizes doing the visible work; body 16–20px, leading 1.45–1.6.
- Spacing on a 4px (or 8px) scale; few distinct values.
- One ground, one ink, one accent; few chromatic colours.
- One radius value plus at most one exception.
- Motion on `transform` and `opacity` only.

## Speed

Measured by `lib/speed.mjs` inside `inspect.mjs` (its `speed` check) and by `speed.mjs` on its own,
on one load of the page on an emulated phone (390×844, DPR 2) on DevTools' **Slow 4G** (562.5 ms
latency, 1.44 Mbps down) with the CPU **4× slower**: the applied form of Lighthouse's mobile
default (150 ms RTT, 1.6 Mbps, 4× CPU). Bytes are counted as they would travel compressed (gzip of
text from the local file server, real transfer sizes from a live site), on first load and again
after a full scroll. The budget comes from the spec's `## Council` Engineering line, else the
starting budget of `rubric/council.md` (1,500 KB first load, 200 KB a picture, 150 KB JS).

It is a **lab estimate on this machine**, not field data: Core Web Vitals are judged on real
visitors at the 75th percentile, and the 4× CPU assumes a fast desktop host (a slow container
over-throttles). Say "lab" when you report it. INP cannot be measured without a scripted
interaction; main-thread blocking during load stands in for it.

| What | Rule | Why, and the source |
| --- | --- | --- |
| Main content (LCP) | ≤ 2.5 s good; over 4.0 s FAIL | Google's thresholds, unchanged in 2025-26 (web.dev/articles/lcp, updated 2025-09-04). On mobile only 62% of sites have a good LCP (Web Almanac 2025, Performance) |
| The first screen's main picture | Never `loading="lazy"` (FAIL); `fetchpriority="high"` on it (INFO when missing); in the HTML, not a CSS background found late | 17% of pages lazy-load their LCP picture, and lazy-loading too much costs LCP (web.dev/articles/optimize-lcp, 2025-03-31; Almanac 2025). Nuvemshop: removing it and adding the priority took good-LCP pages from 57% to 96% (web.dev case study, 2026-06-24; before/after, no control) |
| Pictures below the first screen | `loading="lazy"` and `decoding="async"` (INFO when 3+ load at once) | Chrome starts lazy pictures 1,250 px before they scroll in on 4G, so they are ready (web.dev/articles/browser-level-image-lazy-loading) |
| Picture size | Every picture has `width` and `height` (or `aspect-ratio`), WARN without; no file more than 3× the width it is shown at without `srcset` (WARN); each under the picture budget (WARN); AVIF or WebP for photographs (INFO over 100 KB) | Space reserved means no jump (web.dev/articles/optimize-cls, 2025-02-07); "never serve an image larger than it renders" (Chrome image-delivery insight, 2025-10-08); AVIF is Baseline widely available since 2026-07-25 |
| First-load weight | Under the budget (WARN over it, FAIL over twice) | Lighthouse targets under 1,600 KiB and flags over 5,000 KiB (total-byte-weight audit). The median mobile home page is 2,559 KB (images 911, JS 632, fonts 122, CSS 77) (Web Almanac 2025, Page weight): a landing page should beat the median, not match it |
| JavaScript | Under the JS budget (WARN); no `<script src>` in `<head>` without `defer`, `async` or `type="module"` (WARN); blocking during load ≤ 200 ms aimed, over 600 ms WARN | Render-blocking requests and long tasks (over 50 ms) delay the first paint and the first tap (Chrome render-blocking insight, 2025-10-08; web.dev/articles/optimize-long-tasks, 2024-12-19) |
| Fonts | WOFF2 only (WARN otherwise); 2-4 files and ≤ 150 KB on first load (WARN: a team limit, no source sets a number); `font-display: swap` for brand text or `optional` for body (INFO on `block`/`auto`); preload only the one or two files the first screen needs; subset with `unicode-range` | web.dev/articles/font-best-practices. A fallback tuned with `size-adjust` and the metric overrides keeps the swap from moving the page (developer.chrome.com/blog/font-fallbacks; the overrides became Baseline in 2026-12) |
| Video | Autoplaying video has a `poster` (WARN without), `muted loop playsinline`, `preload="none"` or `metadata` when below the first screen; starts with IntersectionObserver | LCP uses the poster or the first frame (web.dev/articles/lazy-loading-video, 2026-07-02). No source sets a byte limit: it counts toward the page budget |
| Motion | Animate `transform` and `opacity` only; `will-change` sparingly | web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count |
| Page size | INFO over 1,400 elements in the body | Lighthouse's DOM-size audit warns about 800, errs about 1,400 |
| Title seen | The h1 in the first screen seen uncovered within 2.5 s and not more than 1 s after the largest paint (WARN `speed-title-late`; also when never seen) | LCP ignores what covers it: a loader painted over the page lets LCP look fast while the visitor sees only the loader. The rule itself lives in `motion/functions.md` (no loading screen) |

**What the admired sites weigh (batch-016, 16 award-winning sites, lab phone, 2026-12-20).** Median
first load about 5.3 MB (from 0.5 to 16 MB); only three showed their content within 2.5 s; seven
opened on a loader or an entrance screen; the heaviest carried a 14 MB hero video or WebGL. The
best-scored of the batch, Nettie's Bees (8.0), was also the lightest: 549 KB, lab LCP 2.5 s, with
numbered chapters, real photographs and one canvas. Take the look of these sites, not their weight:
the composition, the type and the photographs carry it; the bytes do not.

**Why it matters, honestly.** The strongest evidence is two A/B tests, each on one site and run with
Google: Vodafone (LCP 31% better → sales +8%, 2021) and Rakuten 24 (conversion +33%). Shopify
(2026-12) reports each +100 ms of LCP with about −3.5% conversion across its stores (correlational,
vendor data). Deloitte's "Milliseconds Make Millions" (2020, commissioned by Google, observational):
0.1 s faster on mobile, retail conversion +8.4%. The often-quoted "+32% bounce from 1 to 3 s" could
not be found on a live primary page; do not quote it.

**How to build fast by default** (the kit does this: `kit/README.md`): the first screen's picture
with `width`, `height` and `fetchpriority="high"`; every other picture `loading="lazy"
decoding="async"` with its size; pictures sized for where they are shown (`photos.mjs get` keeps the
original: resize before use); one or two font families in WOFF2 with `font-display: swap`; scripts at
the end or `defer`; no library for what CSS does (scroll reveals, hover, sticky).
