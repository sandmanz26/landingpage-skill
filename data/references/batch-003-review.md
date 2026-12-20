# Review batch-003: Swehl and Resolute

Date: 2026-10-31, your scores arrived 2026-11-01 (translated to English on 2026-12-20). Jurors: 5 separate AI jurors. This time they read only the evidence pack made by `capture.mjs`, without opening a browser, except for one transition check on Resolute. Full data: `batch-003.json`.

## Scores (AI only, awaiting your two scores)

| Reference | Clarity | Distinctiveness | Craft | Business | Customer | Story | AI weighted |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Swehl | 6 | 7 | 6 | 4 | 6 | 6 | 5.8 |
| Resolute | 5 | 5 | 4.5 | 5 | 4 | 6 | 4.9 · **2 vetoes** |

## Your scores and the combination (2026-11-01)

You gave 9.5 visual and 9.5 ready to ship for both sites. Your visual score goes into distinctiveness and craft; the ready-to-ship score becomes your overall score.

| Reference | AI weighted (with your visual) | You: ready to ship | Combined | Gap |
| --- | --- | --- | --- | --- |
| Swehl | 6.2 | 9.5 | 7.9 | **3.3** |
| Resolute | 5.6 | 9.5 | 7.5 | **3.9** |

Resolute's veto still stands; scores cannot outvote it.

**A neutral note on these scores:**
- The two scores were introduced to separate "beautiful" from "I would send this to a client". With equal values (9.5 and 9.5), that separation has not happened yet.
- "Ready to ship 9.5" conflicts with the evidence:
  - on Swehl, every product is sold out and a pop-up covers the shop button;
  - on Resolute, there are unsourced health claims, a misspelt HIPPA badge, and a breach of the team's "Never" rule (motion without a reduced-motion version) that you approved yourself.

  One of them has to give: the score, or the rule.
- Across 11 references your scores have always been 8–9.5. A juror who rates everything high gives almost no information about which is better. Proposal: rank the sites within a batch (1 = the one you most want to emulate), and use anchors: 5 = a tidy agency site, 7 = good, 9+ = the best 5% you have ever seen.

## Scroll smoothness (measured 2026-11-01)

You explained "smooth" as **not stuttering**, so it is now measured: the time between frames during a trackpad-like scroll. Frames over 50 ms are seen as stutter. An empty page on the same machine reaches about 59.6 fps with 0 long frames.

| Reference | fps | Long frames (>50 ms) | Script blocking |
| --- | --- | --- | --- |
| Playfolly | 57.7 | 0 | 0% |
| Scotch | 54.7 | 0 | 0% |
| Swehl | 47 | 4 | 0% |
| Future | 44.7 | 13 | 0% |
| Maxima 3–18 | 38.5 | 22 | 0% |
| Maxima | 34.3 | 37 | 21% |
| Replay | 17.5 | 55 | 9% |
| Resolute | **1.9** | **237** | **81%** |

**Its limit:** this container has no GPU (SwiftShader, software rendering) and a slower CPU than a laptop. So this table **ranks how heavy the pages are**, not what you see on your laptop. Your sense of smoothness on Maxima and Resolute is plausible on a strong machine, and I cannot refute it from here. What can be said:
- Resolute is by far the heaviest page, and most of its load is script, not GPU.
- Inference (not tested): on a mid-range Android phone, Resolute is the most likely to stutter.

To confirm it, run on your laptop:

```
node skill/design-director/scripts/smooth.mjs https://www.theresolute.ai/
node skill/design-director/scripts/smooth.mjs https://www.theresolute.ai/ --cpu 4    # simulates a phone's CPU
```

## Swehl: your notes vs the jurors' findings

The business: a US online shop for breastfeeding kits ($22–$99.99), plus free education (videos, discussion groups) and a newsletter.

| Your claim | Verdict | In short |
| --- | --- | --- |
| A simple play of colour | Confirmed, with a correction | Simple in how it is used: one flat colour per section, one ink colour for all text, no gradients or shadows. Not few in number: 6 ground colours, one per chapter. A yellow headline on the brown ground fails contrast (2.0:1) |
| Very balanced text sizes | Confirmed, with a correction | Its strength is **contrast**, not balance: a firm jump from 94–100px headlines to 16px text. There are 9 type sizes, the smallest 10px |
| A unique scrolling concept | **Confirmed, with a correction** | There is no animation library, so 3 jurors refuted it at first. The motion juror saw a "curtain" effect. I measured it and it is real: 4 full-screen panels that stick (sticky), so each section uncovers the next. The technique is plain CSS; what makes it distinctive is the arched shape and the colour per section |
| CTA at the start, fixed at the bottom, round radius | **Two elements mixed up** | The buttons at the start ("SHOP KITS", "GET EDUCATED") are **pills**, sit in the middle of the hero, and are **not fixed**. The large arch rising from the bottom is a **newsletter pop-up** (a bottom sheet with an arched top). It asks for an email and the child's birth date about 1 second after the page opens, then **covers the headline and the shop button**. It collects emails; it is not the action that makes money |

What your notes missed:
- Every kit on the page is **SOLD OUT**, with no restock date or waitlist, so the main action is a dead end. This was the state at capture on 31 October and may be temporary.
- The testimonials praise the education and the community, not the product sold in the hero.
- No guarantee or returns information.
- On phones, 25 controls are smaller than 24px.

## Resolute: your notes vs the jurors' findings

The business: a personalised preventive health programme (blood tests, a doctor + AI, a 100-day programme), probably from India (inferred from a +91 phone number).

| Your claim | Verdict | In short |
| --- | --- | --- |
| Every section packaged with good scrolling | The machinery confirmed; "good" refuted | It uses GSAP, ScrollTrigger, SplitText, Lenis and Lottie, and every section in the top 60% of the page has its own scene. But there is no reduced-motion version, the layout shifts a lot (CLS 1.73; the sound limit is 0.1), some text is never seen, the header slides down with a white strip, and empty bands appear until the animations run |
| Smooth transitions between pages | **Term corrected** | It is one long page (13,022px), so you mean transitions **between sections**. The "Our Approach" link is only a jump within the page, and a full white frame appeared. The "smooth" feel most likely comes from **Lenis** (smoothed scrolling). The smoothness of the motion itself could not yet be measured from still pictures |
| Every section has a unique design | Confirmed, with a correction | True for the top 60% of the page. From the testimonials down, the blocks are standard. Much variety but no single idea: a stock-photo climber, a shiny 3D head, gradients and glass effects are the default look of the "longevity" category |

**Two vetoes (votes cannot override them):**
1. **Accessibility.** Motion keeps running when the visitor asks for reduced motion. 4 texts move without end, a blinking "LIVE NOW" among them, with no pause button. This breaks the team's "Never" rule that you approved.
2. **Unsourced claims.** "Reduced Cardiovascular Risk", "Eliminate inflammation", "10,000+ Personalised Journeys", and a "**HIPPA** NPP Compliant" badge: misspelt, and HIPAA has no official certification.

Its patterns may enter the library; its claims and its motion without a still version may not.

## Your taste pattern (9 references)

For the third time your claim about motion needed correcting:
- Maxima: "modern scroll".
- Future: "animation in every section".
- Resolute: "transitions between pages".

This does not mean you saw wrongly. You judge motion by **feel**, and AI jurors cannot measure feel from still pictures. The jurors were also wrong once: 3 of 5 concluded "Swehl's scroll is ordinary" only because there was no animation library, until measurement proved otherwise. Both sides need a tool that measures the smoothness of motion; see the next steps in HANDOFF.

Consistent with the team's rules: Swehl fits "bold flat colours". Resolute fits "stories told by scroll", but breaks its condition of a still version.

## Library candidates

| From | Pattern | Function |
| --- | --- | --- |
| Swehl | Colour-coded chapters: one flat ground per pillar, one ink colour | The visitor always knows which part they are in |
| Swehl | An arched shape framing a curved headline over a documentary photograph | A brand shape that frames real photos, not decoration |
| Swehl | A curtain effect with sticky CSS, no library | A cheap, safe "turning the page" feel (CLS 0) |
| Swehl | The price in the product title and in its button | The cost question answered at the point of decision |
| Swehl | An (optional) child's birth date field in the email form | Follow-ups arrive just when they are needed |
| Resolute | Programme cards fanned out like a hand of cards, programme names as wordmarks | Six programmes feel like one set to explore |
| Resolute | A two-pole diagram: doctor and AI meeting at the result | Explains how the service works without a feature list |
| Resolute | CTA label = the name of its process step ("Get Your Blueprint" = step 2) | The visitor knows where the button takes them |
| Resolute | A named team of doctors with their specialties, before the last call to action | Proof in people, not claims |

## Your answers (2026-11-01)

1. Scores: all 9.5 (visual and ready to ship, both sites).
2. Swehl #4: you meant the **pop-up with the arched top**. What you like is its shape. It enters the library as "a bottom sheet with an arched top for email", on condition that it appears after the visitor scrolls or is about to leave, not over the hero in the first second.
3. Resolute: you meant transitions **between sections while scrolling**. The term has been corrected in the notes.
4. Smooth means **not stuttering**, and it is now measured (see the table above).
