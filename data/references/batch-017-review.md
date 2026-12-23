# Review batch-017: 48 award winners scanned and labelled automatically

Date: 2026-12-23. The first batch made without the owner, as they asked ("more automation … improving
the juror and site references will be executed by you"). Nothing here is scored by the owner; the
gallery's judges' scores are kept as their taste, not ours.

**How it was made.**
- **Source:** CSS Design Awards, the gallery this session can reach and whose robots.txt allows
  it. Awwwards resets every connection from here, Land-book shows a bot check, and Godly forbids
  AI crawlers, so none of those were used.
- **Collection:** `gallery.mjs` collected 288 candidates (216 Website-of-the-Day winners, 72
  nominees), each with six named judges' UI / UX / innovation scores.
- **Selection:** `label.mjs pick` chose 48. 36 are in the skill's sectors (products, services,
  food, education, travel, fashion, sport, real estate) and 12 are there for range; 5 are nominees.
- **Reading:** each site was read fast and its speed measured.
- **Labelling:** 6 labeller subagents (about 765k tokens) labelled the sites in the fixed vocabulary
  of `library/labels.md`, with evidence. Every label passes `label.mjs check`.
- **Saved:** labels in `captures/<id>/labels.json`, facts in `batch-017.json`.

Not verified:
- The labels are an AI's descriptions, checked for vocabulary and evidence, not for truth. A
  person's spot check of 10% is still to do.
- Speed figures are lab estimates.
- 6 sites were never seen (below); several were seen only in part.

## What these sites are like

| Measure | Count of 48 | What it means for the skill |
| --- | --- | --- |
| A loader before the content (labellers' flag) | 31 | The gallery rewards an opening act. The skill's rule stands: no loading screen (`motion/functions.md`). Measured, only 6 counted as loaders: a counter or logo loader is "visible text" to the reader, so the measure under-counts; the speed check's title-seen time catches these |
| WebGL / 3D | 28 | Heavy. 3D imagery on 19 |
| Composed layout | 29 (wild 5, grid 5, not readable 9) | The library's default dial (`composed`) is what most winners do |
| Price shown | 3 | Award sites rarely sell on the page: take their look, never their business side |
| Scroll-jacking (the page moves on wheel events, not scrolling) | 13 | Avoid: it breaks keyboards, trackpads and phones |
| Text too small | 13 | Avoid |
| Pop-up over the first screen | 9 | Avoid |

**Compositions seen most:**
- `pedestal` (13): an object alone on a field.
- `type-over-picture` (13).
- `statement-band` (7).
- `object-thread` and `horizontal-track` (5 each).

**Motion recipes seen most:**
- `staged-entrance` (16).
- `reveal-on-entry` (9).
- `frame-grow` (7).
- `protagonist-travel` (5).

These are all recipes the skill already has.

## Sites the reader could not see

These are labelled with their sector and a note only, and `library.mjs find` leaves them out:
- **ref-0045:** "browser not supported".
- **ref-0050:** a security captcha.
- **ref-0065:** a TLS error.
- **ref-0079:** a bot slider.
- **ref-0081:** a Cloudflare block.
- **ref-0089:** only a "click to power on" gate.

Seen only in part (a loader, a gate, or the reader stopping early): ref-0046, ref-0048, ref-0049,
ref-0051, ref-0052, ref-0055, ref-0056, ref-0057, ref-0063, ref-0064, ref-0066, ref-0071, ref-0077,
ref-0083, ref-0085.

## Speed

Measured on 47 sites (lab phone on slow 4G): median first load **4.0 MB** (light 10, medium 5, heavy 21, very heavy 11); median main content **4.5 s**; only **14** show their content and title within 2.5 s. Like batch-016: take the look, never the weight (`rules/objective.md` → Speed).

## What changes in the skill

- **The library:** 91 references, all labelled. The direction step searches them by sector,
  layout, type, colour and what to avoid: `library.mjs find … --label … --not avoid=loader`.
- **No new rule.** The batch confirms the rules the skill already has: no loader, composition over
  rows, real photographs, speed. Its value is breadth: many more examples of composed layouts,
  pedestal and type-over-picture compositions, and brand devices, each with a takeaway in our own
  words.
