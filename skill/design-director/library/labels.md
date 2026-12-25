# Labels: what every reference is tagged with

A reference helps the skill only if the skill can find it when it matters: "a calm, photo-led food
brand with a composed layout and no loader". So every reference carries labels from one fixed
vocabulary, in three layers that are never mixed:

1. **Facts**: measured by scripts, no judgment (`label.mjs measure`).
2. **Description**: what the page is, in the vocabulary below, each label with the evidence it was
   read from (`label.mjs brief` → a labeller subagent → `label.mjs check`).
3. **Evaluation**: how good it is. Kept apart and attributed: the gallery's judges, the AI jurors,
   the shadow juror (counts only when calibrated, `rubric/shadow.md`), the owner. A description is
   never "good"; "good" is always someone's score.

Stored per reference in `data/references/captures/<id>/labels.json`; `library.mjs build` copies
them into `library/index.json`, and `library.mjs find --label key=value` filters by them (the
direction step uses it: `modes/create.md` step 5).

## 1. Facts (measured)

From `read.json` (the fast reader), `speed.json` (the lab phone) and the gallery record:

| Key | Values | From |
| --- | --- | --- |
| `motion.libraries` | names found (gsap, lenis, three, …) | read.json |
| `motion.webgl` | true / false (a WebGL canvas) | read.json canvases |
| `motion.canvasCover` | share of the first screen a canvas covers, % | read.json |
| `motion.videos`, `motion.autoplay` | counts | read.json |
| `motion.pinned` | true when a section stays pinned while the page scrolls (3+ scroll steps) | read.json scroll |
| `motion.sideways` | true when content moves sideways on scroll (2+ steps) | read.json scroll |
| `motion.parallax` | true when elements move slower or faster than the page (2+ steps) | read.json scroll |
| `motion.scrollDriven` | CSS scroll-driven animation rules | read.json |
| `entrance` | `none` / `gate` (a button must be pressed) / `loader` (the first 2.5 s show almost no text) | read.json |
| `length` | `short` (< 4,000 px) / `medium` / `long` (> 12,000) / `very-long` (> 25,000) / `horizontal` (no vertical scroll, moves sideways) | read.json |
| `speed.weight` | `light` (< 1 MB) / `medium` (< 3 MB) / `heavy` (< 8 MB) / `very-heavy` | speed.json first load |
| `speed.lcpS`, `speed.titleS`, `speed.firstLoadKB`, `speed.jsKB` | numbers, lab phone on slow 4G | speed.json |
| `gallery` | source, award, date, category, tags, judges' UI / UX / innovation means | gallery.mjs |

## 2. Description (the labeller's vocabulary)

Every value comes from these lists; anything else goes in a `note`. Each key carries `evidence`:
the frame or the reading-notes line it was read from.

| Key | Allowed values |
| --- | --- |
| `sector` | food, beauty, fashion, health, hospitality, property, education, software, finance, culture, agency, commerce, nonprofit, event, sport, other |
| `pageType` | brand-home, shop, launch, service, booking, portfolio, story, editorial, event |
| `layout` | grid, composed, wild (the layout dial, `rules/visual-dials.md`) |
| `compositions` | any of `rules/composition.md`'s names: scale-scatter, offset-pair, type-over-picture, checker-fields, stepped-drift, window-open, chapter-cover, horizontal-track, object-thread, pedestal, statement-band, index-in-type |
| `typeExpression` | quiet, firm, expressive (the type dial: about 4×, 6×, 10× and up) |
| `typeStyle` | grotesk, serif, serif-italic-mix, condensed, rounded, mono, script, custom-display |
| `colour` | mono, duo, chapter-colours, product-colours, full-palette, dark |
| `colourEnergy` | calm, bold |
| `imagery` | photo-real, photo-product, illustration, 3d, ui, video, type-only (one or more) |
| `pictureTreatment` | full-bleed, framed, arched, cut-out, collage, staggered, tilted |
| `motionRecipes` | any of `motion/recipes.json`'s ids: staged-entrance, reveal-on-entry, protagonist-travel, frame-grow, type-as-image, scatter-land, chapter-ground, state-change, count-from-real, draw-line, build-on-scroll, swap-reveal |
| `brandDevice` | one short phrase: what carries the identity ("the can travels as protagonist", "film aspect ratios as the grid") |
| `business` | `priceVisible` yes/no, `primaryAction` (its words), `visitorFacts` yes/no, `proof` none / reviews / press / numbers / people / certificates |
| `avoid` | loader, entrance-gate, popup-first-screen, scroll-jacking, hover-only, tiny-text, low-contrast, heavy-video, endless-marquee, no-action, sample-content (`loader`: a screen that hides the content while it loads, a counter, logo or bar; an intro animation over visible content is not one, since batch-019) |
| `takeaways` | 1-3 patterns worth keeping: `{ pattern, does }`, in our words, never their assets |

## 3. Evaluation (kept apart)

`scores.gallery` (the gallery's own judges), `scores.ai` (the jury), `scores.shadow` (only with
its calibration status beside it), `scores.owner`. Retrieval never filters on an uncalibrated
score; it may sort by the owner's score where one exists.

## How labelling runs (automated)

1. `gallery.mjs` collects candidates; pick the batch (`label.mjs pick`: balanced by sector, the
   gallery's judges' scores spread, small-business sectors first).
2. `read.mjs` and `speed.mjs` per site (no tokens).
3. `label.mjs measure <id>` writes the facts and a small first-screen picture (`first.webp`, kept in
   the repo; the frames are local only, `.gitignore`).
4. `label.mjs brief <ids>` → one labeller subagent per 12 sites (measured on batch-019 with `cost.mjs`:
   each labeller starts at 66k tokens before it reads anything, 52% of the batch; 6 labellers of 8 sites
   peaked at 119-132k, so 4 of 12 save about 130k and peak near 160k), with the brief below → it writes
   `labels.json` description for each → `label.mjs check` refuses a value outside the vocabulary or
   a label without evidence.
5. `library.mjs build`.

**The labeller's brief:**
```
You label design references for a library the skill searches. Describe; do not judge. For each
site: look at its read-sheet.png (load, scroll frames, phone) and read.md, and its facts in
labels.json. Fill the description keys of library/labels.md with values from its lists only,
each with evidence ("scroll-04: three photos at three sizes over empty cells"). When you cannot
tell from the evidence, leave the key out. Avoid flags only for what you saw. Takeaways: patterns
worth keeping, in a line each, in our words. Write the description into the site's labels.json
under "description". At most 4 tool calls per site. Reply with the number of sites labelled and any
site whose evidence was a loader only.
```

## Sites the reader could not see

A site that showed the reader only an entrance gate, a security check, a captcha or a browser error
is labelled with its sector and a note, never guessed. `labels.seen` is false for it (fewer than two
described labels besides sector), and `library.mjs find` leaves it out unless `--all`. Re-read it
from another network or by hand; never work around the check.

## Limits

- Labels describe the frames the reader saw: a site that hides behind a loader or a gate is
  labelled from less (its `entrance` fact says so).
- The labeller is an AI: descriptions are checked for vocabulary and evidence, not for truth. Spot
  checks by a person (10% of a batch) are the only check of truth; record them in the batch file.
- Two loader flags, on purpose. The fact `entrance=loader` is strict (almost no text on screen at
  2.5 s): measured against the labellers' `avoid=loader` on 127 seen sites on 2026-12-23 it was right
  on 15 of its 16 flags but caught only 15 of their 69 (a counter or logo loader is visible text).
  Looser rules (text at 2.5 s ≤ 6, loader class names) reached at most 65% agreement with 9 false
  flags, so the fact stays strict. The labellers' flag was broad and may include intro animations
  up to batch-018; from batch-019 the brief defines it (the `avoid` row above).
  Search with `--not avoid=loader` (the broad flag); the speed check's title time is the cost.
- Gallery judges' scores measure their taste (UI, UX, innovation), not the owner's.
