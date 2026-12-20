# Design fundamentals

The craft under every direction: type that reads, groups that hold, one thing that leads, focus a
keyboard user can see. A wild composition (`rules/composition.md`) still needs these; they are what
separates "bold" from "broken". Read this at the spec (the Design line of `## Council` names the type
scale and what leads) and at the build.

Each rule says whether it rests on **evidence** (a standard or a study) or **convention**
(practitioner guidance), with its source and the date read (2026-12-20). A convention can be broken
by a direction that says why in the spec; a standard cannot. Rules measured elsewhere are not
repeated here: contrast, text size, line length, headline lines, tap targets, fonts loaded and the
number of sizes are in `rules/objective.md`; layout and composition in `rules/floor.md` and
`rules/composition.md`; motion in `motion/functions.md`.

## Measured by the inspector

`inspect.mjs` checks these at every width (severity in `rules/style-defaults.json`; the team can
change it in `team/taste-rules.json`). A WARN is fixed or answered in the look step like any other.

| # | Rule (inspector id) | Measured as | Source; evidence or convention | When it is wrong |
| --- | --- | --- | --- | --- |
| F1 | Running text leading 1.3-1.9 of the size, aim 1.4-1.6 (`leading-body`) | line height ÷ font size of paragraphs over 120 characters that wrap | Butterick, *Practical Typography* "Line spacing" (120-145%); USWDS typography (≥ 1.5 for long text); WCAG 1.4.8 (AAA, 1.5). Convention | Faces with a very large x-height; very short measures |
| F2 | Large headings set tight: line height ≤ 1.35 when they wrap, aim 1.0-1.2 (`leading-display`) | headings 32px and up that wrap | USWDS line-height tokens (1.15 for headings); Material 3 Display Large 57/64 ≈ 1.12. Convention. The usual generated default is body leading (1.5-1.6) on a 64px headline: the lines fall apart | Scripts with tall marks above and below (Vietnamese); hand-set display faces |
| F3 | Small all-capital labels tracked +5-12% (`caps-tracking`) | text 20px and under, uppercase, 4+ letters, letter-spacing under 4% of the size; two or more | Butterick "Letterspacing" (5-12%); USWDS (0.025em buttons, 0.1-0.15em longer capitals). Convention | Faces drawn for capitals (a titling face) |
| F4 | Running text left-aligned; centre only short lines (`centred-text`) | centred paragraphs over 3 lines under 28px | Butterick "Centered text"; USWDS. Weak evidence: US Census Bureau rsm2022-05 found no difference in speed or comprehension, but readers preferred left. Convention | Poetry, a two-line promise, a closing line |
| F5 | A heading groups with its own text: space above it at least about 1.5× the space below (`heading-proximity`) | h2-h4 stacked between two blocks with the gap above under 1.2× the gap below; two or more | Gestalt proximity (NN/g "Proximity principle", 2020-08-02: proximity outweighs colour and shape) is evidence; the 1.5× ratio is USWDS convention | A heading that closes a block (rare); a pull quote |
| F6 | One thing leads the first screen (`focal-point`) | largest text in the first screen under 1.25× the next size, and no picture covering a quarter of the screen (text counts when most of it is in the screen) | NN/g "Visual hierarchy" (2021-01-17): few sizes, few large elements; the squint test. The 1.25× threshold is the team's | A first screen led by a product UI or a video (counted as a picture) |
| F7 | One primary action colour, one secondary at most (`button-styles`) | more than 3 different filled button colours on the page (white and black chips excepted) | NN/g "First impressions" (2017-10-01): competing, equally weighted calls dilute each other. Convention; the evidence for "one call to action lifts conversion" is correlational (Unbounce 2018) | A colour-coded product range (state why in the spec) |
| F8 | No large heading ends with one short word alone (`heading-widow`) | h1-h3 28px+, 4+ words, last line under a quarter of the widest, no `text-wrap: balance`/`pretty` | Typesetting convention. `text-wrap: balance` works in Chrome/Edge 130+, Firefox 121+, Safari 17.5+ (caniuse, about 94%), up to 6 lines in Chromium | A one-word punchline on purpose |
| F9 | Every control shows where keyboard focus is (`focus-visible`, **FAIL**) | Tab through the first 10 controls at desktop; each one's pixels with and without focus must differ | **WCAG 2.2 SC 2.4.7 (AA)**: a standard. 2.4.11 (AA): focus not entirely hidden under a sticky bar (use `scroll-padding-top`). The 2px, 3:1 ring of 2.4.13 is AAA, not AA | Never |

Build defaults that meet them (put them in the tokens, not per section):

```css
body { line-height: 1.5; }
h1, h2, h3, .display { line-height: 1.1; text-wrap: balance; letter-spacing: -0.02em; } /* tighten only large sizes */
p, li { text-wrap: pretty; }                                   /* Chrome 117+, Safari 26; ignored elsewhere */
.label { text-transform: uppercase; letter-spacing: 0.08em; font-size: .8125rem; }
h2, h3 { margin-block: 1.6em 0.5em; }                          /* more above than below */
:focus-visible { outline: 2px solid var(--action); outline-offset: 3px; }
html { scroll-padding-top: 5rem; }                             /* focus and anchors clear a sticky bar */
```

## Checked by eye (not measured)

These need a person or a juror: a script would give false alarms on the composed and wild layouts the
team wants.

- **Type scale.** A few sizes with one role each (display, heading, sub, body, small); a ratio
  between steps of about 1.2-1.333 for calm pages, 1.5 and up for expressive ones. The ratio is
  convention (A List Apart "More meaningful typography", 2011: "math is no substitute for an
  experienced designer's eye"). The inspector counts sizes (`display-sizes`, `too-many-font-sizes`).
- **Tracking of display type.** Large sizes usually take -0.01 to -0.03em (USWDS tokens); faces with
  optical sizes need none. Judge on the screenshot.
- **Heading against body.** Contrast by size or weight, one is enough; "the smallest increment that
  is visible" (Butterick, Headings).
- **Alignment.** Every element lines up with something: a column, another element's edge, the centre.
  Fewer edges read calmer: lower visual complexity is judged more appealing within 50 ms (Tuch et al.,
  IJHCS 2012; Reinecke et al., CHI 2013, 450 sites). A composed layout breaks the grid on purpose, in
  one or two places, not everywhere.
- **Colour proportion.** One ground carries most of the page, one supporting colour, one accent for
  the action. "60-30-10" is an interior-decorating rule of thumb with no traceable origin: a
  starting point, not a law.
- **The first screen.** It gets the most attention: 57% of viewing time above the fold, 74% in the
  first two screens (NN/g "Scrolling and attention", 2018-04-15, desktop). Visitors decide to stay in
  about 10 seconds (NN/g, 2011, from Liu, White and Dumais 2010). So the first screen says what this
  is and for whom; the story continues below, because people do scroll when the top promises
  something.
- **Scanning.** Headings and the first words of paragraphs carry the page ("layer-cake" scanning).
  The F-pattern is what happens when text is not formatted for scanning: NN/g calls it a failure,
  not a layout to design for (2017, reviewed 2026-08-19).
- **Carousels.** Prefer a still first screen. If a carousel stays: 5 frames or fewer, no autoplay on
  a phone, controls by touch and keyboard (NN/g carousels, reviewed 2026-08-07).
- **Hover.** Nothing a visitor needs lives only behind hover: on a phone there is none (WCAG 1.4.13
  for content that appears on hover or focus). The team's rule is the same (`team/taste.md`).

## Claims not to repeat

Found weak or false when checked (2026-12-20); do not use them in "Design rationale":
"visitors judge a page in 3 seconds" (no primary source; the 50 ms studies measure appeal, not
understanding) · "users don't scroll" (26% of attention is below the second screen) · "design for the
F-pattern" · "45-75 characters is fastest to read" (longer lines are read about as fast; 45-75 rests on
preference and print tradition: Dyson 2004) · "golden-ratio type is proven harmony" · "60-30-10 is a
law" · "APCA is WCAG 3" (the WCAG 3 contrast method is still undecided in the 2026-09 draft; use WCAG
2.2) · "WCAG AA needs 44×44 targets" (AA is 24×24; 44 is AAA and Apple's default, whose minimum is 28pt)
· "AA needs a 2px 3:1 focus ring" (that is AAA; AA is a visible focus) · "one call to action lifts
conversion by X%" (one vendor's correlational data) · "fewer form fields always convert better"
(one site in 2008; counter-examples exist).
