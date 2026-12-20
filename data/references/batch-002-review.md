# Review batch-002: Maxima Therapy and Future

Date: 2026-10-30 (translated to English on 2026-12-20). Jurors: 5 separate AI jurors (art director, conversion strategist, customer researcher, story strategist, motion & accessibility; the motion juror watched the pages live in a browser) + you. The AI jurors did not see your scores. Full data: `batch-002.json`.

## Scores

| Reference | Clarity | Distinctiveness | Craft | Business | Customer | Story | AI weighted | You | Combined | Gap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Maxima (home) | 5 | 9 | 7 | 3 | 3 | 4 | 5.0 | 9 | 7.0 | **4.0** |
| Maxima (3–18) | 4 | 8 | 6 | 3 | 3 | 5 | 4.7 | 9 | 6.8 | **4.3** |
| Future | 7 | 5 | 7 | 8 | 7 | 7 | 6.9 | 8 | 7.5 | 1.1 |

The system flags gaps above 2: the AI and you are judging different things. The explanation is under "Your taste pattern".

Maxima's home page and its 3–18 page use exactly the same template, page for page. The lesson is counted once, not twice.

## Your notes vs the jurors' findings

### Maxima

| Your claim | Verdict | In short |
| --- | --- | --- |
| Play of colour | Confirmed for feeling, refuted for function | 8–10 flat colours, no gradients, it feels "not like a clinic". But the strongest orange goes on the **Donate** button, and the green/yellow/white pairs fail contrast (1.82–2.78:1) |
| Good typography | Confirmed for distinctiveness, refuted for readability | Display type up to 575px. The main headline breaks into 5 lines across two screens, and stickers cover the title letters on the 3–18 page |
| Graphics that fit the goal, without modern 3D vectors | **Confirmed** | Flat illustration, 0 shadows, 0 gradients. Builds warmth for families, but not yet trust |
| Good scroll, objects give a modern feel | **Refuted** | Neatly built (GSAP, ScrollTrigger, SplitText, Lenis, Lottie; motion craft 8). But the movement is mostly decoration, ignores reduced motion, hides the "how to start" steps again once passed, and **moves to another page by itself after about 12.5 seconds idle**. The objects read like a children's storybook, not "modern" |

**On "rounded = modern" (the second time):** both of Maxima's fonts are rounded (ABC Diatype Rounded Plus and Robuck Rounded). Here rounded gives a **warm, child-friendly** feel. Rounded is a tool for a particular character, not a sign of modern.

**What your notes missed:**
- no call to action in the first screen; the "Get started" button appears only at about 85% of the page;
- no proof: no therapists' faces, credentials or testimonials;
- the parents' main questions about cost, insurance, waiting lists and service area are not answered. The service is probably free through the California state system (inferred from the terms Regional Center/IFSP), and that strongest reason to sign up is never mentioned;
- for a neurodivergent audience, sensory load and motion that cannot be turned off are a serious problem, not a small detail.

### Future

| Your claim | Verdict | In short |
| --- | --- | --- |
| Play of photographs | **Confirmed** | Real members of all ages, coach videos, video testimonials. Note: the athlete in the hero may be too fit for people who have failed at training alone |
| The prototype keeps the user focused | **Confirmed** | One phone in the middle of a black ground, one headline, one call to action. The screen's content is a scene from the customer's life (a work-trip week, a schedule moved, an injury note) |
| Picture cards with icons | Term corrected | These are photo cards with cut-outs of the app's UI (a day picker, a watch screen), not icon cards |
| Great animation in every section | **Refuted** | Measured directly: the animation is restrained (fades of 600/300ms, a header that hides in 200ms, video cards that grow on scroll). But the results, testimonials and footer do not animate at all, and the card marquee is the weakest part (it cannot be stopped) |

**What was missed:** Future's main strength is its business. The price plus a refund guarantee is written right under the first button ("$50 the first month, then $199/month, full refund within 30 days"), there is social proof before the call to action, and a 1-minute quiz. Its weaknesses: three different labels for one and the same action, and an unsourced "98%".

## Your taste pattern (from 6 references)

Your scores follow **distinctiveness and art direction**, not business or customer:

| Reference | AI weighted | You |
| --- | --- | --- |
| Maxima | 4.7–5.0 (lowest) | **9** (highest) |
| Future | 6.9 (highest) | 8 |
| Batch-001 (3 sites) | 5.7–6.6 | 8, 8, 8 |

This is **a real and valuable taste signal**: you like bold colour, expressive type, flat illustration particular to the subject, and stories told by scroll. But your score now answers "how good is the art direction", not "will this page work for the client". If both questions are mixed in one number, the skill may learn to imitate pages that are beautiful but do not sell.

**Proposal:** from the next batch, give **two scores**: *visual* (1–10) and *I would send this to a client* (1–10). The jury will use the visual score for the aesthetic criteria and the second score for the overall decision.

## Proposed team taste rules (awaiting your approval)

Derived from 6 references. Not added to `team/taste.md` until you approve them.

- **Prefer:** bold flat colours with clear roles, one colour for the main action (source: Maxima, Scotch, Playfolly)
- **Prefer:** illustration or flat graphics drawn from the subject itself, not generic 3D vectors (source: Maxima, Replay)
- **Prefer:** real product UI filled with data from the customer's world, not an empty mockup (source: Scotch, Future)
- **Prefer:** stories told by scroll with objects from the subject's world ("old way vs new", cards that turn), always with a still version for reduced motion (source: Scotch, Maxima)
- **Always:** the price, or an answer about cost, near the main call to action when the business allows it (source: Future; missing in Playfolly and Maxima)
- **Never:** content that appears only through animation, motion without reduced motion, and pages that move away by themselves (source: Replay, Maxima)

## Library candidates

| From | Pattern | Function |
| --- | --- | --- |
| Maxima | The tagline becomes the visual system ("different angle" → tilted type, cards and letters) | Distinctiveness born of the message |
| Maxima | Program pages as chapters of a life journey, each chapter its own colour + a "Next stop" call | Navigation between services |
| Maxima | Name the visitor's worry in one sentence right before the 3 process steps | Reassure before asking |
| Future | Price + refund right under the first button | Removes the price objection from the start |
| Future | App screens written as scenes from the customer's life | Proof of "personal" |
| Future | One product screen alone on a black ground under one headline | Focus |
| Future | A monochrome palette so the photographs carry the colour; a thin display serif for a premium feel | Premium without ornament |

## Questions for you

1. Maxima: now that you know there is no call to action in the first screen, the sign-up steps disappear, and the page moves away by itself, is it still a 9? If yes, your score measures art direction only, and the two-score proposal above matters.
2. Do you approve, change or reject the 6 proposed taste rules above?
3. Future: by "picture cards with icons" do you mean the cut-outs of app UI over photographs?
