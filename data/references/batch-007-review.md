# Review batch-007: Quite Nice

Date: 2026-11-02 (translated to English on 2026-12-20). Three pages captured: home, the product page and "Our Science" (0 tokens). I measured the interactions (hover, drawer, flavour cards) directly in a browser. Jurors: 2 combined AI jurors (163 thousand tokens). Your scores: visual 9, ready to ship 9. Full data: `batch-007.json`.

## Scores

| Site | Clarity | Distinctiveness | Craft | Business | Customer | Story | AI weighted | You (visual/ship) | Combined |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Quite Nice | 6 | **8** | 7 | **5** | 6 | 7 | 6.6 | 9 / 9 | 7.8 (gap **2.4**) |

**On the visual side, the AI and you almost agree.** Distinctiveness 8 vs 9, craft 7 vs 9. The 2.4 gap comes almost entirely from the selling side:
- The home page shows no price, no rating, and no fibre or protein figures. They are all on the product page ($9, 4.85 from 54 reviews, 8 g fibre, 10 g protein).
- Every button says "Get Started".
- At capture the site was running a "Farewell Sale – 70% Off Everything". The business was probably closing. Such a strong offer appeared only in a thin 36 px bar, while the hero still sold "a daily breakfast routine".

The visual juror gave visual 8 and ready to ship 7.

## Your notes, measured

| Claim | Verdict | Numbers |
| --- | --- | --- |
| 1. The hero blends photography and the brand's vector elements, so it is not AI slop | **True, with one correction** | The leaves and oats are cut-out raster images (leaf-1-front.png, leaf-2.png), not vectors. But they are still brand illustration leaving the photo frame, so your point stands. Our inspector counts them as photographs (illustration: 0); this is a measurement gap |
| 2. The scroll animation is not monotonous | True about the variety, at two costs | There are 2 sticky panels (the hero photo grows to the full screen width), a ground colour per chapter, and moving illustration. The costs: 6 marquees running without end and no pause button, and 11–13 elements still moving when the visitor asks for less motion |
| 3. It looks simple, but colour and pictures bring the message alive | True for the mood | One flat colour field per part, 2 typefaces (Nib Pro 58% + Basis Grotesque 42%), 0 gradients, 0 shadows, 0 layout shift. But "simple" is partly reached by dropping the facts that sell |
| 4. Hover colour changes make the site alive | **Partly** | Measured: the "Quite Nice can" rows turn italic and their arrow fills, then open a drawer when clicked. The "We're Picky" rows change ground and open when clicked. The colour change is only feedback; the meaning is in what opens. On a phone none of this exists |
| 5. The flip cards have a purpose; the user sees their meaning | **The purpose is right, the mechanism wrong** | The cards do not turn (flip): on hover, the packet photograph is replaced by a photograph of the finished bowl of that flavour. It answers "what will I actually eat?". Its weakness: hover only, so phone visitors never see the bowl |
| 6. Neutral, minimal, modern, friendly colours | Modern and friendly true; **"neutral" not quite** | There are indeed few colours: 2 colour families (green, yellow) on cream. But they are deep and fill the screen width (dark green, mustard, lime). Better described as "calm in number, bold in depth" |

**A note for the colour dial:** this is the second reference scored 9 that uses only 2 colour families. Compare Maxima, which uses 8. The team default is currently "bold" (4+ families). Quite Nice shows that "bold" is not the only way. I have not changed the default; it is a signal to watch in the next batches.

## Interactions: which ones carry meaning

| Interaction | The customer's question it answers | Verdict |
| --- | --- | --- |
| Flavour card: the packet turns into the finished bowl | "What will I eat?" | Worth it; needs a tap path for phones |
| Benefit rows opening a drawer with the mechanism and journal citations | "Is this claim true?" | Worth it; the best example on this site |
| "We're Picky" rows opening on click | "Free from what?" | The click is worth it; the colour change is only feedback |
| The hero photo growing on scroll | Moves the eye from the promise to the food | Worth it |
| A "Low-FODMAP, Gluten-Free…" marquee without end | None; repeats the "We're Picky" list | Decoration |
| The ground colour changing per part | A weak chapter marker | Light decoration |

## What I added to the skill (as you asked in note 5)

1. **`team/taste.md` → Always:** every interaction has a meaning and a purpose, written in the spec before it is built. An interaction must do one of three things:
   - show something the visitor needs (what the product becomes, the evidence behind a claim, a place on a map);
   - help them decide;
   - answer the visitor's action.

   An interaction that only moves is decoration and is cut. It also has to work on a phone and a keyboard (tap and focus do what hover does). Common patterns such as flip cards or accordions are still fine: their value comes from what they reveal, not from novelty.

   The "must work on a phone" addition was proposed by both jurors separately. I agree, because Quite Nice's flavour cards fail exactly there.
2. **The spec must have an "## Interactions" section.** Columns: element, what the visitor does, what they see, the customer question it answers, and the phone and keyboard path. `progress.mjs` refuses `done spec` without it (write "none" when the page has no interaction). Tested in the selftest.
3. **`motion/functions.md`:** a new section, "Interactions: meaning before movement", with Quite Nice as the example.
4. **Critic:** step 14, "Interactions": try every interaction on desktop and phone. Craft is capped at 6 when an interaction reveals nothing, or when content needed to decide appears only on hover.

## Tool fixes

- **`fixed-cover` false positive.** A closed drawer sits in a full-screen fixed wrapper that paints nothing and lets clicks through (pointer-events: none). The inspector counted it as an element covering the screen. Such wrappers are now skipped, and only the part really on screen counts. A new fixture in `clean.html` and a selftest check; the check fails without the fix.
- **My own process error.** I re-ran the inspector alone, although the inspector deletes every PNG in its folder, the evidence sheets included. The jurors had to build their own contact sheets, and the visual juror used 12 tool calls (the limit is 10). The sheets have been rebuilt. Lesson: after re-running the inspector, run evidence again too, or simply re-run `capture.mjs`.

## Library candidates

| Pattern | Function |
| --- | --- |
| Food photography in an arched frame, with drawn ingredients leaving the frame | The product's result and the brand's world together in the first screen |
| Small glyphs drawn inside the headline sentence (oat, leaf, flower) | Memorable without a row of icons |
| Benefit rows that open a drawer with the mechanism and citations | The promise up front, the proof on request; suits health claims |
| A product card that turns from the packet into the finished result (with a tap path) | Shows what the customer gets, not its wrapper |
| One flat colour field per chapter of the story | A long page reads as a sequence |
| A reassurance beside checkout ("One-time purchase, nothing recurring") | Removes the fear of a subscription |

In the library, Quite Nice joins the same style group as Swehl and ERLY (flat, story motion, pill shapes). It is closest to Swehl: the arched frame and the colour chapters.

**Do not copy:**
- a home page without price or proof;
- important content that appears only on hover;
- marquees with no pause;
- motion that ignores reduced motion;
- a product page that leaves the system (17 type sizes, 12 colours, 32 touch targets too small).

## Not verified

- Whether a tap on a flavour card on a phone shows the bowl. Only the use of hover was measured; tap behaviour on a real device was not tested.
- Animation smoothness on a machine with a GPU. The 49 fps figure was measured with software rendering and is only useful to compare pages.
- ~~Why the site was holding a farewell sale.~~ Answered 2026-11-04: Quite Nice has closed. Its home page now says only "Thanks for all the memories. Quite Nice is now closed." The 2026-11-02 capture is the only record of its original design and cannot be captured again.
