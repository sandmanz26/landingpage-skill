# Review batch-014: Frans Hals Museum, Nomadic Tribe (makemepulse)

Date: 2026-11-12 (translated to English on 2026-12-20). Read with the fast reader (`read.mjs`, 21 seconds a site), judged by one juror (the coordinator, Fable 5.2). One view, not a panel. Data: `batch-014.json`, `jury/batch-014/coordinator-fable.json`.

Not verified:
- The inspector was not run, so contrast, layout shift and tap-target size were not measured.
- Nomadic Tribe is a WebGL story behind a START button. Only the opening, the title screen and the first sentence were read. The story itself was not seen; its story and craft scores carry low confidence.

## Scores

| Site | Category | Juror score | Strongest | Weakest | Your score |
| --- | --- | --- | --- | --- | --- |
| Frans Hals Museum | culture (a new sector) | 7.6 | business 8, customer 8, clarity 8 | story 7, distinctiveness 7 | not yet |
| Nomadic Tribe | agency (a new sector) | 6.9 (low confidence) | distinctiveness 9 | business 6, clarity 6 | not yet |

## Frans Hals Museum

- **What is strong:** the order answers a new visitor: what and where, what there is to see, whether children can come, who Frans Hals was, then the museum. The "Order tickets" button is always visible, and a notice at the very top says exhibition tickets must be booked in advance.
- **A calm identity:** the ground colour changes per chapter (apricot, deep blue-green, sage) and the paintings supply the colour. Rounded picture cards, a logo cut like a torn ticket.
- **Deliberately small motion:** no animation library. Blocks fade in, accordions move, transitions of 0.15–0.75 seconds, one hero video with a pause button.
- **What is weak:** the cookie panel covers the hero on opening, almost the whole screen on a phone.

## Nomadic Tribe

- **What is strong:** its title screen is a triptych of three illustrated worlds in an Art Nouveau frame, on a paper texture, in four calm colours. The title becomes part of the frame. It could not be mistaken for any other site.
- **Its opening is an overture:** one thin line and one dot grow into a circle that holds the title, not a spinner.
- **What is weak:** all the content is inside a canvas, so screen readers cannot read it and it cannot be measured. The screen is empty for the first 2.5 seconds. On the screens that were read there is no way back to its maker.

## Motion kept from this batch

| Movement seen | Kept as recipe |
| --- | --- |
| Blocks fading in one after another (Frans Hals) | `staged-entrance`, `reveal-on-entry` |
| Accordions and growing panels (Frans Hals) | `state-change` |
| The ground colour changing per chapter (Frans Hals) | `chapter-ground` |
| A line that draws itself (Nomadic Tribe) | `draw-line` |

Nomadic Tribe's WebGL story itself is not kept as a recipe: it could not be read, and it is outside the scope of an ordinary web page.

## What I need from you

Your scores for these two sites (visual and ready to ship). I read the scores "9.5 and 9.5, site 2 9.3, 9.3" in your message as the scores for batch-013 (Mana and The Other Side of Truth). If you meant them for these two sites, tell me and I will move them.
