# Review batch-018: 48 more award winners scanned and labelled automatically

Date: 2026-12-23. Same method as batch-017 (`batch-017-review.md`, `library/labels.md` → How
labelling runs), no owner input.

**How it was made.**
- **Selection:** `label.mjs pick --from 93` took 48 from the 238 CSS Design Awards candidates not
  yet in the library. 36 are in the skill's sectors (products 13, services 6, real estate 4,
  education, food and travel 3 each, sport 2, fashion and wellbeing 1 each) and 12 are there for
  range; 4 are nominees.
- **Reading:** each site was read fast and its speed measured.
- **Labelling:** 6 labeller subagents (about 790k tokens) labelled the sites, and every label
  passes `label.mjs check`.
- **Interruption:** the machine restarted during reading. The 46 sites already read were kept, the
  other 2 were read again, and the work was committed in checkpoints.

Not verified:
- The labels are an AI's descriptions, checked for vocabulary and evidence, not for truth.
- Speed figures are lab estimates.

## What these sites are like

| Measure | Count of 48 | Compared with batch-017 |
| --- | --- | --- |
| Seen well enough to label | 43 | 42 |
| Composed layout | 32 (grid 8, wild 1) | 29: composed is again the norm |
| Photographs (real scenes) / video / 3D | 25 / 22 / 17 | more photographs and video, less 3D |
| A loader before the content (labellers' flag) | 25 | 31 |
| A pop-up over the first screen | 13 | 9 |
| An entrance gate (measured) | 6 | 1 |
| WebGL / pinned chapters (measured) | 23 / 27 | 28 / 22 |
| Price shown | 4 | 3 |

**Compositions seen most:**
- `type-over-picture` (16).
- `pedestal` (11).
- `index-in-type` (6): the menu set as the hero.
- `chapter-cover` and `horizontal-track` (5 each).

**Motion recipes seen most:**
- `reveal-on-entry` (18).
- `staged-entrance` (7).
- `protagonist-travel` and `chapter-ground` (6 each).

## Sites the reader could not see

These are labelled with their sector and a note only, and `library.mjs find` leaves them out:
- **ref-0094 (Cartier):** "access denied".
- **ref-0099:** a captcha.
- **ref-0103:** a loader that never finished.
- **ref-0120:** a hosting maintenance page.
- **ref-0131:** a sound-choice gate after a countdown.

Seen only in part:
- **ref-0093:** wheel-only scrolling.
- **ref-0096:** only the first question of a gift finder.
- **ref-0098:** the reader timed out.
- **ref-0106:** an intro and an "enter studio" gate.
- **ref-0109:** the page would not scroll.
- **ref-0124:** the loader stopped at 77%.
- **ref-0130:** the phone frame was black.
- **ref-0132:** one screen behind a gate.
- **ref-0133, ref-0135:** a loader and one screen.
- **ref-0134:** a cookie button had to be pressed.
- **ref-0138:** only the first 692 px.

## Speed

Measured on 46 sites (a lab phone on slow 4G):
- **First load:** median **5.8 MB**. 4 light, 8 medium, 19 heavy, 15 very heavy.
- **Main content:** median **4.1 s**.
- **Content and title within 2.5 s:** only **12** sites.

Heavier than batch-017 (4.0 MB): take the look, never the weight.

## The loader measure, checked

Two batches showed that the measured `entrance=loader` fact catches far fewer loaders than the
labellers flag. Tested against the labellers' flag on 127 seen sites:
- **The strict rule:** right on 15 of its 16 flags, but it catches only 15 of the 69 sites the
  labellers flagged.
- **Looser rules** (little text at 2.5 s, loader class names): at most 65% agreement, with 9 false
  flags.

The labellers' flag is broad and probably includes intro animations. Both are kept, each with its
own meaning (`library/labels.md` → Limits). Search uses the broad flag (`--not avoid=loader`).

## What changes in the skill

- **The library:** 139 references, all labelled. 128 can be searched by default; the other 11 were
  not seen.
- **No new rule.** This batch adds breadth where the library was thin: more real estate, product
  and hospitality pages with photographs and video, and more `index-in-type` and `chapter-cover`
  compositions.
