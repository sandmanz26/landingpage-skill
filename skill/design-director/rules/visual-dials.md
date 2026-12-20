# Visual dials

At the direction gate the user steers the look with a few dials instead of vague words. Each dial
has plain choices, a number the build must hit, and what the choice needs from the client. The
chosen values go to `.design/targets.json`; `fit.mjs` checks the built page against them, and the
critic reads the result. When the user does not choose (quick gate style, "up to you", autopilot),
the team's taste is the target: `team/visual-defaults.json`.

## The dials

| Dial | Choices (say them to the user like this) | Target in `targets.json` | Needs from the client |
| --- | --- | --- | --- |
| Colour energy | **Calm**: 2–3 colours, quiet · **Bold**: 4–6 flat colours, one colour kept for the main button | `"colour": "calm"` / `"bold"` | Brand colours, if any |
| Type expression | **Quiet**: headline about 4× the text · **Firm**: about 6× (Swehl, Future) · **Expressive**: 10× and up, type becomes the picture (Maxima) | `"typeRatio": 4` / `6` / `10` | A display-font licence if the brand has one |
| Imagery | **Photographs** (the client's, or licensed ones of the subject's world) · **Flat illustration of the subject** · **Product UI** · **Type only** | `"imagery": "photo"` / `"illustration"` / `"ui"` / `"type"` | The client's photos, or none: `photos.mjs` finds licensed ones (Unsplash needs a free key), illustration is drawn in code (`rules/illustration.md`) |
| Motion | **Still** · **Subtle**: light entrances and transitions · **Story told by scroll**: objects move with the scroll, always with a still version | `"motion": "none"` / `"subtle"` / `"story"` | Nothing; story motion costs build time and phone performance |
| Layout | **Grid**: aligned and even, safe · **Composed**: one grid, broken on purpose (different sizes, overlaps) · **Wild**: strong scale contrast, type across pictures, moving chapters (Outfit, Indigo) | `"layout": "grid"` / `"composed"` / `"wild"` | More pictures and build time for `wild`; `rules/composition.md` |
| Brand | **Basic first**: colours, type, a temporary logo · **Strong**: a brand element in every section, its own shapes, illustration and motion (always asked for fashion, beauty, women's products, lifestyle) | `"brand": "basic"` / `"strong"` | For `strong`: the brand kit in full (`brand/method.md`), ideally a `brand` run first |
| Price | Next to the main action, or not (only when the business cannot show one) | `"priceNearAction": true` / `false` | The real price |

Write `.design/targets.json` with the chosen values and, for each, the user's words:

```json
{ "colour": "bold", "typeRatio": 6, "imagery": "illustration", "motion": "story", "layout": "wild", "brand": "strong",
  "priceNearAction": true,
  "said": { "colour": "warnanya seperti Swehl", "typeRatio": "hurufnya seperti Maxima tapi lebih tenang" } }
```

`floor.mjs` reads `layout` and `brand` from `targets.json`: the share of sections that must be
composed (`grid` none, `composed` 40%, `wild` 60%) and that must carry a brand element (`basic`
40%, `strong` 70%).

**Brand-led sectors** (owner, 2026-11-16: "kategori fashion, woman, beauty harus memiliki esensi
branding yang jauh lebih kuat, tapi kita confirm ke user apakah dia mau dengan branding tertentu
atau mau basic dulu": fashion, women and beauty need a much stronger brand essence, but confirm with
the user whether they want a specific branding or basic first). For fashion, beauty, women's products, lifestyle, food and drink brands and
anything sold on identity, ask the Brand dial as its own question at the brief
(`rules/brief-interview.md`), recommend **Kuat** with **Bebas** layout, and say what it needs.
"Leave it to the AI" in these sectors means `strong`.

## Presets from the team library

Name references the user knows; their numbers come from the style cards (`library.mjs find`).
Rebuild the dial values in the client's own fonts and colours; never copy the reference
(`rules/copyright.md`).

| Like | Colour | Type | Imagery | Motion | Watch out |
| --- | --- | --- | --- | --- | --- |
| Maxima | bold, 8 flat colours | ×24, rounded display | flat illustration | story (GSAP) | no reduced-motion path, contrast fails: never copy |
| Swehl | bold, 6 flat colours, one ink | ×6.3 | product photography | CSS curtain (sticky panels) | pop-up over the hero, yellow-on-tan contrast |
| Future | calm, monochrome so photos carry colour | ×6.3, thin serif display | real member photography | subtle | endless card strip without pause |
| Scotch | calm, dark | ×4 | real product UI | subtle | ignores reduced motion |
| Resolute | many colours, gradients, glass | ×4.4 | 3D and stock | story, very heavy | two vetoes: do not use as a preset |
| Outfit | calm: paper, ink, one red | large tight grotesk, a statement as large as the column | product photography at three scales | subtle; a counter loader | layout `wild` (scale-scatter); product detail too plain (owner) |
| L'Oiseau Dé | calm: greens, lime, cream | thin wide display over the picture | portrait and product photography | subtle, pinned sections | layout `composed` (checker-fields, stepped-drift); a Framer template |
| Indigo | calm: black, white, one violet | cut-paper lettering as chapter titles | photography, the jewel as a floating object | story, 5 chapters | layout `wild`; a sound gate before the content, 43,000px tall |
| Capitolium | calm: marble cream, slate, gold | engraved capitals and a script word | video and photography in arched windows | story, pinned and sideways chapters | layout `wild`; an entrance screen and a loader before content |

## How to guide the user

Show the dials as part of the direction gate (SKILL.md), already set to a recommendation with one
reason each, so a user who does not want to choose can say "go on". Name what each choice costs:
"Real photographs need 6–10 photos from the client; until then, flat illustration can be made now."
When the user's words are vague ("more luxurious", "more modern"), translate them into dial values
and show the translation back: "More luxurious = calm colours, type ×6 in a thin serif, photographs. Right?"
