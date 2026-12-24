# Spec: Sidang Receh (v1)
Idea: On this page, the paper gorengan comes wrapped in (recycled newsprint, old forms) becomes the court's stationery: every case is filed on a greasy wrapper sheet, and the verdict lands on it as a rubber stamp.
Direction: C page-is-the-object + B one-motif (the verdict stamp), `.design/directions/choice.md`

## Decisions
| Decision | Choice | Value |
| --- | --- | --- |
| Type personality | warung board and tabloid capitals over a sturdy grotesk | headings Anton, body Archivo (self-hosted woff2, OFL) |
| Type hierarchy | expressive, x10 | H1 clamp(3.6rem, 11.5vw, 11.5rem) (184px at 1440 = 10.8× 17px), H2 clamp(2.6rem, 6.4vw, 6rem), H3 clamp(1.6rem, 2.6vw, 2.25rem), body 17px/1.55, small 14px; four display steps, one role each |
| Colour | bold, four flat colours from the subject | ground newsprint #EEEBE3, ink #17150F, evidence yellow #F6D323 (tags, the sentence board), verdict red #C8261A (stamp, the main action, the file section) ≤ 12% outside that section, chili green #2F6B2A for small marks only |
| Layout | one 12-column grid, 64px margins desktop, 20px phone; broken on purpose (wild) | max 1440px |
| Density | alternating | section padding 128px desktop / 80px phone; docket and sentences dense, verdict and rules airy |
| Hero | the open case: the charge as huge type crossing exhibit A, the case sheet with the vote beside it | above the fold at 1440×900 and 390×844 |
| Imagery | 6 generated evidence photos (Higgsfield), one treatment: hard flash, wood, yellow markers; drawn grease rings around them | 4:5, 1:1, 3:2; WebP ≤ 130 KB each; marked data-generated |
| Shape | wrapper sheets: torn top/bottom edge (clip-path polygon), tilt −3° to 3°, radius 0; controls round (999px) like coins and stamps | |
| Depth | paper on paper: sheets overlap photos and each other; an ink offset shadow (4px 4px 0 ink) only on pressable controls | no soft shadows |
| Motion | entrance, state changes, one signature (the stamp lands), the case built on scroll | see motion spec |
| Copy voice | deadpan court clerk who grew up at the warung; code-switched English | headlines ≤ 6 words; sapaan "you" |
| Signature move | the red stamp landing on the wrapper | once per verdict, on press |

## Tokens
:root { --paper:#EEEBE3; --paper-2:#E4DFD3; --ink:#17150F; --ink-2:#4A463D; --yellow:#F6D323; --red:#C8261A; --red-ink:#A51E13; --green:#2F6B2A;
--font-display:"Anton", Impact, sans-serif; --font-text:"Archivo", Arial, sans-serif;
--step--1:.875rem; --step-0:1.0625rem; --step-1:clamp(1.25rem,1.6vw,1.5rem); --step-2:clamp(1.6rem,2.6vw,2.25rem); --step-3:clamp(2.6rem,6.4vw,6rem); --step-4:clamp(3.6rem,11.5vw,11.5rem);
--space-1:4px; --space-2:8px; --space-3:16px; --space-4:24px; --space-5:40px; --space-6:64px; --space-7:128px; --radius-pill:999px; --tilt-a:-2.5deg; --tilt-b:2deg; --shadow-press:4px 4px 0 var(--ink) }

## Sections (from the storyline v2)
| # | Customer asks | Answer | Proof | Composition | Content | Picture |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | What is this, can I do something now? | small-change court, this case is open, vote | Rp4.500 on trial, demo clock, notify | type-over-picture + overlap | charge h1, sentence, case sheet, vote, notify, not-a-real-court line | exhibit A gorengan stains |
| 2 | How does a case go? | 4 stages, consent first, adjourned rule | the stages on wrapper sheets | stepped-drift beside a sticky picture | 4 sheets | spatula gavel |
| 3 | Can I judge more? | demo docket of 3 | only your vote moves | scale-scatter | 3 cases at 3 sizes | charger, es teh |
| 4 | What does a verdict look like? | yesterday's case stamped | press the stamp | pedestal (dark ground) | case sheet, stamp, sentence, verdict vocabulary | martabak |
| 5 | What can the loser get? | harmless sentences | the menu | index-in-type on the yellow board, picture leaving the frame | 6 sentences with their "price" | sentence bag |
| 6 | Is it safe, who judges? | rules + FAQ | rules | offset-pair | 5 rules, 6 FAQ | drawn seal |
| 7 | I have a case | file it | the form | statement-band + form sheet | form, what happens next | drawn stamp |

## References and their roles
| Decision | From | Their style (style card) | Mapped to this client / asked |
| --- | --- | --- | --- |
| Pressable controls | ref-0009 Summer Smash | pill buttons, hard offset shadow, press down | round vote/file buttons with --shadow-press that drops to 0 on press |
| Picture world | ref-0021 Mana | drawn world in the product palette around a photograph | SVG grease rings and chili marks around the evidence photos |
| Process motion | ref-0015 Axis | the service seen being done, built on scroll | case stages appear one by one beside the sticky gavel |

## Interactions
| Element | Visitor does | They see or get | Purpose: the customer question it answers | Phone and keyboard |
| --- | --- | --- | --- | --- |
| Hero vote (Guilty as fried / Not guilty) | presses one | their vote added to the demo tally, the bar moves, the notify field opens | "can I do something now?" and the return hook | buttons, aria-pressed, focus ring |
| Notify me of the verdict | types WhatsApp or email, sends | "Noted. (Demo: not connected yet)" | "how will I know how it ended?" | form, label, enter key |
| Docket votes (3 cases) | presses a verdict on any case | that case's count moves by their vote only | "can I judge more?" | buttons, aria-pressed |
| Stamp the verdict (yesterday's case) | presses the stamp | the stamp lands, verdict and sentence revealed | "what does a verdict look like?" | button, aria-expanded; without JS the verdict shows |
| Sentence menu | ticks sentences | they are carried into the filing form | "what can the loser get?" | checkboxes |
| FAQ | opens a question | the answer | remaining questions | details/summary |
| File a case form | writes the charge (280 counter), sends | summons ready (demo), what happens next | "I have a case" | labels, counter announced politely, error state |
| Sticky phone bar | taps Vote or File | jumps to the docket or the form | the action within thumb reach | links |

## Motion spec
Message: the loser buys the gorengan, strangers decide who loses
Signature motion: the red verdict stamp lands on the wrapper sheet (scale 1.5 → 1, rotate −12° → −6°, ink opacity settles) once, when the visitor presses it on yesterday's case; the same stamp lands on a docket case after the visitor votes
Recipes: staged-entrance, reveal-on-entry, state-change, custom: stamp-land (a pressed stamp that lands once; no recipe covers a press-triggered impact). chapter-ground dropped at the build: the colour crossfade was caught mid-way in screenshots (grey ground, low contrast); the verdict section carries its own dark ground instead
Entrance: charge line 1, line 2, sentence, case sheet, exhibit A rise 24px in 840 ms total · reduced: 160 ms fade, no travel
State transitions: vote buttons press (offset shadow → 0, 120 ms), tally bar width 320 ms, notify field opens with height-free reveal 320 ms, FAQ rows open, form idle → sending → sent cross-fade · reduced: instant, content present
Loops: none
Tokens: --dur-fast 140ms; --dur-mid 320ms; --dur-slow 600ms; --ease-out cubic-bezier(.16,1,.3,1); --rise 24px; --stagger 90ms
Choreography: per section heading → sheet → picture, once on entry
Page transitions: none
Reduced motion: content present, travel removed, cross-fades kept under 200 ms

## Not on this page
State emblems, Garuda, "Pengadilan" headers, real court imagery · real names, faces or phone numbers in cases · user counts, ratings, testimonials · app-store badges · a phone mockup hero · a public humiliation sentence · counts that move by themselves

## Imagery plan
| Picture | Shows | Source | Section |
| --- | --- | --- | --- |
| exhibit-gorengan.webp | five grease rings on newsprint, crumbs, a chili, a yellow marker | Higgsfield (nano_banana_3), generated | hero |
| gavel-spatula.webp | a wok spatula on a judge's sound block | generated | how a case goes |
| exhibit-charger.webp | a frayed charger with an evidence tag | generated | docket |
| exhibit-esteh.webp | half-drunk es teh with two straws | generated | docket |
| exhibit-martabak.webp | martabak box, one slice missing | generated | yesterday's verdict |
| sentence-bag.webp | a paper bag of gorengan closed with a rubber band | generated | sentence menu |
Shot list for the client: real case photos sent by users later (with consent), or a styled shoot of the same six objects.

## Council
- Product: vision "small arguments settled in public, by strangers, with a laugh"; outcome friends get a fair-feeling funny ruling within a day; metric share of visitors who return within 24 hours to read a verdict (needs a backend; out of scope); scope in landing page with demo voting, verdict reveal and filing form / out accounts, real voting, notifications, moderation
- Business: AI-judge apps crowd the category and human-vote rivals have no sentence (research #1, roast #9); action that pays a filed case, first action a vote
- Design: 12-column grid broken by tilted wrapper sheets; type ratio ×10; the charge leads every case
- Creative: wrapper paper as the court's stationery; signature the red stamp landing; brand elements wrapper sheet (hero) + stamp and evidence tags (supporting)
- Engineering: stack static HTML + CSS + vanilla JS; component library none; budget ≤ 1,000 KB first load, images ≤ 130 KB each, JS ≤ 12 KB; tokens only
