# Review batch-004: Summer Smash Tennis (home + 5 subpages)

Date: 2026-11-02 (translated to English on 2026-12-20). Captured: home, classes, method, coaches, private-lessons and about (16 minutes, 0 tokens). Jurors: **2 combined AI jurors**, visual + motion and business + customer + story. This is a trial of the economical version: 181 thousand tokens, against about 325 thousand with 5 jurors. Your scores are not in yet. Full data: `batch-004.json`.

## Scores (AI only)

| Clarity | Distinctiveness | Craft | Business | Customer | Story | AI weighted |
| --- | --- | --- | --- | --- | --- | --- |
| 8 | 8 | 7 | 6 | 6 | 6 | **6.8** |

The same pattern again: the visuals are strong, the business weaker. The group-class price is on no page, and private-lesson payment is split across two systems.

## Your notes vs the jurors' findings

| Your claim | Verdict | In short |
| --- | --- | --- |
| A wobbling tennis ball; pictures cut the frame and come out of it | **Confirmed, term corrected** | What leaves the frame are **a drawn racket and ball layered over the photograph** (*frame-break*); the photograph itself stays inside its frame. Measured directly: the ball in the hero **bounces** up and down, and three round icons **spin without end** |
| Icons a bit classic but easy to read | Confirmed, with a correction | The functional icons are simple and consistent (a plus in a yellow circle, a pin, arrows). The "classic" feel comes from the **sticker-style illustrations**: an "ATTENTION" megaphone, a peace sign, an EST 2012 badge |
| Animated text on a circle/wave shape is unique | Technique confirmed; "unique" refuted | The term is **text-on-path**. It is a fairly common pattern. Its value is in what it says: it repeats the method's slogan ("the pathway is the progression") instead of only decorating |
| The map with custom objects is fun | Confirmed, with a correction | An illustrated map with **pins shaped like smiling tennis balls**. The pins have no labels and do not seem clickable |
| The circles give micro-animation | Confirmed, **term corrected** | The spinning circles are a **decorative loop**, not a micro-interaction. The real micro-interaction, measured: **buttons "press down" under the cursor**, because their offset shadow disappears |

**What your notes missed:**
- The motion ignores reduced motion, and there are 58 loops with no pause button.
- Contrast fails on the class-level labels (2.07:1) and on the "spots left" text (3.42:1).
- 12 testimonials are hidden in a slider.
- The business strengths are in the subpages, not on the home page:
  - class cards complete with "1 spot left", filters for age, level and location;
  - a "tell me when registration opens" form;
  - a private-lesson price table with a "best value" column;
  - a level ladder with entry conditions ("can rally 10 times").

## Your five proposed standards, tested against data

| Proposal | Verdict | Data and correction |
| --- | --- | --- |
| 1. Consistent fonts | **Agreed, and it can be put in numbers** | On **9 of 9** sites in the library the pattern is the same: **one text face carries 80–95% of the writing, plus one display face used sparingly (5–20%)**. On the tennis site: Founders Grotesk 82% + Obviously Narrow 18%, consistent across all six pages |
| 2. Micro-interaction and animation make a site alive | **Agreed, with conditions** | Your three favourite sites with heavy animation (Maxima, Resolute, Tennis) **all** ignore reduced motion. Proposal: every button must give feedback (hover, press, focus); a few small loops of the subject's objects are fine, but they stop under reduced motion and have a pause button when they carry text |
| 3. Distinctive elements (radius, clouds, etc.) | **Agreed, with a correction** | Distinctive elements that work are always **taken from the subject's world**: tennis ball and racket, Swehl's arch, Maxima's tilted letters. Clouds or radii that mean nothing to the subject become decoration, and that is a mark of the "AI slop" we want to avoid |
| 4. Human-interaction elements that give a pause | **Please clarify** | Two possible meanings. (a) A human or handmade touch, such as stickers, a peace sign or a smiling ball, that breaks the rhythm so the visitor "stops" and pays attention. (b) Elements the visitor **can use**, such as class filters or a calculator. Taste-skill calls this a "live thing", and in their tests every winning page had one. The tennis site has both |
| 5. Use Unsplash or placeholders when there are no photos | **Agreed that photographs are the main visual; three corrections** | (i) Unsplash photos may be used commercially, but **must not be presented as the client's own** ("our team", "our classes"). The tennis site works precisely because its photos are of real students. (ii) Generic stock photos (people smiling at the camera) are the template look; choose photos specific to the subject. (iii) Placeholders are for drafts only, clearly marked, with a shot list; never in the final result |

Technical notes for number 5:
- Unsplash search needs an **API key** (free, registered with Unsplash).
- From this cloud session Openverse is blocked and Wikimedia rate-limits requests. On your computer everything probably works.
- A tennis-site trick worth copying: **drawn objects layered over ordinary photographs** (frame-break) give the brand a voice without a new photo shoot.

## Proposed taste rules (awaiting your approval)

- **Always:** two type families, one text face (80–95% of the writing) and one display face used sparingly, with one size scale. (proposal 1; data from 9/9 sites)
- **Always:** every control gives feedback on hover, press and focus. (proposal 2; Tennis's "pressing" buttons)
- **Prefer:** one distinctive element from the subject's world, repeated across the whole page, for example an object that leaves the photo frame, a map marker, or a section divider. (proposal 3)
- **Prefer:** photographs as the main visual: the client's own first; if there are none, licensed photographs of the subject's world (Unsplash with an API key, open collections), credited and never presented as the client's own. Placeholders only in drafts, with a shot list. (proposal 5)
- Proposal 4 awaits your explanation.

## Library candidates

| Pattern | Function |
| --- | --- |
| A palette taken from the sport: ball yellow, court green, cream | The brand is recognised before the logo is read |
| A drawn racket and ball leaving the photo frame | A brand voice over ordinary photographs |
| Pill buttons with an offset shadow that "press down" under the cursor | Buttons feel pressable, consistent on every page |
| A text-on-path band carrying the method's slogan | A section divider that also repeats the message |
| Map pins shaped like tennis balls beside the list of locations | Shows the coverage in the brand's language |
| Sticker-style illustration (megaphone, peace sign, badge) | Pauses and character between sections |
| Class cards: level, location, schedule, "N spots left", REGISTER; with filters | Answers "is there a class for us, when, and near where?" |
| A "tell me when registration opens" form | The page does not dead-end when classes are full |
| A private price table: group size × number of lessons, a "best value" column | Volume discounts read at a glance |
| A level ladder with entry conditions | Visitors can place themselves without asking |

## Questions for you

1. **Two scores** (visual, ready to ship). Remember my earlier request: use a wide range.
2. Proposal 4, "human interaction": do you mean (a) a human touch such as stickers and characters, (b) interactive elements the visitor can use, or both?
3. The four proposed taste rules above: agree, change or reject?
4. Shall I build a photo-finding tool (Unsplash with your API key, plus open collections) that records licences and credits?
