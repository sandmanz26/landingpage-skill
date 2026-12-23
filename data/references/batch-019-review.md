# Review batch-019: 48 more award sites, the thinnest pick so far

Date: 2026-12-23. Same method as batch-017 and batch-018 (`library/labels.md` → How labelling
runs), no owner input.

**How it was made.**
- **Selection:** `label.mjs pick --from 141` took 48 of the 190 CSS Design Awards candidates left.
  Only 22 are in the skill's sectors, because the one-site-per-studio rule had used up most of the
  rest. 17 are nominees (lower rated), so this batch has more contrast and more studio and
  portfolio sites (agency 16, culture 9).
- **Labelling:** 6 labeller subagents (about 760k tokens). Every label passes the check.
- **New in the brief:** `avoid=loader` now means a screen that hides the content while it loads
  (a counter, logo or bar), not an intro animation (`library/labels.md`, `avoid` row).

Not verified:
- The labels are an AI's descriptions, checked for vocabulary and evidence, not for truth.
- Speed figures are lab estimates.

## What these sites are like

| Measure | Count | Compared with batch-018 |
| --- | --- | --- |
| Seen well enough to label | 39 of 48 | 43: more experience sites that never open to a reader |
| Composed layout | 23 of 39 (grid 8, wild 4) | 32 of 43 |
| Type: quiet / expressive / firm | 13 / 11 / 11 | quiet is more common here |
| Photographs (real scenes) / 3D / video | 19 / 17 / 11 | |
| A loader before the content (the brief's new definition) | 18 of 48 | 25 under the older, broader reading |
| A pop-up over the first screen | 10 | 13 |
| WebGL / pinned chapters (measured) | 27 / 21 | 23 / 27 |
| Price shown | 0 | 4 |

**Compositions seen most:**
- `type-over-picture` (13).
- `offset-pair` and `statement-band` (7 each).
- `pedestal` (5).

**Motion recipes seen most:**
- `staged-entrance` and `reveal-on-entry` (9 each).
- `protagonist-travel`, `draw-line`, `state-change` and `chapter-ground` (4 each).

## Sites the reader could not see

These are labelled with their sector and a note only, and `library.mjs find` leaves them out:
- **ref-0141:** a browser protocol error.
- **ref-0146:** a Cloudflare check.
- **ref-0152:** stuck on its loader.
- **ref-0166:** an intro that never opened the 3D world.
- **ref-0167:** a blank screen.
- **ref-0171:** an audio-choice gate.
- **ref-0173:** a counter, then an "enter" gate.
- **ref-0176:** an entrance gate.
- **ref-0177:** one animated figure in every frame.

Seen only in part:
- **First screen only:** ref-0142 and ref-0143.
- **Gate or wheel-only scrolling:** ref-0168, ref-0183, ref-0185, ref-0186.
- **A loader and little else:** ref-0181, ref-0187, ref-0188.
- **The reader ran out of time:** ref-0156.

The measured `entrance=loader` fact (almost no text at 2.5 s) fired on 5 sites. Three of them are
sites that never loaded at all, and on one the labeller saw the headline at 0.4 s. As
`library/labels.md` says, the measured fact means "nearly empty at 2.5 s", whatever the cause.

## Speed

Measured on 47 sites (a lab phone on slow 4G):
- **First load:** median **3.3 MB**. 16 light, 4 medium, 19 heavy, 8 very heavy.
- **Main content:** median **4.2 s**.
- **Content and title within 2.5 s:** only **9** sites.

Batch-017 measured 4.0 MB and batch-018 5.8 MB.

## What it adds, and what is left

- **The library:** 187 references; 167 can be searched by default.
- **Diminishing returns.** Only about 7 candidates in the skill's sectors remain in the collected
  list, and each further batch adds mostly studio portfolios and WebGL experiments, many of which a
  reader cannot open. More value now comes from:
  - the owner's votes, which calibrate the juror;
  - a person's spot check of the labels;
  - a new source of small-business sites, not more award winners.
