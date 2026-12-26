# Handoff

Read this first if you are a new session, a different model or a different AI tool picking up
this project. It is kept up to date at every milestone. Last updated: **2026-12-26** (standards, WCAG 2.2 checks, research depth, logic fixes §5m; lean effort §5l; automated scanning, labels and the judge measured §5k; the shadow juror §5j; everything in English §5i; speed, design fundamentals, batch-016 §5h; start here §0; the state on one page §0b; batch-015, composition and dials §5g; the floor from the owner's five reasons §5f; motion recipes, fast reader, batch-014, blind verdict §5e; pictures and batch-013 §5d; skill audit §5c; slop blind test sent; Fable 5.2 advice; plan to move to the owner's machine for ~15k mobile screens: see §5b and §6).

## 0. Start here (written so a smaller model can continue)

The owner plans to move this project to a cheaper model. If that is you: do not try to hold the
whole file in mind. Read this section, then only the section the task needs. When a script refuses
a step, do what its message says. When unsure, ask the owner one plain question in English.

**What this is.** A Claude skill in `skill/design-director/` that designs and builds web pages. The
owner judges by eye; their bar is high (they score sites like Mana Yerba Maté 9.5). The skill is
not there yet: on 2026-11-12 the owner rejected all five test pages, two of them made by the skill.

**Rules you must keep (CLAUDE.md):**
1. Answer the owner in English (switched from Bahasa Indonesia on 2026-12-20, owner's request). Use "they" for the owner. Be neutral; say when they are wrong.
2. Say plainly what you did not verify.
3. After changing any script: `cd skill/design-director && npm test` (10-15 minutes; run it in the
   background). One check is a known flake: "the kit demo passes the inspector" sometimes fails with
   `layout-shift`; run `node scripts/inspect.mjs kit/index.html --allow kit-sample,system-font-only`
   alone, and if that is clean, say so and go on. Any other failure is real.
4. Commit and push to the branch your session names (2026-12-20: `claude/wonderful-thompson-mj7xgh`;
   before that `claude/affectionate-cray-t2nlj1`, same history up to commit 5d8de9c). Never open a pull request unless asked.
5. Update this file at every milestone (add a dated block under §5, update §6).
6. Every change to the skill goes in the module that owns the topic, is listed in SKILL.md's tables,
   is enforced by `progress.mjs` or a check when it is a rule, and has a selftest. No loose files.
7. Never: ask for or paste API keys in chat · commit keys · scrape unsplash.com · work around bot
   protection · copy a reference's code or assets · invent testimonials, numbers or logos · spawn
   subagents unless the owner asks · commit the owner's private screens (the repo is public) ·
   edit `.design/progress.json` by hand.

**Where things are** (`skill/design-director/`):

| Need | File |
| --- | --- |
| How a run goes, all tables | `SKILL.md`, then `modes/create.md` |
| What every page must have (the owner's five reasons) | `rules/floor.md`, `scripts/floor.mjs` |
| Speed on a phone (LCP, weight, pictures, fonts, loaders) | `rules/objective.md` → Speed, `scripts/speed.mjs` (also inside `inspect.mjs`), `photos.mjs fit` |
| Design fundamentals (leading, grouping, focal point, focus, …) | `rules/fundamentals.md`, measured in `scripts/lib/measure.mjs` and `inspect.mjs` |
| Layouts that are not rows and columns; the layout and brand dials | `rules/composition.md`, `rules/visual-dials.md` |
| Pictures: stock, free AI drafts, designed placeholders, no pictures | `rules/illustration.md`, `scripts/photos.mjs`, `scripts/placeholder.mjs` |
| Motion that can be reused | `motion/functions.md`, `motion/recipes.json`, `scripts/motion.mjs` |
| Brand elements | `brand/method.md`, `modes/brand.md` |
| Taking in a reference | `library/intake.md`, `scripts/read.mjs` (fast), `scripts/capture.mjs` (full) |
| The owner's taste rules | `team/taste.md` |
| Judging | `rubric/jury.md`, `rubric/critic.md`, `rubric/council.md` |
| Admin screens and tables | `modes/app-screen.md`, `admin/` |
| Tests | `scripts/selftest.mjs`, fixtures in `evals/fixtures/` |

**Common jobs, step by step:**

*The owner sends reference links (with or without scores).*
1. Next free ids: look at the last `data/references/batch-0NN.json` (now batch-019, ref-0188; the next is batch-020, ref-0189). For an automated scan without the owner, follow `library/labels.md` → How labelling runs.
2. Write `data/references/batch-0NN.txt` with `<id> <url>` lines.
3. `node skill/design-director/scripts/read.mjs <url> --out data/references/captures/<id>` for each
   (20-45 s; it presses consent panels and "enter" buttons by itself). Read `read.md` and look at
   `read-sheet.png`. If the sheet shows only a loader, say so; do not guess what is behind it.
   Then `node skill/design-director/scripts/speed.mjs <url> --out data/references/captures/<id>/speed.json --quiet`
   (about 30 s) and copy its numbers into the entry's `speed` block (shape in `batch-016.json`).
4. Write `data/references/batch-0NN.json` (copy the shape of `batch-015.json`): business, sector,
   scores 1-10 for business, customer, story, clarity, distinctiveness, craft, `library_candidates`,
   `avoid`, `motion_notes`, `speed`. Record the owner's scores and their words verbatim in
   `data/references/jury/batch-0NN/owner.json`.
5. Map each motion worth keeping to a recipe: add the reference to that recipe's `seen_in` in
   `motion/recipes.json`.
6. `node skill/design-director/scripts/library.mjs build`, write `batch-0NN-review.md` in English
   (copy the shape of `batch-016-review.md`), commit, push.
   Run from the repo root: `capture.mjs --out` is relative to the current folder.

*The owner asks for a page.* Follow `SKILL.md` from "Start every run". Do not skip steps; the
scripts enforce them. Run `floor.mjs` before the gate.

*The owner gives feedback on taste.* Record their words verbatim (in the batch's `owner.json` or a
dated block here), then propose the rule for `team/taste.md` with its source. Their own explicit
rules go in directly; your inferences wait for their approval.

**What the owner expects next** (see §6 for the full list): a page that clears the floor, is
composed (not rows and columns), carries the brand, and uses pictures and motion recipes, compared
blind against the old one. Nothing built since the blind test has been shown to the owner as a
page yet: that is the first job.

**Judgment needed** (a smaller model should slow down or ask here): scoring references; writing a
new motion recipe; deciding a reference picture passes the quality bar; any change to
`progress.mjs`.

## 0b. The state on 2026-12-20, on one page

**Verdict so far.** The skill enforces a careful process and honest content, but its pages do not
meet the owner's bar. Evidence: the blind test (all five pages rejected, the two skill pages among
them); the owner scores their favourite references 9+ while the jurors give 6-7.5. Since the blind
test seven things were built to close the gap, **none of them proven on a real page yet**:

| Built | Where | Enforced by | Proven? |
| --- | --- | --- | --- |
| The floor: content, visitor facts, interaction, shape, layout, composition, brand, pictures | `rules/floor.md`, `floor.mjs` | `done brief` (Visitor facts), `done gate` (floor.json, misses answered) | Calibrated on rejected pages and references; no page built to it |
| Composition: six moves, twelve named compositions, layout dial | `rules/composition.md`, `rules/visual-dials.md` | the floor's `composition` measure | Measure separates admired sites (57-80%) from rejected pages (0-17%); no page built |
| Brand strength dial and the question for brand-led sectors | `rules/visual-dials.md`, `rules/brief-interview.md` | the floor's `brand` share (40% basic, 70% strong) | No run |
| Motion recipes (12) with tested demo | `motion/`, `motion.mjs` | `done spec` (Recipes line) | Demo passes the inspector; no page built |
| Pictures: stock (5 providers), free AI drafts, designed placeholders, no-picture path, quality bar | `rules/illustration.md`, `photos.mjs`, `placeholder.mjs` | inspector INFO, `done deliver` | Tools tested; picture quality without a key is weak |
| Visitor walk in the copy step | `copy/method.md` §6 | `done copy` (5 rows) | No run |
| Fast reference reader with motion facts | `read.mjs`, `library/intake.md` | - | Used on batch-014, 015, 016 (20-46 s a site) |
| Speed on a lab phone (Slow 4G, CPU 4x): LCP, title seen, weight by type against the spec's budget, pictures, fonts, blocking scripts; `photos.mjs fit` (WebP + srcset) | `rules/objective.md` → Speed, `lib/speed.mjs`, `speed.mjs` | inspector FAIL/WARN → `done gate` | Calibrated on 16 references (batch-016) and the kit (314 → 162 KB); no page built |
| Design fundamentals F1-F9 (leading, caps tracking, centred text, heading proximity, focal point, button colours, heading widows, keyboard focus) | `rules/fundamentals.md`, `lib/measure.mjs`, `inspect.mjs` | inspector WARN; focus-visible FAIL → `done gate` | Fixture catches all nine; kit, motion demo and clean page pass; no page built |

**What is enforced on every page run** (`progress.mjs`; a smaller model cannot skip these): brief
with Materials, Visitor facts (6+), Product part → research → strategy → roast with answered points →
direction with a brand kit → spec with Interactions, a Motion spec (Message, Recipes, Entrance, State
transitions) and the Council sign-off → copy with voice, copycheck and three reader tests (visitor
walk of 5 rows) → build → reason roast (every element has a job) → gate (inspector 0 FAIL, the floor
measured and every miss answered; speed and keyboard focus included in the inspector) → look (jury at standard and above, engineering review, fit to the
dials) → deliver report (Alasan desain, Supaya lebih bagus, stand-in pictures, sample UI).

**Data.** 43 judged references (`library/index.json`; batches 001-016), admin patterns
(sidebar, modal, table, login), mobile choice patterns, 12 motion recipes linked to 20 reference
sightings. Owner scores exist for batches 002-013 (some pending, §6); batch-014, 015 and 016 have none.
Batch-016 also carries a lab speed block per site.

**Tests.** `npm test`: 200 checks, all passing on 2026-12-26 (187 on 2026-12-25; +13 for the WCAG 2.2 checks, research depth, approval order and named layout shifts; the kit demo's shift is intermittent, §5m) (147 on 2026-11-16; +22 for speed, photos fit and the fundamentals). One known flake (kit demo, `layout-shift`); see §5.

**What is not verified, in one list:** that clearing the floor satisfies the owner · that the motion
recipes and compositions lift a real page · Pexels and Pixabay with a real key · the licence of the
free AI drafts · standard and thorough run costs with the council (estimates) · the engineering
review on a real run · jurors' scores against the owner's (they run 2-3 points low) · phone views of
several references (loaders only) · examples in `examples/` against today's checks (they predate
them and would not pass `done gate`) · the speed check's numbers against real phones (lab only; the
4x CPU factor assumes a fast host and was not calibrated on this container) · the fundamentals'
thresholds marked "team" or heuristic (focal point 1.25x, proximity 1.2x) on many real pages.

## 1. Goal

Build a skill (`skill/design-director/`) that makes AI-generated web design clearly better than
the default "AI slop", and better than the open-source **taste-skill v2** (Leonxlnx/taste-skill,
MIT). "Better" is judged by the owner's design team in blind votes, not by the model.

The owner's definition of good design (do not drift from it):
- it answers the **business** (the action that pays) **and** the **customer** (their questions,
  fears, words), joined by a **storyline**, not only aesthetics;
- decisions are **backed by research**, and the research is returned to the user;
- the plan is **roasted** before building, and the roast may change the direction;
- results are judged by **several expert AI jurors plus human jurors**, not one critic.

## 2. Working agreement with the owner

The owner (Indonesian; asked on 2026-12-20 for English only, in answers and documents) asked for this
explicitly:
- Act as a precise **AI and prompt engineer**. Stay neutral, chase the goal, **no sycophancy**.
- **Correct the owner when they are wrong** and say why; their notes and ideas are input to be
  checked and improved, not instructions to copy.
- Be honest about what was not verified (no access, no data, simulated steps).
- **Keep this handoff current** at every milestone, in enough detail that another model or AI can
  continue without the chat history.

## 3. Current state (v0.2 + jury)

Done and tested (`cd skill/design-director && npm test`):
- Skill core: `SKILL.md` router; modes create, site, section, review/restyle/redesign, app-screen.
- Mandatory steps in every mode: **research → strategy → roast** before direction
  (`research/method.md`, `strategy/method.md`, `roast/method.md`). Gates: brief, strategy,
  direction, choose (improve modes), final.
- **Jury** (`rubric/jury.md`, `scripts/jury.mjs`): art director, conversion strategist, customer
  researcher, brand/story strategist, interaction-motion-accessibility engineer (+ optional
  front-end engineer). AI and human votes blended 50/50 when humans vote; accessibility vetoes
  cannot be outvoted; taste ties go to humans; per-juror calibration against humans.
- Scripts (Node 18+, Playwright): `progress.mjs` (step order, gates, turn back, refuses research
  without sources and unanswered roasts), `draw.mjs` (deals 3 directions from the seed library
  copied from taste-skill, MIT, see `THIRD_PARTY_NOTICES.md`), `inspect.mjs` (real browser at
  1440/768/390, accessibility + AI-default checks, design inventory, scrolled viewport
  screenshots), `lint.mjs` (stock copy EN/ID, placeholders), `jury.mjs`, `selftest.mjs`.
- Rules: objective, AI defaults, copyright, precedence, Indonesian copy; motion as UX.
- Excel template for collecting references and test briefs: `templates/references-and-briefs.xlsx` (English since 2026-12-20; it was `referensi-dan-brief.xlsx`).
- Examples: `examples/senyum-dental/` (full v0.1 run with page and design log),
  `examples/senyum-dental-v2/` (research → strategy → roast, stops at the strategy gate).
- Specs and rationale: `docs/SPEC.md` (§1–24).
- Team guide (claude.ai Doc, private): "Prompting Claude for Design: A Team Guide",
  https://claude.ai/artifact/L4QfVHybTmdhTvg4KKhEVv. Explainer page:
  https://claude.ai/artifact/SSVpDi4o3ce1emXfnu5Rpy.

Batch-001 (done 2026-10-30, awaiting the owner):
- Three sites the owner sent with notes (playfolly.com, replay.ai, scotchpos.com), captured with
  `inspect.mjs` (`data/references/captures/`), judged by five AI jurors
  (`data/references/jury/batch-001/`), reconciled in `data/references/batch-001.json` and the
  readable `data/references/batch-001-review.md` (in English since 2026-12-20).
- Result: of the owner's 10 claims, 3 confirmed, 5 confirmed with corrections, 2 contested; all
  three sites carry an accessibility veto; the notes were aesthetic only and missed the business
  and customer gaps the jurors found. Waiting on: the owner's 1–10 scores (human juror) and answers
  to the questions at the end of the review.
- Lessons fed back into the skill: the inspector now tracks text seen during the scroll (fixes
  false "hidden content" on reveal-and-hide pages, closed menus and hidden duplicates); a search
  snippet gave Playfolly the wrong business model ("configurator"; it is a waitlist), which is why
  research must open its sources; motion can only be judged live, so the motion juror observes the
  page in a browser.

Batch-002 (done 2026-10-30, owner answered 2026-10-31): Maxima Therapy (home + 3-18 page, same
template) and Future. Reconciled in `data/references/batch-002.json` and
`data/references/batch-002-review.md`. AI weighted vs owner: Maxima 5.0/9 and 4.7/9 (gap > 4),
Future 6.9/8. Key finding about the owner's taste across six references: their scores follow
distinctiveness and art direction, not business or customer. Proposed: from the next batch the
owner gives two scores (visual; would-ship-to-a-client), and six team-taste rules.
Owner's answers (2026-10-31): Maxima stays 9 "because the animation is smooth" (so the owner's
single score measures art direction and motion feel, which confirms the need for two scores);
"ya tidak masalah, kenapa tidak" was read as approving both the six rules and the two-score format
(the owner was told to correct this reading if wrong). The six rules are now in `team/taste.md`;
`jury/batch-002/owner.json` records the answers.

Batch-003 (judged 2026-10-31, owner scores pending): swehl.com (ref-0007) and theresolute.ai
(ref-0008), notes from the owner, no scores. AI weighted: Swehl 5.8, Resolute 4.9 with two vetoes
(motion ignores reduced motion + endless text with no pause; unsourced health claims and a
misspelt "HIPPA" badge). Owner's notes: Swehl's "fixed-bottom CTA with circular radius" merged the
hero pill buttons (not fixed) with an arched newsletter pop-up that covers the hero after 1 s;
Resolute's "page transitions" are section transitions on one page; Swehl's "unique scroll" was
contested by three jurors (no library) but confirmed by the motion juror and a measurement (4
full-screen sticky panels, CSS curtain reveal). Review: `data/references/batch-003-review.md`; four
questions to the owner at its end. Third batch in a row where the owner's motion claims need
correction: the owner judges motion by feel, which nobody measures yet.

Owner answers for batch-003 (2026-11-01): 9.5 visual and 9.5 ship for both sites (recorded in
`jury/batch-003/owner.json`; blended: Swehl 7.9, Resolute 7.5, gaps 3.3 and 3.9; Resolute's vetoes
stand). The owner meant the arched-top newsletter pop-up (they like the shape), section
transitions while scrolling, and "smooth" = no stutter. The owner was told plainly that identical
9.5/9.5 scores do not yet separate taste from client-readiness, that "ship 9.5" contradicts the
evidence and the team's own approved "Never" rule, and that 11 references scored 8–9.5 carry little
ranking information; proposed: rank within each batch plus anchors (5 = tidy agency site, 9+ = top
5%). Waiting for their reply.

Smoothness (2026-11-01): `lib/smooth.mjs`, `scripts/smooth.mjs`, also inside `evidence.mjs` and the
digest. It measures frame times during a trackpad-like scroll against a plain page on the same
machine, plus long tasks (script blocking) and the WebGL renderer. This container renders with
SwiftShader (no GPU) on a slow CPU, so results rank pages by weight and are not what a laptop
shows. Measured: Playfolly 57.7 fps / 0 long frames, Scotch 54.7/0, Swehl 47/4, Future 44.7/13,
Maxima 3–18 38.5/22, Maxima 34.3/37, Replay 17.5/55, Resolute 1.9/237 with scripts blocking 81%
(plain page about 59.6/0). The owner was asked to run `smooth.mjs` on their own machine (with and
without `--cpu 4`).

Library the skill reads (2026-11-01): before this, `modes/create.md` pointed at
`library/index.json` but it did not exist, so judged references reached the skill only through
`team/taste.md`. Now: `style.mjs` writes a style card per capture (palette, type, shape, spacing,
motion, tags, doNotCopy); `library.mjs build` turns judged batches + style cards into
`skill/design-director/library/index.json`; `library.mjs find <words> --tags ...` returns the
closest references at the direction step; `modes/create.md` says: read the style, adapt
structural roles to the brand without asking, ask the user when the reference's visual style
conflicts with the brand, needs what the client lacks, conflicts with another reference or carries
a forbidden tag; never copy `doNotCopy`. Owner's request: "every time you save, read its style so
it can adapt or be asked to the user" (interpreted as: every stored reference).

First comparison, with vs without the skill (2026-11-01): one prompt ("Buatkan sebuah landing
page untuk wedding organizer"), two pages, a blind A/B artifact for the owner
(https://claude.ai/artifact/SxMfddTJtPUESjwoPxi7FG; A = no skill, B = with skill, random).
Files and the full skill run in `examples/wedding-organizer-compare/`. Measured: no-skill 4 inspector
FAIL and invented proof (320+ weddings, 4.9/5, named testimonials); with-skill 0 FAIL, no invented
proof, story built on research (2024-2025 WO fraud case → trust and money flow). Cost: no-skill
about 5 min / 83k tokens; with-skill about 40 min, subagents 148k tokens plus the main session
(not measured). The no-skill page has more features and an illustration and may well win on
first-glance visual; the owner's verdict is pending. Inspector bugs fixed in this run: smooth
scroll measured mid-scroll; elements measured under a sticky bar (now centred first); the style
tag hung the no-JavaScript check.

Why the first with-skill page looked weak (diagnosed 2026-11-01, told to the owner): the team's
taste was loaded but never enforced. Measured with the new `fit.mjs` against
`team/visual-defaults.json`: it missed all four dials (2 calm colours instead of bold; type ratio
x4.6 vs the owner's favourites x6.3-x24; no imagery at all; no scroll story); quick effort skipped
the hero best-of-3; autopilot meant no human at the direction gate; critic weights favour business
and story. Built in response: `rules/visual-dials.md` (dials + presets from the library + how to
guide the user), `team/visual-defaults.json`, `scripts/fit.mjs`, `rules/illustration.md`
(flat SVG from the subject + shot list), imagery detection in evidence/style, progress.mjs
requires `targets.json` at direction and a Fit section for misses at the look, critic cap,
"Supaya lebih bagus" list at the final gate. Owner said yes to "point 2" (build these and redo the
WO page at standard effort with them choosing); the critic-weight question was not answered, so
weights are unchanged.

Second wedding run (standard effort, guided gates), delivered 2026-11-01:
`examples/wedding-organizer-compare/v2/` (design/ holds brief, research v3 with 7 sources, strategy
v3, roast + response, directions, targets.json, skeleton notes, spec, copy, hero jury, look jury,
critique, deliver.md; build/ holds the generator: parts.py drawings + tokens, heroes.py, page.py).
Owner's answers at the gates: "Setuju brief dan strategi. Arah A. Dial: warna kalem, huruf tegas
x6, gambar ilustrasi, gerak cerita, harga dekat tombol ya." (calm colour differs from the team
default; logged as the user's instruction). Skeleton caught three structure problems (price too
late, clock before its heading, wrong clock without JS). Hero best-of-3: C (clock card) chosen 5/5
by the jury (about 59k tokens per juror). Look: 7.7 (clarity 8, distinctiveness 7, craft 7,
business 8, customer 8, story 8), no veto (about 66k tokens per juror with the digest brief, down
from 105-164k). Fixes: crew-by-guests table under the price cards, stages bar, phone sticky bars
no longer stack, font sizes 17 → 13. Not fixed by rule: proof of quality (never invented) → first
item of "Supaya lebih bagus". Fit 5/5, inspector 0 FAIL, 60 fps.
Measurement fixes found in this run: colour families now counted by clustering hues (tints of
one hue are one colour; 30° buckets split a teal family), pinned clock computed on every scroll.
Three-way blind test (A = run 2, B = no skill, C = run 1, random):
https://claude.ai/artifact/B4UxMgyAhNq2AroTQVGr3G (copy in `examples/wedding-organizer-compare/three-way/`).
Fit against the owner's dials: run 2 5/5, no skill 4/5, run 1 2/5. Waiting for the owner's scores
and the final-gate approval of run 2.

Taste-skill comparison (2026-11-01, owner asked "coba buat dulu dengan taste skill"): tasteskill v2.1.5
(commit 12af471, MIT) run by a fresh agent with the same prompt, autopilot choices listed in
`examples/wedding-organizer-compare/taste-skill/choices.md`. Correction of an earlier claim to the
owner: taste-skill v2 does have a real-browser inspector and a look-and-fix loop; it has no
per-project research, roast, multi-expert jury or team taste. Result: "Janur" WO Yogyakarta,
page-is-the-object (tabbed folders), credited museum photos, interactive rundown, no invented
proof; its own critic 7.4. Our measures: 1 FAIL (phone link tap target), fit 3/5 against the
owner's dials (photos not illustration, type x5.5), 58.5 fps / 0 long frames, at least 326k tokens
(the agent hit the account's 5-hour usage limit mid-run and was resumed; the part before the
interruption is not in that number), 88 steps, over 30 minutes. So taste-skill is not cheap
either; our run 2 subagents were about 630k plus the main session.
Four-way blind test (same URL as the three-way, version 2): https://claude.ai/artifact/B4UxMgyAhNq2AroTQVGr3G
— A no skill, B run 1, C run 2, D taste-skill (reshuffled so no version keeps its old letter).
Waiting for the owner's scores.

Variants and auto-grouping (2026-11-02, owner asked for a forced option to make several variants and
deliver the best or let the user pick, and for references to be grouped by the AI on its own):
- `progress.mjs init ... --variants 1-3 --choose user|jury` (thorough defaults to 3). Build refuses
  until `.design/variants/v1..vN/index.html` exist; the gate needs each variant's own inspection
  with 0 FAIL; the look needs `.design/variants/choice.json`, and `approve variant` when the user
  chooses. `scripts/compare.mjs` makes the side-by-side page (desktop/phone, scores, pick, reply to
  copy; `--blind` hides names). Create mode documents it ("Variants"); SKILL.md asks once
  "Satu versi, atau 2-3 varian untuk dipilih?".
- `library.mjs build` now assigns each reference a sector (from its business line, or an explicit
  `sector`) and a style group (six dimensions: surface, colour, type, imagery, motion, shape;
  grouped by each group's core so groups cannot drift by chaining). `library.mjs groups` prints
  them. With 8 references most groups have one member; groups become meaningful from about 5
  references per sector. Imagery dimensions are missing for references captured before imagery
  detection existed (re-run evidence.mjs to fill them).
- Taste-skill study, read from its own references/research.md (told to the owner): a one-off
  study (248 gallery sites, captured with headless Chrome, scored by 21 model reviewers with
  Awwwards weights), frozen into rules and 20 directions; per project only a subject inventory.
  Its own test table shows the baseline (no skill) usually scored higher with its single model
  juror; its measured win was 0 inspector FAILs vs 8-13. Worth adopting (MIT, with attribution):
  the "live thing" rule, assets.mjs (open-collection pictures with licences and credits), a
  minimum motion count. Not done yet; owner not yet asked to decide.

Guiding the user and choosing early (2026-11-02, owner: variants are for the user to choose,
which should cut process; guide the user to what they want so results scope down, not random):
- Told the owner: the saving comes from choosing early from cheap first-screen sketches, not from
  building 2-3 full pages and choosing late.
- `rules/brief-interview.md`: one guiding message before the brief gate, at most five questions
  with choices and a recommendation (who and what for; 1-3 liked sites and 1 disliked; three
  feeling words from a list; what exists; what is ruled out); "terserah" → team defaults.
- `scripts/dials.mjs suggest <liked capture dirs> [--dislike dirs]`: liked sites → suggested dials
  with agreement counts and "not a differentiator" notes when disliked sites share a value, plus
  things to avoid; writes `.design/targets.suggested.json` for the direction gate.
- Direction gate (guided): first-screen sketches per direction (`.design/directions/sketch-*.html`)
  shown with `compare.mjs`; `progress.mjs` refuses `done direction` without at least two. When the
  user chose from sketches: hero best-of-3 skipped, look at standard effort with two jurors (art
  director, customer researcher). Estimated effect on run-2-style cost: subagents from about 630k
  to about 130-200k (no hero jury; 2 look jurors) plus sketch building in the main session;
  not yet measured.
- Full-page variants remain for thorough effort or on request; user chooses unless autopilot.

Batch-004 (2026-11-02): Summer Smash Tennis (ref-0009, home + classes, method, coaches,
private-lessons, about; ids ref-0009-<page>), sector health (sport). Captured with capture.mjs in
16 minutes. Jury: first use of two combined jurors (visual-motion; business-customer-story),
87k + 94k tokens. Scores 8/8/7/6/6/6, weighted 6.8, no veto. Owner's five notes: frame-break and
bounce/spin confirmed with corrected terms (measured live: ball bounce, three spinning icons, buttons
lose their offset shadow on hover = the real micro-interaction); text-on-path "unique" contested;
map markers confirmed. Owner also proposed five standards; evaluated with library data: fonts
(9/9 sites: one text face 80-95% + one display face) agreed and quantified; motion agreed with the
reduced-motion condition (all three heavy-motion favourites ignore it); unique element agreed if
drawn from the subject; "human interaction" ambiguous, asked; photos as key visual agreed with
corrections (Unsplash never presented as the client's own, no generic stock, placeholders only in
drafts). Four taste rules proposed in `data/references/batch-004-review.md`, pending approval.
Photo sources from this cloud session: Unsplash images downloadable but search needs an API key,
Openverse blocked, Wikimedia rate-limited. Owner asked whether to build a photo finder.

Owner's answers on batch-004 (2026-11-02): Tennis visual 9, ship 9 (blended final 8, AI 7, gap
2). "Human interaction" = interactive elements the visitor operates (before/after slider,
clickable map, hover reveal, play to see detail). Approved the four proposed rules; the fifth
(interactive element) added from their explanation. `team/taste.md` now has Always: two type
families (text 80-95% + display), control feedback on hover/press/focus; Prefer: one signature
element from the subject, at least one element the visitor operates, photographs as the key visual.
The older "flat illustration" Prefer was reconciled: illustration layered over or beside photos,
alone only without an honest photo; `team/visual-defaults.json` imagery default is now `photo` and
it has `fonts: 2` (fit.mjs checks families with 3% or more of the text).
Owner said "Unsplash is free, put it in the skill": corrected — the photos are free under the
Unsplash License, but API search needs a free access key. Built `scripts/photos.mjs`
(search/get/credits; Unsplash with UNSPLASH_ACCESS_KEY, Openverse and Wikimedia Commons without a
key; contact sheet to look before choosing; credits file; Unsplash download_location triggered and
hotlinking advised on live sites). Not verified live in this cloud session: Openverse 504 via the
proxy, Commons 429, no Unsplash key. Run with NODE_USE_ENV_PROXY=1 behind a proxy.
Also fixed: jury.mjs treated a veto field reading "none ..." as a veto.

Batch-005 (2026-11-02): first negative example from the owner, A-Rete Academy (ref-0010, one
page), owner 4/4 with five reasons. Two combined jurors (72.7k + 74.1k tokens): 4/5/3/4/4/6,
weighted 4.3, accessibility veto (about 2.1:1 on content and the apply button). Blended 4.2,
AI-owner gap 0.3: closest agreement so far. Measured the owner's reasons: fixed 280x183 logo
(about 20% of screen height) riding over content; photo rows touching a band with about 320px
empty at each side; display sizes jumping 65/53/35/150/115/35/30/50... (ten display sizes, same
role at 35/50/53px); five DIN cuts plus a serif italic; 32 contrast failures. New inspector checks
(lib/measure.mjs, tested on the slop fixture): `display-sizes` (more than 5 sizes of 24px+ on
desktop) and `fixed-cover` (fixed/sticky element that is not a bar or a pinned panel, over 3% of
the screen). Critic caps Craft at 6 for display sizes without a scale, a fixed cover, or no
spacing rhythm. Four Never rules proposed in `data/references/batch-005-review.md`, pending.

Batch-006 (2026-11-02): ERLY (ref-0011, skincare) and Sunny Within (ref-0012, supplements), home
pages; owner visual 6 / ship 8 for both: first real use of the two scores (jury.mjs reported
"would ship it although the look is not their taste"). Two combined jurors judged both sites in
one pass (78.4k + 76.6k tokens). ERLY AI 5.1 (business 4: home shows no prices or reviews), blended
6.5, gap 3, partly our capture's fault: the owner's screenshot was the shop page with prices;
intake.md now says to capture the selling pages too. Sunny AI 6.2, blended 7.1, copy veto for
unsourced health claims. Measured: ERLY images 63% of page area, text 5%, display x1.9 (owner's
"big image, small text, big space" confirmed); Sunny radii 30/40/55px on cards, 8/10px on
controls, about 10 values ("large" yes, "consistent" no). Proposed (pending): Prefer one or two
radii (large for cards and images, small for controls).
Measurement fix: font cuts (RegolaMedium, Din-Condensed-Regular, DMSans-Light) are grouped into
one typeface in lib/measure.mjs (`typefaces`, used by font-count) and in style.mjs (also for old
reports); all style cards refreshed. The owner then delegated the pending decisions ("saya
percayakan ke kamu dulu", 2026-11-02): Claude adopted the four batch-005 Never rules (fixed logo or
badge that is not a bar; display sizes without a 3-4 step scale; all-caps paragraphs or text under
16px; pictures touching a band with wide side gaps / no spacing rhythm, full-bleed fields allowed)
and the batch-006 radius rule as Prefer (one or two radii). Each is marked in team/taste.md as
"decided by Claude on the owner's delegation, owner to review": tell the owner at the next chance
and revert any they reject.

Batch-007 (2026-11-02): Quite Nice (ref-0013, prebiotic oatmeal, sector food), home + product
(ref-0013-product) + science (ref-0013-science) pages captured; owner visual 9 / ship 9. Two
combined jurors (84.8k + 78.4k tokens): AI 6.6 (distinctiveness 8, craft 7, clarity 6, business 5,
customer 6, story 7), blended 7.8, gap 2.4, almost all business (home has no price, rating or
fibre/protein facts; a "Farewell Sale 70% off" in a 36px bar; site likely winding down). Measured
live: flavour cards swap the packet for a finished-bowl photo on hover (not a flip; hover-only, so
no phone path), benefit rows open a drawer with mechanism + journal citations, "We're Picky" rows
change colour and open on click; hero leaves are raster cut-outs (inspector counts them as photos:
a known gap). Owner's "neutral colour" corrected: 2 colour families but saturated full-bleed
fields; second owner-9 with a calm hue count, so the colour default "bold" is one path, not the
only one (default unchanged; watch it). On the owner's explicit request the skill now records that
every interaction needs a meaning and a purpose: team/taste.md Always rule (also works by tap and
keyboard, as both jurors added); modes/create.md spec template has "## Interactions" (element,
visitor does, they get, customer question, phone/keyboard) and progress.mjs refuses `done spec`
without it (selftest); motion/functions.md "Interactions: meaning before movement"; critic pass 14
and a Craft cap of 6 for interactions that reveal nothing or hover-only decision content.
Inspector fix: `fixed-cover` skips full-screen fixed wrappers with pointer-events none that paint
nothing (closed drawers) and counts only the on-screen area (fixture in clean.html, selftest fails
without the fix). Process lesson: inspect.mjs deletes every PNG in its folder, including evidence
sheets; after re-running inspect, re-run evidence.mjs too (or capture.mjs). capture.mjs resolves
`--out` against the working directory: run it from the repo root.

Reason roast (2026-11-04, owner: "banyak AI cuman sekedar menaruh UI tapi tidak paham apa yang dia
taruh, terkadang hanya estetika atau elemen tidak berguna"): new step `reason` after build (create,
site, section), after fix (restyle, redesign) and after before (review), not skippable at any
effort. `scripts/elements.mjs <page> --out .design/reason` photographs the page with every element
numbered (E01 …; headings, text, actions, images, icons, cards with their contents, lists,
disclosures, forms, marquees, badges, shapes), one picture per section at 1440 and the phone pages
at 390, and writes elements.json + elements.md with hints: decorative, moves-endlessly, repeated
(duplicates in one section collapsed to ×N), number-claim, generic-copy (rules/lint-words.json),
emoji, same-as-siblings, eyebrow, no-label, hidden-on-phone. `rubric/reason.md`: a separate
subagent at standard/thorough (self at quick, marked not independent) answers four questions per
element (what it is, its job and for whom, what is lost without it, true and specific to this
client) with a verdict keep/fix/merge/cut; "looks nice" is not a job unless it carries the idea
named in the spec. progress.mjs `done reason` refuses unless every element ID has a row ending in a
verdict and, when anything is fixed/merged/cut (not in review mode), a "## Response" section;
per variant with variants. Team Never rule added (owner's words as source); critic pass 15.
Selftest: elements on slop.html (sections, phone pages, 5 flags) and the progress checks. Tried on
the WO run-2 page (67 elements; flags its six all-caps eyebrow labels over headings, the nav hidden
on phone), Sunny Within live (73 elements after collapsing its marquee duplicates) and Quite Nice
live. Not measured: the roaster subagent's token cost and whether its verdicts match designers'.
Quite Nice closed between 2026-11-02 and 2026-11-04 (home now "Quite Nice is now closed"): the
batch-007 capture is the only record; recorded in batch-007.json `site_status`.

Owner's roast of the skill (2026-11-05; owner agreed to items 2, 4, 6, 7 of Claude's list; item 1,
the blind eval harness, comes next):
- **6, substantive checks** (progress.mjs): roast needs 3+ numbered points each answered
  Accepted/Rejected with the change; research 3+ sources; spec interactions each name a customer
  question; reason Response names every fix/merge/cut ID and cut elements are checked gone on a
  second photograph (`reason/after/elements.json`); look at standard needs 2 AI juror files
  (thorough 5) or "not independent", an inspection newer than the page, and each missed dial named
  in the Fit section. Selftest fixtures are realistic (no "## Response - ok").
- **7, inspector false positives** (fixture `evals/fixtures/shop.html` + generated images):
  carousel slides → INFO `carousel-slides` (not hidden-content/reduced-motion FAIL); centred hero
  ignores announcement-bar links, controls far below the h1 and hover-roll doubled labels;
  text-at-edge measures the text box (padded full-width bars were flagged; likely Quite Nice's 21);
  evidence counts `<picture>`+`<img>` once (photo counts in older evidence.json files are doubled
  where `<picture>` is used; re-run evidence to refresh) and classifies raster drawings
  (transparent ground, top-16 colours ≥50% of opaque pixels) as illustrations. Not verified:
  shaded raster illustrations may still count as photos.
- **4, kit** (`kit/`): nine sections from tokens (hero-arch, price-action, evidence-rows,
  reveal-cards with tap path, before-after, story-sticky, proof-quote, faq, closing-action), 0
  inspector findings at three widths, content kept without JS and under reduced motion;
  `kit/sections.json` (customer question each answers, content needed); `scripts/kit.mjs list|get`;
  inspector rule `kit-sample` (fail) so sample content cannot ship; build step starts from it.
  Not verified: whether pages built from the kit score higher (needs item 1).
- **2, cost**: run 2's ~630k subagent tokens were two five-juror panels (hero 5×59k, look 5×66k).
  Now: hero best-of-3 only at thorough; standard look = two combined jurors, later rounds one
  verifier; full panel at thorough. Budgets in SKILL.md (quick ~70k, standard ~250-320k, thorough
  ~600-800k subagents). Measured: reason roaster on the WO run-2 page 93k tokens, 9 calls, 3 min
  (estimate was 45k); its roast is in `examples/wedding-organizer-compare/v2/design/reason.md`
  (keep 43, fix 9, merge 14, cut 1: "vendor kalian bayar langsung" said four times, janur arch
  from the spec missing, unsourced fraud story, five eyebrow labels). elements.mjs fixes from that
  run: tall sections photographed in parts, tables numbered, phone-only elements (sticky bars)
  numbered. **Not measured: a whole fresh-session standard run** (proposed to the owner).
- Unsplash key: api.unsplash.com answers 401 (reachable, needs the key), images.unsplash.com 200.

Copy sub-skill (2026-11-05, owner: copy gives "branding yang tidak terlihat tapi bisa dirasakan";
their army site's copy read too high until the reader was framed; much content ignores reading
experience): `copy/method.md` (reader profile from customer voice first, voice as "X, not Y",
glossary, headline = answer, front-load, reading targets, skim and explain-back tests),
`copy/words.json` (self-praise, corporate abstractions, generic buttons; team additions in
`team/copy-words.json`), `scripts/copycheck.mjs` (copy.md or built page/URL → copycheck.json;
FAIL: sentence >30 words, paragraph >80, headline >60 chars, self-praise, abstractions, glossary
"Not" words). `done copy` needs voice.md (Reader/Voice/Glossary), a fresh copycheck with 0 FAIL and
"## Reader tests". Critic: explain-back test, Customer cap 6. Team Always rule. Fixtures
`evals/fixtures/copy/` (too-high vs plain). Tried on WO run-2 copy (passes after fixing a false
"no. 12" hit), the kit page, and Quilt live (FAIL "industry-leading").

Batch-008 (2026-11-05): Quilt (ref-0014 home, -how, -installer), owner visual 7 / ship 7.5, filed
by the owner as health; it is home climate (HVAC via installers): sector "home". Two combined jurors
(72.1k + 72.6k): 8/7/7 visual, 7/6/6 business-customer-story, weighted 6.7, final 7.1, gap 0.8 (the
closest yet). Owner's claims: colour harmony (2 hue families) yes on home; isometric illustration in
the page palette = strongest point (both jurors); masonry "why" clever but not uncommon; kinetic
orange panel is a slogan video (atmosphere). Taste Prefer illustration rule sharpened: drawn in the
page's own palette and line, showing what the section says. Signal: second owner-praised colour
site with 2 hue families (Quite Nice, Quilt): proposal to measure colour harmony instead of hue
count, not changed, waiting for the owner. Inspector counted 0 illustrations on Quilt's home
(Lottie/late render?): open measurement gap.

Capture fixes from batch-003: `lib/browser.mjs` `gotoStable` retries server error pages (a 502
"upstream request failed" had been captured as Swehl's desktop) and every failed load is reported
(`page-did-not-load`; set `DD_LOAD_TRIES` to change the 3 tries); `dismissOverlays` closes
pop-ups and cookie banners after photographing them (`*-overlay.png`); evidence records
`stickyPanels` and measures the outline with sticky turned off (bottom-sticky panels had looked
like first-screen content); "stays-visible" now means a bar or fixed element under 40% of the
screen; `page-text.txt`; `jury.mjs score <dir>` scores every ref of batch-style juror files.

Inspector changes from batch-002: suspected contrast failures are re-measured on real screen
pixels (median of background pixels decides; worst tenth reported), text over photos in sibling
layers is no longer compared against white, symbol-only text is skipped, scrolling samples in
half-screen steps. The batch-002 captures were re-run on 2026-10-31 with the current inspector
(`report.json` is the current report; the earlier `report-v2.json` files were removed).

Evaluation speed (2026-10-31, owner asked "how do we make evaluation faster"):
- Measured cost before: batch-002 (3 sites) took about 20 minutes and about 720k subagent tokens.
  The motion juror alone took 10–12 minutes because it drove its own browser; every juror re-read
  15–30 screenshots.
- New **evidence pack**, captured once before the jury (`rubric/jury.md` § The evidence pack):
  `scripts/evidence.mjs` writes `sheet-desktop.png`, `sheet-mobile.png` (all screens on one image),
  `motion-sheet.png` (frames on load and scroll) and `evidence.json` (outline: headings with
  position, actions with first-screen and sticky, prices, proof mentions, forms; motion: libraries
  incl. bundled GSAP via `_gsap`/pin spacers/loaded chunks, what moves at the top and further down
  with no input, script-driven motion on scroll, reduced-motion behaviour, idle navigation).
  `scripts/capture.mjs <list.txt> --jobs 3` runs inspect + evidence for a whole batch.
- Measured after: `capture.mjs data/references/batch-002.txt --jobs 3` took 6 min 54 s for the 3
  sites, 0 tokens. On its own it reproduced the motion juror's key findings: Maxima navigates by
  itself after idle, keeps moving under reduced motion, uses GSAP + ScrollTrigger + SplitText +
  Lenis + Lottie; Future has a moving card strip with no pause control and has price ($50, $199/mo)
  and "Find Your Coach" on the first screen.
- Measured on batch-003 (2 sites, jurors read the evidence pack, no browser except one transition
  check): capture 8 min (0 tokens), jury 5 min 53 s wall time (jurors 2.8–5.9 min each),
  648,860 subagent tokens. Time per batch fell (about 14 min vs about 20 min) but tokens per site
  did **not** (324k vs 240k per site): jurors made 24–47 tool calls each and every call re-reads
  the growing context; the files they read were about 125 KB of text plus 10–20 images.
- Response (2026-10-31): `scripts/digest.mjs` writes `digest.md` (about 3k tokens: outline,
  actions, prices, motion, inventory, findings, the first 6,000 characters of page text);
  `capture.mjs` runs it; the brief template `rubric/jury-brief.md` tells jurors to read the digest,
  folds and sheets in one parallel turn and stay under 10 tool calls. Not yet measured: run it on
  batch-004 and record time and tokens here.
- Known limits: the outline's action detection is heuristic (testimonial cards with backgrounds
  are counted as actions; counts vary a little between loads); Future's inspect took 313 s under
  parallel load (three viewports with half-screen scroll steps). Possible next cut: one browser
  load for inspect + evidence, or skip the 768 viewport for references.
- Jury: humans may vote with `visual` and `ship` (1–10). `visual` counts as the human score for
  distinctiveness and craft, `ship` as the human overall; a visual-vs-ship gap of 2 or more is
  reported. The Excel template now has the two columns (G visual, H layak kirim), and its generator
  is in the repo: `python3 templates/make_template.py` (formulas checked after a LibreOffice
  recalculation).

Katering comparison, with-skill run (2026-11-05, autopilot, standard): `examples/katering-sehat-compare/with-skill/`
(index.html; `.design/` holds brief, research, strategy, roast, directions, targets, spec, voice/copy, reason, jury/r1,
critique, deliver.md; generator in `.design/build/`). Jury r1: weighted 6.7, no veto; top three fixed but NOT re-scored
(only one look round allowed; no verifier). Limits seen: WebFetch blocked for news sites (research from search
summaries only), photos.mjs could not reach Openverse/Commons, strategy roast not independent (no subagents in that
session). fit.mjs counts hard 0-blur button press edges as shadows, giving a colour MISS (a possible false positive to
review in fit.mjs).

Three-way test (2026-11-05/06, `examples/katering-sehat-compare/`, layperson prompt for a healthy
lunch catering, no human at the gates, no photos for anyone): owner's blind verdict R (design-director)
best, P (no-skill) "AI slop" but its entrance transition felt alive, Q (taste-skill) not good even
when served over http. Owner's notes on R: no entrance/transition animation; from the WhatsApp
section down it is rigid and template-like (the jurors found the same; the builder's fix was not
re-scored and did not land). Measured: R 0 FAIL, P 3 FAIL, Q 1 FAIL; cost R ~900k tokens (inflated by
the builder pausing twice and re-reading on resume), P 93k, Q at least 428k (hit the usage limit).
Learned: each subagent costs ~53k tokens before doing anything; subagents cannot start subagents.

**Owner's nine requirements (2026-11-06), to build next, each in its owning module (CLAUDE.md):**
1. Transition animation is mandatory (entrance on first load and between states), with a reduced-motion
   version. Today: motion/functions.md allows it but nothing requires it. Gap.
2. Copy: offer the user several options framed by the business, plus "percayakan ke AI". Today
   copy/method.md writes one version. Gap.
3. Style: always asked, with "percayakan ke AI". Today rules/brief-interview.md + dials + sketches, with
   "terserah" → team defaults; skipped entirely under autopilot. Mostly covered; make the question
   mandatory in guided and quick gates.
4. Colour harmony. Today the colour dial counts hue families (Quite Nice and Quilt show the owner
   means harmony: few hues repeated across sections, frames and drawings). Gap in measurement.
5. Cosmetic elements are fine when they have at least a small UX effect (guide the eye, pace, give
   feedback). Today rubric/reason.md says "looks nice is not a job": soften to accept a named small
   UX effect. Partly covered; reconcile.
6. Typography fitted to the brand, never basic defaults. Today: two families rule, system-font-only
   check, "type personality" in the spec; no method for choosing a face from the brand. Gap.
7. When the user gives a reference, ask: same as it (full), take the style, or take an element.
   "Full same" of another company's site conflicts with rules/copyright.md: offer the closest legal
   form (same structure and feel, own assets and code) and say why. Today: library "adapt or ask" only
   for stored references. Gap.
8. Every design carries a branding touch even without a brand: a shape, a signature element, so the
   site is recognisable. Today team/taste.md Prefer "one signature element"; not enforced. Make it
   required (spec + reason roast + check).
9. Every design considers the storyline and reading experience. Today strategy storyline + copy/method.md
   (copycheck, skim and explain-back tests). Covered; keep checking the lower sections carry the story.
Brand elements module, DRAFT for the owner's review (2026-11-06): `skill/design-director/brand/method.md`
(sources → element families: shape, colour, gradient, vector on element, background/pattern, type as
brand, imagery treatment, icons, line/label devices, signature component, motion signature, microcopy
voice → one hero element + 2-3 supporting → rules of use incl. the lower half and a UX effect per
element → five tests: cover-the-logo, blur, swap, down-the-page, source → `.design/brand-kit.md`).
Not wired yet (no SKILL.md row, no progress check, no selftest) on purpose: the owner reviews first,
then it is wired at the direction step and tested. It covers requirements 4, 5, 8 and part of 7.
Rule added 2026-11-06 (owner): every question to the user has plain words, what it changes, a
concrete example per choice and a recommendation with "percayakan ke AI" (`rules/brief-interview.md`
§How every question is asked; SKILL.md files table). Doc rule only: it is not checkable by script.
Proposed, waiting for the owner's go: a `brand` mode (own flow in progress.mjs; outputs a brand
board in HTML and PDF with 2-3 brand directions, then the chosen kit; accepts brand references with
the full/style/element question), sharing brand/method.md with the design flow, which reads an
existing brand kit instead of inventing one.
Also from the test: require the round-2 verifier juror at standard effort; fit.mjs counts hard 0-blur
press shadows as shadows (likely false colour miss); open a role test (product designer / head of
design / head of creative / head of UI/UX) only if the owner asks.

**2026-11-06: brand mode built (owner approved).** `modes/brand.md` + `progress.mjs init --mode brand`
(brief → research → strategy → roast → brand-directions [direction gate] → kit → deliver → learn).
`brand/method.md` is no longer a draft: added §9 placeholder wordmark (no client logo → the name in the
display face, optional one shape, `data-placeholder-logo`, listed in the deliver report) and §10
`brand-kit.json` format; the key check lives once in `scripts/lib/brandkit.mjs` (used by progress and
brandboard). New `scripts/brandboard.mjs`: kit or directions JSON → `board.html` (palette + roles +
contrast pairs, type, shape/motion, elements, wordmark, web hero / price card / social post) and
`board.pdf` (Playwright page.pdf); fixtures in `evals/fixtures/brand/`. Checks: brand-directions needs
a board with ≥ 2 directions; kit needs brand-kit.md (Sources, Elements, Hero element, Rules of use,
Tests naming the five tests) and a valid brand-kit.json; brand deliver needs board.pdf; the `direction`
step of create/site/redesign now needs `.design/brand-kit.md` (autopilot may log "brand-kit default: …").
inspect reports INFO `placeholder-logo`. Selftests added; `npm test` passes (one earlier run had a
flaky `layout-shift` FAIL on the kit demo, unrelated, passed on rerun).
Not verified: no real brand run with a user; the board's look is not judged by the jury or the owner;
fonts that are not system faces load from Google Fonts (not tested offline); packaging is not an
application on the board (web hero, price card, social post only); the board renders the kit but does
not run the five tests itself (they are written by the model in brand-kit.md).

Known flake (2026-11-06): the selftest "kit demo passes the inspector with no findings" failed twice
while captures, jurors and a second test run used the machine at the same time (agent saw a
layout-shift); it passes on an idle machine and could not be reproduced with three parallel
inspects. Root cause not found. Do not skip it; investigate if it recurs.
Recurred 2026-11-10 right after a subagent's own test run (possibly still overlapping); passed on
the immediate rerun and the kit page is clean when inspected alone. The selftest does not print the
failing rule for this check: add that detail first when investigating.
Capture fix: gotoStable treats HTTP 429 and "Too many requests"/rate-limit bodies as failed loads and
waits 15 s × try before retrying (Solflare batch-010 was captured as {"errors":["Too many
requests."]}); fixture evals/fixtures/rate-limited.html.

Batch-009 Axis Group (ref-0015, finance): owner 9/9.5, AI 6.5 (craft 4: 56 loops without pause,
reduced motion ignored, 4.9 fps), final 8. Owner judges motion by its message; jurors add its cost.
Batch-010 Solflare: not captured. The site answers the headless browser with 429 every time (curl
gets 200); bot detection was not evaded on purpose. Waiting for the owner's screenshots.
Owner's rules to build next (one module, 2026-11-06): motion must carry the site's message, else
offer it to the user at the end as an option; tell the user when images are dummies because no
image-generation tool is connected; ask the user for product UI (screenshots, Figma); if none, ask
whether to build a realistic mock with sample data (marked as sample) or a labelled placeholder.

**2026-11-06: built the owner's motion-message, transition and materials rules (requirement 1 too).**
- Motion (`motion/functions.md` §"Motion carries the message", §"Transitions are required"): the
  motion spec names the site's message and its one signature motion (examples Axis Group batch-009,
  Quilt batch-008, Quite Nice batch-007); entrance on first load and state transitions are required,
  each with a reduced-motion version; pause control for anything moving > 5 s; budget (transform/
  opacity, no endless loop with text). No message found → `Message: none found` + `Offered to the
  user: …`, and the offer goes in `.design/deliver.md` "Supaya lebih bagus". `done spec` (create,
  site, redesign) checks the Message / Signature motion / Entrance / State transitions lines.
- Materials (`rules/brief-interview.md` §Materials, the one home; `rules/illustration.md` points
  to it): ask for photos, product UI, brand assets with plain words and examples; no UI → mock with
  sample data (`data-sample`) or labelled placeholder, "percayakan ke AI" = mock; no image tool and
  no photos → tell the user at the start and at delivery that pictures are drawn/dummies, with the
  shot list. `done brief` (create, site, brand) needs `## Materials` naming the three.
- Deliver: create/site/redesign now write `.design/deliver.md`; `done deliver` needs it with
  "## Supaya lebih bagus", the motion offer when none found, the shot list when the brief planned
  dummy pictures, the sample UI when it planned a mock. `inspect.mjs` reports INFO `sample-ui`
  (fixture: `data-sample` on clean.html's drawer). SKILL.md tables and steps, modes/create.md
  (brief template, build, spec, deliver), site.md and improve.md updated. Selftests added.
- Not verified: no real run with a user; the build of the entrance/transitions is not measured by a
  script (only the spec lines are checked; evidence.mjs measures loops and pause for the jurors);
  whether a message is "worth moving" is the model's judgment, not checkable.

Team prompting guide deepened (2026-11-07, Claude Doc https://claude.ai/artifact/L4QfVHybTmdhTvg4KKhEVv):
four new sections before "Prompt template": What designers most often miss (10 misses, cost, fix,
from the three-way test and the reference batches), Give Claude what it cannot see (materials,
reference intent feel/style/element, the reader), Beyond a tidy layout (prompt blocks for motion,
brand elements, copy), Checklist before/after. The doc stays in English; the template block itself
was not changed.

**2026-11-07: stand-in pictures and the admin component library (owner).**
- Pictures: `rules/brief-interview.md` §Materials → "No photos: stand-in pictures" (the one home):
  with no photos, ask (four-part form) whether stand-ins are needed; three paths with examples:
  (a) user pastes Unsplash links, no key; (b) `photos.mjs search` with the user's free Access Key
  (sign-up → developers → Register as a developer → oauth/applications → New Application → accept
  guidelines → copy the Access Key, never the Secret; demo ~50 req/h; store as `UNSPLASH_ACCESS_KEY`
  in the shell profile or the cloud environment's settings, never in chat or a commit); (c) drawn
  or labelled placeholders with the shot list. "Percayakan ke AI" → (b) with a key, else (c).
  `photos.mjs get <link>` (new `scripts/lib/unsplash-link.mjs`): `images.unsplash.com` downloads
  without a key, credit "photographer unknown" + a note how to fix (`--by`, `--page`);
  `unsplash.com/photos/…` uses the API with a key; without one it asks for the image address
  (the coordinator removed the agent's page-reading fallback: scraping unsplash.com is against its
  terms and bot-blocked); `plus.unsplash.com` refused. Tested live: an images link
  downloaded; a page link was refused as expected. Selftests: URL parsing, credit record, CLI with a
  mocked fetch (no network).
- Admin: new `rules/stack.md` (no file owned stack decisions; the brief's `Stack:` line points
  here): admin panel / dashboard / back office with no agreed library → shadcn/ui (React +
  Tailwind), told to the user with the reason; referenced from SKILL.md (mode step, Files table),
  `modes/app-screen.md`, `modes/create.md` (brief template `Component library:`). `done brief`
  refuses an admin `What:` line without `Component library:`, refuses a non-shadcn library not
  marked agreed, and logs `component-library default: shadcn/ui …` to decisions.log. Selftest added.
- Not verified: admin detection is a word match on the brief's `What:` line (admin, back office,
  dashboard, dasbor; a landing/marketing page about a dashboard is excluded), so a brief worded
  otherwise escapes the check; whether the user was actually told is not checkable; the Unsplash
  page path without a key could not be tested live (bot wall); the build itself is not checked for
  shadcn/ui use.

**2026-11-09: admin style variations (owner).**
- New module `admin/` (one home): `admin/method.md` (the ten style levers; change 3–4
  consistently, not all ten; the variation question in the four-part form with "percayakan ke AI";
  brand kit overrides colours, radii, fonts; chosen tokens into the shadcn/ui theme) and
  `admin/directions.json` (soft-floating ← sb-001/002/004 + md-001; dark-layered ← sb-003 + owner's
  "needs a primary colour"; glass-dark ← md-005; tokens, levers, ref ids, fits/avoid).
- `scripts/adminoptions.mjs`: writes `.design/options/admin-options.html` (A/B/C side by side:
  expanded sidebar with search, groups, active item, account; modal with title, subtitle, short
  form, wide primary + small secondary; optional table; sample content marked `data-sample`;
  reply "Pilih B" / "Percayakan ke AI") and `admin-options.json` (effective tokens + shadcn/ui
  CSS variables per option). Text colours are nudged to AA automatically. Colour maths and the
  system-font list moved to `scripts/lib/brandkit.mjs` (shared with brandboard.mjs).
- `progress.mjs done direction`: an admin brief (`What:` line, same detection as rules/stack.md)
  with guided gates needs the options page + a logged `admin-style: <A-C> …` (letter must be on
  the page), or a logged `admin-variations declined: …`; in an admin run the options page stands
  in for the first-screen sketches. Wired in SKILL.md (step 1, Files, Scripts), modes/app-screen.md,
  modes/create.md §5, rules/stack.md. Five selftests added; `npm test` passes (113 checks).
- Not verified: no run with a real user; the directions' look is not judged by the jury or the
  owner; accents are stand-ins; admin detection is the brief word match (a redesign without
  brief.md escapes the check); a turn back to direction keeps an earlier `admin-style:` log line;
  only sidebar, modal and table are rendered (no popover/tabs from md-003/md-004 yet).

**2026-11-10: data-table rules from research, and design rationale for every run (owner).**
- Research (curl + text extraction, pages read 2026-11-10; WebFetch was blocked for most hosts, curl
  through the proxy worked): 33 sources cited in `admin/table.md` → NN/g (data tables, tooltips,
  infinite scroll, mobile tables, view all/pagination, empty states), Carbon (data table usage and
  accessibility, filtering), Material MDC README, Atlassian dynamic table, GOV.UK table, Primer
  DataTable and truncation, Shopify resource index, W3C APG (table, grid, sortable table), WCAG
  1.4.10/1.4.13/2.5.8/4.1.3, W3C decorative images, Roselli (sortable, fixed headers, responsive),
  Inclusive Components, Higley (grids), Pencil & Paper, Smashing (Nikitina 2023), Andrew Coyle, MUI
  column pinning, shadcn/ui data table, Agriculture design system. Not reachable: Material guideline
  pages (script-rendered), SLDS guidance (only a class list), SAP Fiori (403), Baymard, Medium.
- `admin/table.md` (one home): T1–T9 the owner's nine basics, T10–T11 the audit failures
  (right-aligned numbers; bulk-action bar with count), T12–T19 research basics (sticky header,
  states, density, column visibility, row actions + side panel, identifier/caption/semantics, lines
  vs zebra, saved views). Each: rule, why in plain words, when/when not, accessibility, sources.
  Disagreements with the owner's basics: page-size menu (Nielsen: often overkill; kept with options
  far apart, remembered), truncation + tooltip (Primer/NN/g: tooltips rarely right, not on touch;
  changed to wrap first, truncate with a keyboard/touch path), sticky actions column (a convention,
  no study; one frozen column on phones), thumbnails and import/export (conventions, no research),
  hover-only checkboxes (P&P) vs visible, unsorted sort icon (Carbon hover vs W3C always).
- `rules/rationale.md` (one home): every key decision told with UX reason, trade-off and a source,
  neutral. `.design/deliver.md` needs `## Alasan desain` (or `## Design rationale`) with ≥ 3 entries
  that each name a trade-off; `progress.mjs done deliver` checks it in create/site/redesign and in
  any mode that writes deliver.md. Wired: SKILL.md (step 1, rules for every step, final gate, Files,
  Scripts), modes/create.md §13, modes/app-screen.md, modes/brand.md, modes/improve.md (review),
  admin/method.md §5, rules/objective.md.
- Inspector (`scripts/lib/measure.mjs`, severities in `rules/style-defaults.json`): WARN
  `table-numbers-align`, `table-checkbox-align`, `table-checkbox-target` (desktop/tablet; the phone
  keeps `tap-target`), `table-truncation`, `table-bulk-actions` (new `tableSelectionProbe` clicks the
  first row checkbox at desktop and compares actions; INFO `table-bulk-unmeasured`), INFO
  `table-sticky-columns`. Fixes made on the way: `tap-target` counts a checkbox's label; sticky table
  cells are not `fixed-cover`; `text-at-edge` skips text in a sideways-scrolling box.
  `adminoptions.mjs` now right-aligns its Total column. Fixtures `evals/fixtures/table.html` (breaks
  every rule, plus an ARIA table) and `table-good.html`. 12 selftests added; `npm test` passes (125).
- Not verified: no real admin build was judged against these rules; the bulk probe misses actions
  that are always enabled (false WARN) and only tests the first selectable table; numeric detection
  is a pattern + header match (a numeric ID column without a telling header may be flagged);
  `title` passes the truncation check although it is mouse-only; whether a rationale is true or
  neutral is not checkable by script.

**2026-11-10: the council: five heads sign off every job (owner).**
- New `rubric/council.md` (one home; placed in rubric/ because the council judges plan, spec and code,
  and a new top-level module would also need CLAUDE.md's module list changed): per head what it owns,
  asks, reads, may veto and where it speaks; speaking by effort; the Product question at the brief;
  the spec's `## Council` sign-off with a starting performance budget (team starting point, not a
  measured standard); the engineering reviewer's brief (≤ 9 tool calls) and
  `.design/review/engineering.json` format (verdict pass/fix/block, findings with severity
  blocking/major/minor and status).
- Mapping onto what exists (no new panel): Business = research + strategy §1 + the roast's
  competitor's-marketer and owner voices + the conversion juror; Product = NEW (brief `## Product`:
  vision, user and outcome, metric, scope in/out, patterns; a new fifth roast voice; the customer
  researcher juror); Design = art director + accessibility juror; Creative = senior art director
  voice, brand and story + motion jurors; Engineering = NEW, one subagent after the gate reading the
  code (the jury still never sees code; SKILL.md principle 7 reworded, principle 11 added).
  quick: main session plays the heads, not independent; standard: heads inside the roast and the two
  combined jurors (visual-motion = Design + Creative, business-customer-story = Product + Business)
  + 1 engineering reviewer; thorough: 4 head roasters (Engineering does not roast a plan without
  code) + the full look panel grouped by head + the engineering reviewer.
- The strategy's Success measure is the brief's Product metric carried forward (no second metric).
- `progress.mjs`: `done brief` (create, site, brand; app screens run inside these) refuses without
  vision, outcome, metric and scope (section or one `Product:` line); `done spec` (create, site,
  redesign) refuses without `## Council` with a line per head, a metric on Product and a KB/MB budget
  on Engineering; `done look` at standard/thorough refuses without `.design/review/engineering.json`
  with a verdict, or with a blocking finding neither `"status": "fixed"` nor named by id in
  critique.md `## Engineering`. Three selftests added; the shared BRIEF fixture got a `## Product`.
  `npm test` passes (128 checks; the first run had one kit-demo `layout-shift` flake, gone on the
  rerun alone).
- Wired: SKILL.md (principles, step 4, effort/cost table, brief and final gate, Files, Scripts),
  modes/create.md (brief template, roast, spec template, engineering review after the gate, look,
  deliver), modes/site.md, modes/app-screen.md (shadcn/ui conventions in the review), modes/brand.md,
  roast/method.md (five voices with heads, by effort), rubric/jury.md (juror → head mapping, panel
  size), rules/rationale.md (optional "Kepala"), rules/brief-interview.md (the Product question,
  merged with "siapa dan untuk apa" to stay at five questions), strategy/method.md, research/method.md.
- Cost (estimates, NOT measured): engineering reviewer 70-110k per run; standard about +70-110k
  (budget 320-430k); thorough about +250-350k (3 extra head roasters at 60-80k each + reviewer;
  budget 850k-1.15M). Measure both on the next real run.
- Not verified: no real run; whether head lines are true; whether quick-effort roles are really
  played apart; page weight is not measured by the inspector (the reviewer measures from files);
  the review's freshness after later fixes is not checked (later rounds check fixes in the main
  session); a `section` run has no Product or Council check; the brand mode has no spec, so no
  Council check there.

## 4. Decisions and why (do not undo without a reason)

| Decision | Why |
| --- | --- |
| Skill, not fine-tuning | Claude cannot be fine-tuned here; skills put knowledge in context. "Training" = epochs: data batch → derived rules/library → blind eval → release or roll back |
| Research, strategy, roast mandatory | Owner's requirement; taste-skill has a one-off gallery study but no per-project research or roast |
| Human gates (brief, strategy, direction, final) | Taste matters most at direction; cheapest place to put a human in |
| Team taste as data (`team/taste.md`) | taste-skill hard-codes its owner's taste; ours learns the team's |
| Script-enforced gates | Models skip prose steps in long sessions |
| Jury of several experts + humans | One critic has one blind spot; owner asked for it |
| Library stores patterns and numbers, never assets/code | Copyright (`rules/copyright.md`) |
| Pass mark for a release: ≥ 65% blind wins over 60 votes (p ≈ 0.014), with a hold-out set | 60% at 36 votes is chance-level |

## 5. Blockers and environment

- GitHub: push to `sandmanz26/landingpage-skill`, on the branch the session names (latest `claude/wonderful-thompson-mj7xgh`). No pull
  request yet. **The repo is PUBLIC** (checked) and holds third-party screenshots under `data/`; the
  owner plans to split it into a public skill repo and a private data repo. Until then advise private.
- Cloud session network: many hosts blocked for WebFetch (agents used curl; in the 2026-11-11 slop test
  the subagents reported web pages blocked and fell back to search summaries). `www.awwwards.com`
  fails; Solflare answers headless browsers with 429 (not evaded on purpose).
- Playwright: the cloud has a preinstalled one (1.63). A subagent ran `npm install` in
  `skill/design-director` (local 1.65 in node_modules); `package-lock.json` there is gitignored. Locally,
  `npm install && npx playwright install chromium` is the normal path (README).
- Known flake: selftest "kit demo passes the inspector" sometimes fails with `layout-shift` when test
  runs overlap; passes alone. Add the failing rule to its output before investigating. Never skip it.
- The kit-demo flake recurred on 2026-11-12 in the full run after the motion work (`layout-shift` at two
  widths) while only light commands ran beside it; the kit page inspected alone three times right
  after was clean each time. Every other check passed, the six picture checks and the five motion
  and reader checks included. Still unexplained: suspect timing of the web-font swap or the reveal
  under load; next step is to log the shifting elements from `report.json` when it fails.
- Usage limits: the 5-hour limit stopped several subagents; resume them with SendMessage, not new agents.
- Subagents: spawn them only when the owner asks (they asked for jurors and test builds).

## 5b. Latest (2026-11-10 → 11-11), not yet recorded above

- **Batch-012** (`data/references/batch-012.json`, jury in `jury/batch-012/`): SquadEasy owner 8 / "85"
  (read as 8.5, confirm), Figure Film 7 / 8.2, Coveo 8 / 8.5. Library: 19 references.
- **Admin patterns** (`data/admin-patterns/`): sidebar (batch-a01, 4 refs, owner 8/8/6.5/7: wants the
  *style*, more interesting than shadcn's default), modal (batch-a02, 5 refs, no scores; ask-for-
  variations option built as `adminoptions.mjs`), table (audited by a ux-visual juror; rules in
  `admin/table.md` T1-T19), login (batch-a04: 7/7, 7/8, Pinterest grid; idea: animated background).
- **App patterns** (`data/app-patterns/choice/`): batch-m01 (stacked cards 7/7.5, chips, vertical
  scroll, Pinterest; ss5 not recommended), batch-m02 tiers safe / avoid / bad (safe only when the user
  asks for "aman"; bad = never produce). This is the seed for the owner's ~15,000 mobile screens (§6).
- **Five-head council** built (`rubric/council.md`, see 2026-11-10 above).
- **Slop blind test (2026-11-11)** `examples/slop-test/`: 5 homepages for 5 businesses, prompts in
  `prompts.md`: laundry "Bersih Kilat" (no skill, vibe prompt), kursus "Ngoding Bareng" (no skill,
  Tailwind/shadcn), kopi "Lereng Merapi" (no skill, senior-designer + avoid-generic prompt), yoga
  "Napas Pagi" and klinik gigi anak "Gigi Ceria" (design-director quick autopilot; their `.design/`
  run files are kept; roast/reason/look/engineering self-done, not independent; critic 7.4 and 7.2).
  Blind pack: `blind/A-E/` (index.html + desktop/phone full-page PNGs), `blind/PENILAIAN.md` (slop
  1-10, quality 1-10, which parts feel slop and why), `slop-blind.zip`; the key
  `blind/KUNCI-jangan-dibuka-sebelum-menilai.json` (do not read it to the owner before they score).
  Sent to the owner 2026-11-11; **waiting for scores**. Next: distil an "AI slop tells" list from the
  scores into rules (owning module, likely `rules/` + `rubric/`) and inspector/copycheck checks, with
  selftests, per CLAUDE.md.
- **Fable 5.2 discussion (2026-11-11)**: owner asked to use Fable 5.2 to enrich the skill (more detailed
  rules, richer motion). Advice given: Fable costs 2x Opus 5.5 per token ($8/$40 vs $4/$20); its docs
  warn over-prescriptive prompts lower quality, so more prose rules is not the aim; motion must carry
  meaning (owner's own rule), not be more complex. Proposed pilot: Fable writes 5-6 tested motion
  recipes in `motion/` (staged entrance, View Transitions between states, scroll-linked, form/price
  state changes), each with message, when / when not, reduced-motion version, duration limits, plus
  inspector checks; rebuild one slop-test page with them; owner compares blind. Owner: "oke noted";
  not started. Not verified that Fable is better for this skill.

## 5c. Audit of the skill (2026-11-12, done on Fable 5.2 at the owner's request)

Read: SKILL.md, modes/create.md, motion/functions.md, rules/defaults.md, library/intake.md,
capture.mjs, rubric/critic.md, jury-brief.md, capture timings, and the slop-test pages (the two
skill pages against the three no-skill ones). Findings given to the owner:
1. **Process outweighs craft.** About 750 KB of skill; SKILL.md 24 KB and create.md 25 KB are mostly
   what to write down and check. The craft knowledge is mostly avoid-lists (`rules/defaults.md`);
   there is little positive knowledge (composition archetypes, type pairings, finishing, image
   treatment, richness of the lower half). Expected result: honest, clear, safe pages.
2. A concrete finding from the slop test is **withheld from the owner until they score A-E** (to keep
   it blind): the two skill pages (klinik, yoga; ~215-225k tokens each) look like siblings (same
   grotesk, pill WhatsApp button, hairline lists, flat bands, FAQ) and are visually plainer than the
   no-skill senior-designer page (kopi, 82k tokens). Tell them after scoring; it supports finding 1
   and a "house style" risk from the kit and defaults. This is Claude's reading, not a jury result.
3. Gates measure defects, not quality; quick effort scores itself (7.2-7.4, not independent).
   Nothing enforces a minimum ambition.
4. Jurors sit 2-3 points under the owner on the owner's favourite sites (Axis 9 vs 6.5, Quite Nice
   9 vs 6.6): a build loop that pleases these jurors drifts to safe pages. Recalibrate against the
   owner's scores, and give jurors motion as video frames.
5. No real pictures in any test (no image tool, no Unsplash key): the largest visual ceiling.
6. Motion rules restrict more than they enable; no recipes.
7. SKILL.md has accreted detail (table rules and cost history in the start steps) against its own
   principle 10; over-prescription is a known cost on stronger models. Needs a prompt audit.
8. Not proven: no blind human votes yet; costs of standard/thorough are estimates.
9. Reference reading is slow: capture 55-417 s inspect + 67-290 s evidence per page (two separate
   browser passes), then two jurors (~190k tokens a batch) and a review. Proposed three depths:
   kilat (one browser pass, the main session reads the sheets, no jurors; for "style"/"element"
   intent), standar (+ motion frames), penuh (today's flow, only for scored library entries). The
   time split inside inspect/evidence was not profiled.
Proposed order: A fast reference reader; B craft module with positive recipes drawn from the 19
style cards, tested by rebuilding one slop-test page; C slim SKILL.md/create.md; D juror
recalibration + motion video; E motion recipes; F voting page for designers. Waiting for the
owner's choice.

## 5d. 2026-11-12: pictures, batch-013, the owner's goal restated

**Owner's goal, restated:** designs that are more mature and more detailed, at the level of a senior
creative; improve without losing any quality the skill has; they feel "a big difference when there
is an image or not". They asked for free image generation or stock sources as a skill, attractive
placeholders when there is none, or a pure no-image path.

**Pictures (module: `rules/illustration.md`, tools in `scripts/`):**
- Root cause found: `photos.mjs` failed with "fetch failed" behind a proxy (Node's fetch ignores
  HTTPS_PROXY without NODE_USE_ENV_PROXY=1), so every cloud run ended with no photographs. It now
  restarts itself with the variable (keeping `--import` and other startup options).
- New: Pexels and Pixabay providers with free keys (`PEXELS_API_KEY`, `PIXABAY_API_KEY`; mapping in
  `scripts/lib/stock.mjs`, tested with sample answers, **not tested live: no key here**);
  `photos.mjs generate` (Pollinations without a key, **tested live**: one picture per 45 s per IP,
  886×665, model `sana`, watermark, weak accuracy: a mate gourd came back as a plant in a cup, a
  figure had distorted limbs; licence for commercial use not verified → draft stand-in only, marked
  `data-generated`); `scripts/placeholder.mjs`: designed placeholders, eight storyboard shots in
  the page's colours with the shot as label, `data-placeholder-image` (looked at by Claude, not yet
  by the owner).
- Rules: seven picture paths and a four-point quality bar ("a weak picture is worse than a good
  placeholder"); the brief's stand-in question offers five paths, "percayakan ke AI" = search and
  keep what passes the bar, the rest designed placeholders; no-picture path only when chosen
  (`imagery` dial `type`). Inspector INFO `placeholder-image` and `generated-image`;
  `progress.mjs done deliver` wants AI drafts named when the brief planned them. Wired in SKILL.md,
  modes/create.md, rules/brief-interview.md; fixture `evals/fixtures/pictures.html`; six selftests.
- Honest result: without a key, free pictures are not senior-grade (Openverse is mostly snapshots,
  the free generator mostly fails the bar). The real lift is a free Unsplash or Pexels key, or the
  client's photographs. Other free generators exist behind an account (Cloudflare Workers AI's free
  daily allowance, per web sources; not built, not tested).

**Batch-013** (`data/references/batch-013.json`, review in English): Mana Yerba Maté (ref-0021,
food) 6.3 and The Other Side of Truth (ref-0022, nonprofit, a new sector) 7.5, judged by the
coordinator alone at the owner's request (one view, not a panel); no owner scores yet (asked).
ref-0022's capture stopped at the 25-minute limit (WebGL): 14 of ~41 desktop screens, blank phone
and tablet shots, no motion numbers. Library: 21 references. Patterns kept: the product as
protagonist travelling down the page; an illustration world in the product's colours; the
subject's two colours as the whole system; type as image; the argument as an interaction.

## 5e. 2026-11-12 (later): motion kept as recipes, a fast reader, batch-014, the blind test verdict

**Blind test verdict (owner):** "masih jelek semua, belum ada yang memenuhi expected saya": all five
pages fail, the two skill pages included; no per-letter scores or reasons given (asked). Recorded in
`examples/slop-test/blind/HASIL.md` with the key and Claude's reading (the withheld finding of §5c
point 2 was told to the owner). Consequence: quick-effort output of the skill is not at the owner's
bar; process is not the gap, craft, pictures and motion are.

**Owner scores for batch-013** (read from "score sebelumnya adalah 9.5 dan 9.5, dan site ke2 9.3,
9.3"; **to confirm**, the same message carried batch-014's links): Mana 9.5/9.5 (juror 6.3, gap
3.2, the largest so far), The Other Side of Truth 9.3/9.3 (juror 7.5). Fifth batch where the owner
is far above the jurors: the rubric's weights do not match what the owner calls a 9. Proposal
(pending): report expression (distinctiveness, story, motion) and execution (craft, clarity,
business, customer) as two numbers, and build to the owner's expression bar with the execution
floor kept.

**Motion is now kept so it can be used again** (owner: "pastikan animasi dan motion itu disimpan").
Before today the library held motion only as tags and counts. Now:
- `motion/recipes.json`: 12 recipes (staged-entrance, reveal-on-entry, protagonist-travel,
  frame-grow, type-as-image, scatter-land, chapter-ground, state-change, count-from-real,
  draw-line; build-on-scroll and swap-reveal point to kit sections), each with what it shows, the
  message it carries, when not, trigger, timing, technique, reduced-motion version, cost, and
  `seen_in` (reference id + measured fact). Own code only, nothing copied.
- `motion/index.html` + `motion.css` + `motion.js`: the tested demo (inspector 0 FAIL, 0 WARN at
  three widths and under reduced motion); `scripts/motion.mjs list | find | get`.
- Enforced: the spec's Motion spec needs a `Recipes:` line (known ids or `custom: …`);
  `library.mjs build` attaches to each entry `motion: { recipes, notes }` (recipes from `seen_in`,
  notes from the batch entry's `motion_notes`), and `library.mjs find` prints them.
- `library/intake.md` step 10: every new reference's motion is mapped to a recipe or becomes one.
- Not verified: no real run has used the recipes yet; whether they lift the owner's score is
  untested; recipes are vanilla CSS/JS (no GSAP), heavier choreography is not covered; backfill of
  `motion_notes` for batches 001-012 not done (their recipes are linked through `seen_in` only).

**Fast reader** `scripts/read.mjs` (audit item A): one browser pass in a time budget, measured 21 s
a site against 4-12+ minutes for the full capture (ref-0022's full capture did not finish in 25
minutes). Writes `read.md`, `read.json`, `read-sheet.png`: libraries, canvases, running animations
(duration, easing, properties), keyframes, transitions, sticky elements, per scroll step what is
pinned / slower / sideways / faded in / scaled / rotated, hover changes, the phone screen. It
measures and never scores. Known limits: transition shorthands written with `var()` are not listed;
keyframe easing is not read; a site behind an interaction is read only as far as it opens.
`library/intake.md` now has three reading depths (fast, with the page measured, full).

**Batch-014** (fast read, one juror, no owner scores yet): Frans Hals Museum (ref-0023, culture) 7.6;
Nomadic Tribe by makemepulse (ref-0024, agency) 6.9 with low confidence (WebGL story behind START,
only the title screen reached). Library: 23 references, 12 sectors.

## 5f. 2026-11-16: the owner's five reasons, the floor, documentation for a smaller model

**The owner's reasons for rejecting all five blind-test pages (verbatim):**
1. "semua element terasa flat, permainan menggunakan konsep rectangle tidak terlihat menarik"
2. "content tidak terasa seperti sedang membuka website yang proper dan terlalu sedikit sehingga nampak seperti lo fidelity"
3. "tidak ada interaksi experience"
4. "layout terasa flat dan monoton, saya tidak mendapatkan esensi brand yang ada"
5. "kalau saya sebagai user saya tidak bisa melihat data data yang seperti saya butuhkan seperti fasilitas, jam operational dll tidak tersampaikan"
They also said they plan to "menurunkan modal" (read as: move to a cheaper model) and want
everything documented in detail; §0 was written for that.

**Built: the floor** (`rules/floor.md`, `scripts/floor.mjs`, SKILL.md principle 12). Seven measures
on the built page, each from one of the five reasons: content (300+ words, 7+ sections, navigation,
footer), facts (the brief's new `## Visitor facts` table, 6+ rows, each on the page as
`data-fact`), interaction (2+ kinds, one operated by the visitor; scroll alone is not enough),
shape and depth (60% of sections with a non-rectangular shape, a turned element, layers, something
leaving its frame or a drawing; a shadow on a rectangle does not count), layout (4+ different
section layouts, at most 2 alike in a row), brand (70% of sections with `data-brand`), pictures
(one per two sections). Enforced: `progress.mjs done brief` (create, site) wants `## Visitor facts`
with 6+ rows; `done gate` (create, site, redesign) wants a fresh `.design/inspect/floor.json` and
every miss fixed or answered in `.design/floor.md` (`- <id>: <reason of 20+ characters>`).
Wired in SKILL.md, modes/create.md (brief template, build, gate, Interactions), rules/brief-interview.md,
team/taste.md (Always). Fixture `evals/fixtures/floor-good.html` (meets 7 of 7, inspector clean);
five selftests.

**Calibration (measured):** without a brief the five rejected pages met 0 (klinik, skill), 1 (yoga,
skill), 2 (kopi), 2 (laundry), 3 (kursus) of 7. References the owner likes differ from them on
shape cues (Mana 5/7 sections, Swehl 7/8 against 1-2) and pictures (20-27 against 0-2), not on
word count (Mana 143, Swehl 332 words).

**Not verified / limits:** no page has been built to the floor yet, so it is not known that
clearing it satisfies the owner (it is a floor, not the goal). `data-fact` and `data-brand` are
markers a builder could add without substance: the critic and the jury must still look. Section
detection is rough on sites not built by the skill. The interaction count sees only marked or
standard controls. The older examples (`examples/`) were made before the floor and would not pass
`done gate` now. `modes/site.md` and `modes/improve.md` were not edited: the gate check applies to
them through `progress.mjs`, but their text does not mention the floor yet.

**Tools now connected in the cloud session (2026-11-16):** an image-generation connector
(Higgsfield: `generate_image` and others) and Google Drive appeared in the tool list. Not used:
generation spends the owner's credits, so ask first. If the owner agrees, it replaces the free
draft path of `rules/illustration.md` (same marking, same quality bar).

## 5g. 2026-11-16 (later): batch-015, composition, the layout and brand dials, the visitor walk

**Owner's message (verbatim in `data/references/jury/batch-015/owner.json`).** Topic: fashion,
women, beauty; these categories need a much stronger brand essence, confirmed with the user (a
specific branding, or basic first). Four references with notes, no numeric scores. On the skill:
"UI yang digenerate terlalu generic, terpaku pada aturan row column yang ada. Menurut saya harus
lebih 'wild' secara layout untuk memberikan experience, kemudian secara content content yang sudah
kamu berikan nampak tidak di pikirkan dengan baik dari segi pengguna."

**Batch-015** (fast read, one juror, no inspector, no owner scores): Outfit by hellohello (ref-0025,
fashion shop) 7.1; Capitolium (ref-0026, a jersey launch told through Toulouse's Capitole) 7.4;
L'Oiseau Dé (ref-0027, a Framer template for a beauty shop) 6.8; Indigo (ref-0028, jewellery, five
chapters) 7.2. All four of the owner's claims that could be checked were confirmed with measures
(review: `batch-015-review.md`). Library: 27 references.

**Built from it:**
- `rules/composition.md` (new): the layout dial (`grid`, `composed` default, `wild`), six moves
  (scale contrast, stagger, overlap, type over picture, empty cells, leaving the frame or moving),
  twelve named compositions with where each was seen and how to build it (scale-scatter,
  offset-pair, type-over-picture, checker-fields, stepped-drift, window-open, chapter-cover,
  horizontal-track, object-thread, pedestal, statement-band, index-in-type), and rules (name one per
  section, content first, the phone is composed too, reading still works).
- `floor.mjs`: an eighth measure, `composition`: share of sections with scale contrast (3× in
  area), staggered pictures, overlap, something leaving its frame, a turned element, large type
  over a picture, or a pinned or sideways chapter. Floor by the layout dial: grid none, composed
  40%, wild 60%. Measured: Outfit 4 of 5, Mana 4 of 6, Swehl 4 of 7; the rejected pages 0-1 of 6-7.
  The `brand` floor now follows the brand dial (basic 40%, strong 70%). Dials are read from
  `.design/targets.json` (or `--layout`, `--brand`).
- `rules/visual-dials.md`: two new dials, Layout and Brand, four new presets (Outfit, L'Oiseau Dé,
  Indigo, Capitolium), and the brand-led sectors rule; `team/visual-defaults.json`: layout
  `composed`, brand `strong`. `rules/brief-interview.md`: the brand-strength question for fashion,
  beauty, women's products and other identity-led businesses ("percayakan ke AI" = strong).
- `copy/method.md` §6: a third reader test, the **visitor walk** (five things a visitor comes to do,
  where the page answers each, how many screens down); `done copy` wants the table with 5 rows.
- `read.mjs`: when a page does not scroll it presses a consent button, then "continue without
  sound" / "enter"-type buttons (English, French, Italian, Indonesian labels), records what it
  pressed (`read.entered`, an "Entrance:" line in `read.md`) and reads on. This is answering a
  site's own entrance, not working around bot protection.
- `motion/recipes.json`: six new sightings (Indigo, Capitolium, L'Oiseau Dé). Not built: recipes
  for a sideways chapter (`horizontal-track`) and cut-letter chapter titles.
- `team/taste.md` (Always): composed layouts; stronger brand for identity-led sectors after asking;
  content thought through from the visitor's side.

**Limits:** composition has rules and a measure but no tested demo page (unlike motion and the
kit); the named compositions carry build notes, not code. `modes/site.md`, `modes/improve.md` and
`modes/brand.md` do not mention the floor, composition or the new dials in their text (the script
checks still apply to site and redesign runs). `fit.mjs` does not judge the layout and brand dials
(the floor does). The style cards of ref-0023 to ref-0028 are missing (fast reads): `library.mjs
find` shows their patterns and motion but no palette or type numbers.

**Test run after this work (2026-11-16):** `npm test` → 147 checks, all passed (the kit-demo flake did not appear). A first run had 2 failures, both in new tests, not in the skill: the floor gate test sat in a `section`-mode project (the floor does not apply there) and an older Materials test used a brief with no Visitor facts; both tests were corrected.

## 5h. 2026-12-20: speed, design fundamentals, batch-016 (owner: "lakukan penyempurnaan … optimal secara speed dan kualitasnya bagus. do deep research, check more website, add more fundamental")

**Read of the request.** "Speed" was taken as the speed of the pages the skill builds (load on a
phone), not the speed of a run; said to the owner. Three research agents ran (the owner asked for
deep research): web performance (sources dated 2024-2026), measurable design fundamentals (evidence
vs convention), and admired sites to read. Their findings are in the rules files with sources.

**Built:**
- `scripts/lib/speed.mjs` + `scripts/speed.mjs` (new), inside `inspect.mjs` as `checks.speed`: one
  load on an emulated phone (390×844, DPR 2) on DevTools Slow 4G (562.5 ms, 1.44 Mbps) with CPU 4x;
  bytes by type on first load and after scroll (gzip estimate for local text); LCP and its element;
  when the h1 is first seen uncovered (`speed-title-late`: loaders fool LCP); main-thread blocking;
  pictures (weight, far larger than shown, unsized, lazy LCP picture, eager below the fold, old
  formats); fonts (files, KB, WOFF2, font-display); blocking head scripts; video posters; DOM size.
  Budget from the spec's Council Engineering line (`parseBudget`), else 1,500/200/150 KB. FAIL: LCP
  over 4 s, LCP picture lazy, weight over twice the budget. `--allow speed` skips it.
- `rules/objective.md` → Speed: each rule with its source and date, honest evidence on business
  impact, the batch-016 calibration, how to build fast by default. `rubric/council.md`: the budget
  is now measured by the inspector (was "not measured yet").
- `rules/fundamentals.md` (new): F1-F9 measured (severities in `rules/style-defaults.json`), F9
  keyboard focus is a FAIL (WCAG 2.4.7 AA: `inspect.mjs` tabs through 10 controls and compares
  pixels); what is judged by eye; claims not to repeat (3-second rule, F-pattern, 60-30-10 as law,
  APCA as WCAG 3, 44px as AA, …).
- `photos.mjs fit` (new command): WebP at the widths shown, in the browser (no new package), prints
  the srcset with width and height.
- Kit: first picture `fetchpriority="high"`, the rest lazy + async (first load 314 → 162 KB, lab LCP
  1.9 → 1.7 s); headings `text-wrap: balance` (kit and motion demo).
- `inspect.mjs`: a missing favicon is INFO `no-favicon`, not a console error (the newer Chromium
  logs the 404; this made every page WARN `console-errors` and would have failed the kit test).
- `motion/functions.md`: the old "no loading screen" rule is now measured (`speed-title-late`), plus
  the cost of motion libraries. `modes/create.md` (spec, build, gate), `modes/improve.md` (design
  debt now includes speed and fundamentals), `library/intake.md` (fast read adds speed), SKILL.md
  (principle 13, Files and Scripts tables).
- Selftests: speed (budget from spec, five speed rules, FAIL exit, loader), photos fit, the nine
  fundamentals, the clean page breaks none, the kit test now includes focus and speed.

**Batch-016** (16 award-winning sites, 2 per sector, 3 from Bali; read fast + speed; one juror, no
owner scores; review: `data/references/batch-016-review.md`). Median first load about
5.3 MB; 3 of 16 show content within 2.5 s; 7 open on a loader or entrance. Best scored: Nettie's
Bees 8.0 (549 KB). Library: 43 references. Motion sightings added to chapter-ground,
type-as-image, build-on-scroll. Candidates not built (need the owner): a "words light up as read"
recipe; "the founder as a named character" for `copy/method.md`; a colour-scale product picker and
a typographic price table as compositions; hand annotations on photographs for `rules/illustration.md`.

**Limits:** lab numbers on one container; the CPU factor is not calibrated (Lighthouse's
benchmarkIndex idea; not built). INP is not measured (no scripted interaction; blocking time stands
in). The fundamentals' team thresholds were tuned on our fixtures and the kit only (one false alarm
fixed: a next-section heading peeking at the bottom of the first screen). Style cards for ref-0023 to
ref-0044 are still missing.

## 5i. 2026-12-20 (later): everything in English (owner: "gunakan seluruhnya menggunakan bahasa inggris saja")

The owner asked for English only. Scope chosen by the owner (asked as a question): **skill + docs**.

- **Working agreement:** CLAUDE.md, AGENTS.md and this file now say: answer in English, write every
  new document in English.
- **The skill's runtime wording:** the deliver report's headings are `## Design rationale` and
  `## How to make it better` (`progress.mjs` still accepts `Alasan desain` / `Supaya lebih bagus`
  and `Kompromi:` / `Kapan tidak:` from earlier runs; a selftest keeps that back-compatibility).
  "percayakan ke AI" is "leave it to the AI"; the dial labels are English (calm/bold, grid/composed/wild,
  basic/strong, …); the question examples in `rules/brief-interview.md`, `rules/stack.md`,
  `admin/method.md`, `modes/brand.md`, `modes/create.md` are English. `rules/brief-interview.md`
  says: ask in English, or in the user's language when they write in another; Indonesian replies
  ("terserah", "lanjut", "percayakan ke AI") are still understood.
- **Pages the scripts make:** `compare.mjs`, `adminoptions.mjs` (+ `admin/directions.json`),
  `dials.mjs` output, the brand board's `lang`, `placeholder.mjs` labels ("Photo placeholder", "PHOTO"),
  the motion demo (`motion/index.html`) are English.
- **Docs:** README.md, docs/SPEC.md, batch reviews 001-016, the Excel template (now
  `templates/references-and-briefs.xlsx`, sheets and formulas renamed; generator translated).
- **Kept in Indonesian, on purpose:** the owner's own words (quoted verbatim, each with an English
  rendering where it informs a rule); `rules/copy-id.md` and Indonesian stock phrases in
  `copy/words.json` and `rules/lint-words.json` (they serve Indonesian page copy); the kit demo's
  sample content (a fictional Bandung clinic: page copy for an Indonesian audience); test fixtures and
  trigger tests; the past example runs in `examples/` (a record of what was tested).
- **Rule for page copy:** a client's page is written in the language of the client's audience
  (an Indonesian business gets Indonesian copy, `rules/copy-id.md`); only the skill's own language changed.

## 5j. 2026-12-22: the shadow juror (owner: "juri bayangan … yang mampu memvalidasi sebuah taste")

**The answer given.** A juror with a human-equivalent mind that validates taste is not possible:
taste is a person's preference, so a juror can only be checked against that person. Possible and
built: a **shadow juror** that predicts the owner and is measured against the owner's own choices.
Measured first: today's AI jurors pick the owner's preferred side in 60% of 90 pairs (15 scored
references; a coin flip is 50%).

**Built** (`rubric/shadow.md`, `scripts/shadow.mjs`, `rubric/shadow-page.html`, `scripts/lib/webp.mjs`):
- `shadow.mjs pairs`: 78 pairs over the 43 references (72 + 6 swapped repeats for the owner's own
  consistency), 36 within a sector or style, 23 held out (35% by an order-free hash) →
  `data/references/shadow/pairs.json`.
- `shadow.mjs page`: the voting page (first screen, two scroll frames, phone per site; five-step
  choice; reason; per-site visual/ship scores; Export as a fallback). Created as the owner's private
  artifact **"Taste pairs"**: https://claude.ai/artifact/Gm6R4heZx7Eqz8Hs9jrmxb (slug
  7fa12490-4486-46f2-b872-aecba197fb90; db collections `votes`, `scores`; write needs admin). The
  page passed the skill's own inspector with 0 FAIL, 0 WARN (after fixing tap targets, a focus hidden
  under the sticky bar, arrows counted as emoji, layout shift).
- `shadow.mjs votes / brief [--swap] / merge / score`: import the owner's votes, the juror's input in
  both orders, merged verdicts (disagreeing orders abstain), agreement with a Wilson 90% range →
  `report.json` with a status: `may-decide` ≥75% held out (at least 15 pairs), `advise-only` ≥65%.
- `jury.mjs`: a `"kind": "shadow"` juror counts in the human column only while the report says
  `may-decide`; otherwise advice, left out of scores. `rubric/jury.md`, `modes/create.md` (look step)
  and SKILL.md (Files, Scripts) name it. `photos.mjs fit` now uses the shared `lib/webp.mjs`.
- Older references (ref-0001 to ref-0022, not ref-0013 which has closed) were read again with
  `read.mjs` on 2026-12-22 so every site has scroll frames; the sites may have changed since the owner
  scored them.

**Waiting on the owner:** their votes on the Taste pairs page (they said "i will check and give you
score"). Then: read the db (`db_list` collections `votes`, `scores`), save to a file, `shadow.mjs
votes <file>`, then brief → run the juror in both orders (subagents; cost not measured, estimate a
few hundred thousand tokens for 21 pairs × 2 orders) → merge → score, and report the result with
the owner's own consistency beside it.

**Not verified:** whether the votes save from the owner's device (the database was empty and
reachable from here; the page was tested locally without a database); how the juror performs (no
votes yet).

## 5k. 2026-12-23: automated reference scanning, labels, and the judge measured (owner: "i want more automation, without me give a score … improving juror and site references will be executed by you")

**Sources (checked first, nothing worked around).** Awwwards resets every connection from the
cloud session (its terms could not be read); Land-book serves a Cloudflare challenge; Godly's
robots.txt disallows AI crawlers; Frans Hals Museum (ref-0023) now shows a Vercel security
checkpoint. Used: **CSS Design Awards** (robots.txt blocks only DotBot), one request every 3 s.
`scripts/gallery.mjs cssda` collected 288 candidates (216 Website-of-the-Day winners, 72
nominees) with the gallery's facts and six named judges' UI / UX / innovation scores each →
`data/references/sources/cssda.json`. Links and facts only; no gallery screenshots or text are used.

**Labels** (`library/labels.md`, `scripts/label.mjs`, `scripts/lib/labels.mjs`): three layers never
mixed: measured facts (entrance gate/loader, length, weight, WebGL, pinned chapters, sideways
scroll, parallax: tuned on known sites so fixed headers and marquees do not count), a description
in a fixed vocabulary (sector, page type, layout dial, the 12 compositions, type, colour, imagery,
picture treatment, motion recipes, brand device, business facts, what to avoid, takeaways) with
evidence per label, and evaluations kept apart (gallery judges, AI, shadow, owner).
`label.mjs check` refuses values outside the vocabulary or without evidence. All 43 existing
references were labelled by 5 labeller subagents (about 700k tokens) and pass the check; every
reference now has a lab speed measure; ref-0001 to ref-0028 were read again for frame sheets.
`library.mjs find --label k=v --not k=v` searches them; `modes/create.md` step 5 uses it.
Frames of newly scanned sites stay local (`.gitignore`); `first.webp`, read.md/json, speed.json,
labels.json are committed.

**Batch-017**: 48 picked by `label.mjs pick` (36 in the skill's sectors: products, services, food,
education, travel, fashion, sport, real estate; 5 nominees), ref-0045 to ref-0092; read, speed-measured
and labelled by 6 labeller subagents (about 765k tokens), all pass `label.mjs check`. 6 could not be
seen (browser error, captcha, TLS error, bot slider, Cloudflare block, a power-on gate): `labels.seen`
false, left out of `find`. Findings (`batch-017-review.md`): labellers flagged a loader on 31 of 48
(the measured fact caught 6: counter loaders count as visible text), WebGL on 28, price on 3; median
first load 4.0 MB, 14 of 47 show content and title within 2.5 s. **Library: 91 references, all
labelled.** Cost of a scanned batch: about 1.5 min machine time and 16k tokens a site.

**Batch-018** (owner: "Scan the next batch"): 48 more (ref-0093 to ref-0140; 36 in the skill's
sectors, 4 nominees), labelled by 6 subagents (about 790k tokens), all pass the check; 5 not seen
(Cartier access denied, a captcha, a stuck loader, a maintenance page, a sound gate). Median first
load 5.8 MB, 12 of 46 show content and title within 2.5 s (`batch-018-review.md`). The machine
restarted mid-read; the reads on disk survived, and the batch was committed in checkpoints (do
the same: commit after reading and after labelling). The measured loader fact was checked against
the labellers' flag on 127 sites: strict (15 of 16 right) but catches 15 of 69; looser rules were
no better, so both flags are kept with their meanings (`library/labels.md` → Limits).
**Library: 139 references, 128 searchable** (11 not seen). 190 CSS Design Awards candidates remain
in `sources/cssda.json` (about 29 in the skill's sectors).

**Batch-019** (owner: "Scan batch-019"): 48 more (ref-0141 to ref-0188; only 22 in the skill's
sectors, 17 nominees), labelled by 6 subagents (about 760k tokens), all pass the check; 9 not seen
(experience sites behind gates, blank WebGL, a protocol error, a Cloudflare check). The labeller's
brief now defines `avoid=loader` (a screen that hides the content while it loads, not an intro).
Median first load 3.3 MB, 9 of 47 show content and title within 2.5 s (`batch-019-review.md`).
**Library: 187 references, 167 searchable.** Diminishing returns: about 7 candidates in the skill's
sectors remain in `sources/cssda.json`; further award batches add mostly studio portfolios and
WebGL experiments. Better next sources of value: the owner's votes, a person's spot check of
labels, and a source of small-business sites.

**The judge, measured without new owner input** (`shadow.mjs history`: 30 pairs from the owner's
earlier scores of 20 references; `rubric/shadow.md` → Measured on 2026-12-23):
old jurors 57%, nearest neighbours by label 63%, **shadow juror v1 73%** (range 59-84%, both orders
agreed on all 30). v2 (anchors) was discarded: the anchors leaked other pairs' answers, which the
jurors themselves reported; `shadow.mjs brief` now takes anchors only from sites judged in none of
the brief's pairs and never from another page of a judged site (selftest). An upper bound
(`team/taste.md` names some scores); `report.json` stays unset until the owner's Taste-pairs votes.


## 5l. 2026-12-24: lean effort, the default for a page (owner: "bagaimana mengurangi cost token" → "saya ingin angkanya setidaknya bisa seperti taste skill")

Target: taste-skill v2's measured cost, at least 326k (WO) and 428k (catering), both lower bounds
(it hit the usage limit). Where tokens went (measured): every subagent about 53k before it reads
anything; jurors 59-94k each; reason roaster 93k; standard runs 5-6 subagents, so pages cost about
600-900k; quick pages cost about 215-225k but are judged by themselves and came out plainer.

**New effort `lean`, the default for every mode except section** (`progress.mjs init`): every step
of standard, with only two independent subagents (the strategy roaster, and **one all-round juror**
with all six criteria, the shadow juror beside it when calibrated). The main session does the
element roast ("not independent"), the engineering review (`"independent": false`, after
lint.mjs) and later look rounds (inspect, fit, the juror's top three checked on new screenshots).
`done look` wants one AI juror at lean, two at standard, five at thorough (selftest). Estimated
**280-370k a page** from measured parts, **not measured yet**: log the real total on the first lean
run. Risk: one juror instead of two; standard stays one flag away. Documented in SKILL.md → Effort,
modes/create.md (roast, reason, engineering, look), rubric/jury.md, rubric/council.md,
roast/method.md, rubric/reason.md. Not done yet (more saving): smaller evidence pictures for the
juror, a slimmer SKILL.md/create.md, a cheaper model for labellers after an agreement test.

**Measured costs (2026-12-25, owner: "coba lakukan improvement lagi").** Checked before cutting:
- The juror's evidence pack is about 8k tokens of pictures (7 images, the WO page): smaller pictures
  would save little, so they were not changed.
- **`scripts/cost.mjs`** reads the Claude Code transcripts (main session and every subagent, each
  message id once, the run window from `.design/progress.json`) and reports per agent: calls, base
  context, peak context, output and dollars at assumed prices ($4/$20 per M; cache read 0.1x, writes
  1.25x/2x). `done deliver` now wants `## Cost` in deliver.md: a number, or "not measured" with the
  reason (selftest). Earlier notes' "tokens" = an agent's peak context.
- Measured on this session: **a subagent starts at 66k tokens** (system prompt and tools of this
  environment) before it reads anything; the main session started at about 80k. Batch-019's six
  labellers peaked at 119-132k; 396k of their 761k (52%) was that base; about $10.6 for 48 sites.
  So `library/labels.md` now uses one labeller per 12 sites (saves about 130k a batch).
- The skill's docs a create run may read add up to about 200 KB (about 50k tokens); SKILL.md is
  32 KB, half of it the Files and Scripts tables. Not trimmed yet: about 1% of a run, and the
  owner's rule keeps those tables in SKILL.md.


## 5m. 2026-12-26: standards researched, WCAG 2.2 checks, research depth, two logic fixes (owner: "sempurnakan lagi … lebih banyak research dan improve standard yang kita punya. Perbaiki logic nya kalau perlu")

**Research (web, 2026-12-26; sources in the chat and in `rules/objective.md`).**
- WCAG 2.2 (W3C Recommendation, 5 Oct 2023) is current; the European Accessibility Act applies since
  28 June 2025 through EN 301 549 (WCAG 2.1 AA, moving to 2.2): the skill builds to WCAG 2.2 AA.
- Core Web Vitals unchanged (LCP 2.5 s, INP 200 ms, CLS 0.1 at p75); one blog claims a March 2026
  tightening: not confirmed, ignored. The inspector's LCP and CLS thresholds already match.
- NN/g eye tracking (2018, the latest found): 57% of viewing time above the fold, 74% in the first
  two screens. Indonesia's median mobile download about 40-50 Mbps in 2025 (Ookla via press): the
  lab's slow 4G is deliberately pessimistic (the long tail).

**Audit: what the inspector did not check** → new checks (`lib/measure.mjs` → `pageAudit`,
`focusObscured`; `inspect.mjs` blocks for 2.4.11 and 320 px; fixture `evals/fixtures/a11y.html`,
each broken once; the clean page passes): FAIL `page-lang` (3.1.1), `page-title` (2.4.2),
`viewport-meta` (also zoom forbidden), `control-name` (4.1.2, 2.4.4), `field-label` (1.3.1, 3.3.2),
`focus-obscured` (2.4.11: 40 Tab stops; a floating WhatsApp button or cookie bar over a focused
link), `reflow-320` (1.4.10); WARN `heading-order`, `moving-content` (2.2.2), `share-preview` (meta
description, og:title, og:image: the WhatsApp link preview). Documented in `rules/objective.md` →
Accessibility; the build defaults that prevent them in `modes/create.md` step 9; the kit and motion
demos got their share tags. Not measured (by eye): 1.4.12, 1.4.11, 1.4.4 resize, 2.5.7, 3.3.1/3.2.6.

**Research depth enforced** (`done research`, `research/method.md` → Effort): three findings typed
Fact/Inference/Assumption with what each changes, three competitors, three customer questions, and
3 / 5 / 5 / 8 sources at quick / lean / standard / thorough; "Web access: no" lowers it. Before, three
rows in Sources passed.

**Logic fixes in `progress.mjs`.**
- Juror files: progress dropped any file whose name contained "_", "summary" or "owner", while
  `jury.mjs` scores every file but summary*/_*. A juror saved as `visual_motion.json` was scored but
  blocked the look as "missing". Now the same rule as jury.mjs (selftest).
- `approve <gate>` refuses until the steps before the gate are done and its file exists (approving
  "final" before the look, or the brief before brief.md, approved nothing). Four selftests approved
  the brief before writing it; they now write it first.
- Layout shift findings now name the elements that moved (`<p.lead> 0.199`), so a builder knows
  what to size (selftest with a late banner).

**Open: an intermittent shift on the kit demo.** In 2 of 3 full selftest runs on 2026-12-26 the kit
demo measured CLS 0.202 at 390 px (WARN, failing "the kit demo passes with no findings"); it never
appeared when inspected alone (5 runs, also from the selftest's folder, and with the CPU slowed 4x).
The third full run passed (200 of 200). Cause not found; the next failure will name the element.

## 6. Next steps, in order (2026-12-26)

**0. The owner's votes on the Taste pairs page → calibrate the shadow juror (§5j, §5k).** Still
waiting (0 votes on 2026-12-23). The shadow juror v1 reached 73% on past scores; the votes decide
whether it may stand in. Also: a person's spot check of 10% of batch-017's labels (the only check of
their truth), and more scanned batches when wanted (`library/labels.md` → How labelling runs:
`gallery.mjs cssda --pages 13-24`, `label.mjs pick … --from 189 --out data/references/scan-picked-020.json`, `batch … --batch 020`; collect new candidates first, the list is nearly used up).

**1. Prove the new rules on one page (the most important open job, still open on 2026-12-22).**
Speed and the fundamentals now come with it. Rebuild one blind-test brief
(suggested: yoga "Napas Pagi", prompt in `examples/slop-test/prompts.md`) with the current skill at
standard effort: layout `composed` or `wild`, brand `strong`, pictures by the best path available,
two or three motion recipes, the floor cleared with no excuses. Put it beside the old page
(`examples/slop-test/yoga/`) with new letters and ask the owner to judge blind. Until this is done
nobody knows whether the work of 2026-11-12 to 11-16 helps. Ask the owner first: it costs a few
hundred thousand tokens. Do it before the model is downgraded if possible; the owner has been told.

**2. Waiting on the owner (ask again, briefly, when it fits):**
- Go-ahead for job 1, and whether to use the connected image tool (Higgsfield, spends their
  credits) for its pictures.
- Scores (visual and ship, 1-10) for batch-014 (Frans Hals, Nomadic Tribe), batch-015 (Outfit,
  Capitolium, L'Oiseau Dé, Indigo) and any of batch-016 (16 sites, review sent 2026-12-20).
- Batch-016 candidates: may "words light up as read" become a recipe, and "the founder as a named
  character" a copy rule?
- Confirm that "9.5 dan 9.5, site ke2 9.3, 9.3" were the scores for batch-013 (Mana, The Other
  Side of Truth); it was recorded that way.
- A look at the placeholder sheet and the motion demo (both sent on 2026-11-12): right direction?
- The two-number proposal: report expression (distinctiveness, story, motion) and execution (craft,
  clarity, business, customer) separately instead of one blend.
- Their reading of "menurunkan modal": taken as moving to a cheaper model.
- Older: review of the five taste rules decided on delegation (marked in `team/taste.md`); colour
  judged by harmony instead of hue count; an Unsplash or Pexels key, or pasted links; repo private
  or split (it is public and holds third-party screenshots); scores for the admin style options;
  Solflare screenshots; pending scores for batch-001, batch-003, the wedding-organizer tests; the
  meaning of SquadEasy's "85"; opt-in data collection (deferred by the owner).

**3. Next builds, in the order suggested:**
0. Calibrate the speed check's CPU factor on the host (a short benchmark before the throttled load)
   and measure a scripted first tap (INP stand-in); run `inspect.mjs` on 5-6 batch-016 sites to see
   how often the fundamentals' team thresholds fire on admired pages.
1. A tested demo page for the compositions (like `motion/index.html`): each named composition in
   our own code, passing the inspector and the floor, with `composition.mjs`-style list and get, so
   a smaller model copies working code instead of reading build notes.
2. Recipes for `horizontal-track` and cut-letter chapter titles (seen in Capitolium, Indigo).
3. Mention the floor, composition and the new dials in `modes/site.md`, `modes/improve.md`,
   `modes/brand.md`; make `fit.mjs` aware of the layout and brand dials or drop them from it on purpose.
4. Style cards for ref-0023 to ref-0028 (`inspect.mjs` + `style.mjs` per capture), so the library
   holds their palette and type numbers.
5. Slim SKILL.md and `modes/create.md` (audit §5c point 7): they grew again this week.
6. Juror calibration against the owner's scores; motion frames in the jurors' evidence.
7. A voting page for designers; the eval of 5 real briefs × (no skill, taste-skill, this skill),
   release bar ≥ 65% wins over 60 votes (§4).
8. Admin and mobile: component recipes from `data/admin-patterns` and `data/app-patterns`; a mobile
   app mode; the pipeline for the owner's ~15,000 local screens (below).
9. Measure real costs of standard and thorough runs; smoothness on a real machine.
10. Known measurement gaps: illustrations not counted on Quilt; `fit.mjs` and SVG `<use>`; the
    bulk-action probe's false WARN; `read.mjs` does not list transitions written with `var()`;
    the floor's section detection on pages not built by the skill; the kit-demo flake.

**Moving to the owner's machine** (their plan, to read a local portfolio of ~15,000 mobile screens):
1. `git clone` the repo, `git checkout claude/wonderful-thompson-mj7xgh` (the newest work); Node 22;
   `cd skill/design-director && npm install && npx playwright install chromium && npm test`.
2. Start Claude Code at the repo root (CLAUDE.md → this file). Optional free keys as environment
   variables in the shell profile, never in chat, never committed: `UNSPLASH_ACCESS_KEY`,
   `PEXELS_API_KEY`, `PIXABAY_API_KEY`.
3. Keep the 15,000 screens outside the repo (it is public; client work may be under NDA). Commit
   only derived patterns, notes and a few owner-approved samples.
4. Do not have a model look at all of them (rough estimate, not measured: about 22M tokens for one
   look). Build a script first (proposed `scripts/screens.mjs`, not built): index the folder, drop
   near-duplicates, cluster, make contact sheets, pick a few hundred representatives; label those
   like `data/app-patterns/choice/` (tiers good, safe, avoid, bad; style levers; notes). Decide a
   mobile app mode first (today `app-screen` covers admin and SaaS only).

## 7. Map

```
HANDOFF.md            this file
CLAUDE.md, AGENTS.md  working agreement + pointer here (auto-read by Claude Code / other agents)
README.md             install and usage (English)
docs/SPEC.md          full specification and rationale
skill/design-director/  the skill (see its SKILL.md): modes/ copy/ motion/ (functions, recipes.json,
                      demo) rules/ (floor, composition, illustration, visual-dials, …) rubric/ team/
                      kit/ brand/ admin/ roast/ research/ strategy/ library/ scripts/ (25) evals/
templates/            Excel template for references and briefs + make_template.py (its generator)
data/references/      website reference batches 001-016 (json + review in English), captures
                      (full: report.json, digest.md, style.json; fast: read.md, read-sheet.png),
                      jury/batch-0NN/ (juror files, owner.json with the owner's words verbatim)
data/admin-patterns/  admin/SaaS component references (sidebar, modal, table, login)
data/app-patterns/    mobile app pattern references (choice: m01, m02 with tiers)
examples/             test runs: wedding-organizer-compare, senyum-dental(-v2),
                      katering-sehat-compare (three-way), slop-test (blind A-E; verdict and
                      measures in blind/HASIL.md)
THIRD_PARTY_NOTICES.md  taste-skill MIT notice
```
