# Critique: Sidang Receh

## Round 1 (2 AI jurors, independent; no human votes yet)
| Criterion | Score | Juror |
| --- | --- | --- |
| Business | 7 | business-customer-story |
| Customer | 7 | business-customer-story |
| Story | 8 | business-customer-story |
| Clarity | 8 | visual-motion |
| Distinctiveness | 7 | visual-motion |
| Craft | 6 | visual-motion |
Weighted 7.2 (jury.mjs). No veto. No disagreement to flag (one juror per criterion).

### Top three problems across jurors, and what was done
1. **The stamp, the page's payoff, read as a small clean label** (visual-motion). Fixed: a separate stamp the size of the list step (64px) with rough ink (an SVG noise mask, inlined), multiply blend, comes down over the case title with a 360 ms slam and a 260 ms sheet thud; the same rough stamp lands on every case the visitor votes on, the hero included. Reduced motion: a 150 ms fade.
2. **The hero asked the link visitor to "take a seat on the jury" while the rules say link votes do not count** (business-customer-story). Fixed: under the hero vote, "Came through a friend's link? Your vote sits in the friends' gallery: shown, not counted. Strangers decide." with a link to judge a stranger's case on the docket.
3. **The return lever and the growth loop were weak** (business-customer-story): notify below the fold with no reassurance, no way to send the summons. Fixed: after a hero vote the notify field turns yellow; a line says "One message, then nothing else. Or keep this page open: the verdict appears right here."; the sent form offers "Copy the summons link" and "Send on WhatsApp" (demo link). Steps 1 and 4 now say the filer picks the sentence and the accused accepts it with the summons (no more "you both picked").
Also fixed from the jurors: the hero's empty patch (the note moved under the sentence), the flat beige circles on the sheets (now irregular grease stains from an SVG), newsprint print lines at the top of each sheet. Not fixed: the phone shows the evidence photo after the notify field (planned order: the vote first).

## Fit
- colour (want bold, 4+ flat families; got 2): kept. The palette is the subject's own: newsprint and ink as grounds, evidence yellow and verdict red as the only two signal colours, chili green for one mark. A third and fourth chromatic family would take the red's job (stamp and main action) away; "bold" is met by flat full-bleed yellow and red sections. The 12 "gradients" counted are the newsprint print lines and stamp texture, not decorative gradients.
- type (want ×10; got ×7.2): kept with a correction of the measure. The H1 is 166px against 17px running text (×9.8); fit took the 23px lead sentence as body.

## Engineering
Verdict fix, 0 blocking (`.design/review/engineering.json`). Fixed: ENG1 (spec now says --paper-2 #F7F4EC), ENG2 (all colours are :root tokens; the chili uses var(--green)), ENG3 (counter not live; a separate live region speaks at 20, 10 and 0 characters left), ENG4 (third chip gives a message), ENG5 (aria-invalid on the failing field), ENG6 (role="group"), ENG7 (reduced motion removes the bar slide, button and summary transitions), ENG8 (forms method post), ENG11 ("File a case" stays in the phone header). Open by decision: ENG9 (no srcset: each image is one 900px WebP of 47-127 KB, inside the 130 KB budget; srcset is worth adding when real photos arrive), ENG10 (the phone layout keeps one `!important` reset on grid placement: it is the single place where the 12-column positions are undone).

## Round 2 (one AI verifier, independent)
Scores for the criteria the fixes touched: craft 6, distinctiveness 8, business 7, customer 7 (story 8 and clarity 8 carried from round 1). Checks: stamp partly fixed (rough but thin and over the title); gallery copy fixed but under the fold; notify and share partly fixed (notify under the fold, share visible before sending, "Summons ready" stamp over the nickname field). Still seen: beige circles, the empty hero patch, 14 boxes with shadows.

## Round 3 fixes (checked by the builder only, not by an independent juror)
1. Stamp: solid border 7px, ink mask softened, set as its own line in the opened ruling (no longer over the title), 64px; the "Voted" stamp sits beside the vote buttons, clear of text.
2. Gallery role said above the vote buttons; the demo clock and "Get the verdict when the stamp comes down" moved into the hero's left column, so on desktop the notify field is on the first screen (1440×900) and the empty patch is filled; on the phone it follows the vote.
3. Grease circles removed from the sheets (newsprint lines kept); share buttons stay folded until the summons is sent; "Summons ready" stamps beside the send button; secondary buttons lost their offset shadow (boxes with shadows 14 → 8 at desktop).
Inspector 0 FAIL, 2 WARN; floor 8 of 8; interactions driven in Chromium at 1440 and 390 with no console errors.
WARN kept: shadow-on-everything (8 boxes): the hard 4px ink offset sits only on the pressable primary controls and drops to 0 when pressed: it is the press feedback (ref-0009 role), not depth on cards.
