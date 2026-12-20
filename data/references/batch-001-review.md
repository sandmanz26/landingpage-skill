# Review batch-001: 3 references, the designer's notes vs 5 AI jurors

Date: 2026-10-30 (translated to English on 2026-12-20). Jurors: art director, conversion strategist, customer researcher, story strategist, motion & accessibility engineer (each separate, none seeing the others). Full data: `batch-001.json`, juror votes: `jury/batch-001/`, captures: `captures/`.

## AI juror scores (1–10, no human votes yet)

| Reference | Clarity | Distinctiveness | Craft | Business | Customer | Story | Weighted | Accessibility veto |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Playfolly | 6 | 9 | 5 | 4 | 4 | 7 | **5.7** | Explanatory text 1.70:1; the page is empty without JavaScript |
| Replay | 8 | 7 | 6 | 6 | 5 | 8 | **6.6** | Text at 2–8px, grey at 2.26:1, price hidden on phones |
| Scotch | 9 | 5 | 6.5 | 7 | 6 | 6 | **6.6** | No reduced motion; main button 3.60:1 |

| Column | Judged by |
| --- | --- |
| Clarity, Distinctiveness, Craft | Art director (Craft also by the motion & accessibility juror) |
| Business | Conversion strategist |
| Customer | Customer researcher |
| Story | Story strategist |

## Your notes vs the jurors' findings

10 claims were checked: **3 confirmed in full, 5 confirmed with a correction, 2 refuted.**

| Ref | Your claim | Verdict | In short |
| --- | --- | --- | --- |
| Playfolly | Large bold headline + light small text → contrast and balance | Confirmed, with a correction | 234px vs 14–18px (about 13:1), one font. But the small text is regular, not light; the large headline is only the brand name with no offer; its explanatory sentence is almost unreadable (1.70:1) |
| Playfolly | Solid colours | Confirmed, reinterpreted | 0 gradients. The colours are the product's own colour options; that is why they feel strong |
| Playfolly | Photographs play an important role | Confirmed | A real child in a real garden answers "will it fit in my garden?". The first screen is actually a 3D render |
| Replay | Does not rely on pictures | Confirmed | No photographs at all |
| Replay | Simple animated vector objects | **Refuted** | Not simple: realistic, textured stacks of documents, 121 moving elements |
| Replay | Follows the business | Confirmed (mostly) | The visuals are the data being sold (emails, Jira, transcripts). Some parts are decoration only |
| Replay | Mostly small font sizes → tidy | **Refuted** | The headline is in fact large (72px serif). What is small is text at 2–8px and grey that fails contrast |
| Replay | Not in the modern (rounded) style | Confirmed, viewpoint corrected | The corners are indeed sharp (2–3px). But "rounded" is not the definition of "modern"; the style is editorial |
| Scotch | Simple colours, relying on dark | Confirmed, at a cost | Black + one orange. Fits spirits, but the main button is only 3.60:1 |
| Scotch | The real wireframe helps a lot | Confirmed, term corrected | It is **the real product UI**, not a wireframe, filled with real whisky and wine brands. Every juror named it the strongest part |
| Scotch | Micro-interaction on scroll | Confirmed, and bigger than that | Observed directly: the header hides (300ms), and the main scene is a scroll story: "old way" papers fly about, a sentence lights up word by word, then the product screen appears |

**A correction to my own research:** the business context for Playfolly I gave the jurors ("sold through a configurator") was wrong. It came from a search snippet. The real page is only a waitlist with no price. Replay's business was also learned only from its page: it pays companies to license their operational data to AI labs.

## What your notes missed

All the notes judge the look. The jurors' biggest findings are in business and customer:

- **Playfolly** cannot be bought: no price, no children's ages, the button is only "Get updates". The most distinctive visually (9), the weakest for the business (4).
- **Replay** asks companies to hand over their data, but names no customer or buyer, and "Millions paid" has no source.
- **Scotch** loses its main button for most of the scroll, and "lowest fees guaranteed" has no number.
- **All three looks you praised carry an accessibility cost** that means they must not be copied as they are (see the veto column).

## Library candidates

| From | Pattern | Function |
| --- | --- | --- |
| Playfolly | Palette = the product's colour options; a swatch changes the product colour (300ms) and the page ground (700ms) | The visitor starts to "own" their configuration |
| Playfolly | A dimension drawing (mm) with a child's silhouette, right before the call to action | Answers "will it fit?" |
| Playfolly | Effort in human units: "two adults, one morning" | Answers "is it a hassle?" |
| Replay | A ladder of objections: sections ordered by the buyer's fears | A storyline for an unfamiliar offer |
| Replay | A price anchor per company size ("20–50 employees: $10K–$100K") | The button feels like confirming a number, not starting a sales call |
| Replay | One animation curve for the whole site, reveals of 270–470ms with a 55ms stagger | Consistent motion |
| Scotch | Product UI filled with the buyer's world (real SKUs) in the hero | Proof of "made for your industry" |
| Scotch | Old way vs new way with artefacts buyers know, animated on scroll | Story |
| Scotch | A video testimonial from a shop owner, filmed in their shop, right after the hero | Proof from a peer |

All these patterns are still **candidates**. They enter the skill only in a later epoch, after testing.

## Questions for you (as a human juror)

1. Score each reference 1–10 (one overall number is enough), and name the parts of the jurors' judgment you think are wrong.
2. Playfolly: does the "balance" you mean concern the composition, or the mix of large and small? Would you still call this page good for a client who has to sell directly?
3. Replay: does "small font" mean the mono labels around the visuals, or the body text? Is what you like about the visuals their texture or their motion?
4. Scotch: your second note was cut off. Did you mean the flying-papers scene, or the header that hides?
