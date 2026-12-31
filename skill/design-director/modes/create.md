# Mode: create

A new page. Steps: brief → research → strategy → roast → direction → skeleton → spec → copy → build →
reason → gate → look → deliver → learn. `progress.mjs check <step>` before each, `done <step>` after.
Research and roast always run.

## 1. brief (gate)

Find out what is real: the subject, the audience and their situation, the one action, the real
content (offer, prices, hours, place, numbers, quotes), the pictures that truly exist (or an image
tool), brand limits, the stack (`rules/stack.md`), and materials to research from (old site, chats,
reviews). Ask in one guiding message (`rules/brief-interview.md`); skip what the request answers.

Write `.design/brief.md`:

```markdown
# Brief: <name>
- Request (verbatim): "<the user's words, as sent: the baseline is built from them>"
- What · For (who, their situation) · One action · Real content · Brand · Avoid · Stack
- Component library: <admin, dashboard, back office only (rules/stack.md)>
- My reading: <one line on anything unclear>

## Product
- Vision · User and outcome · Metric · Scope: in … · out … · Patterns (or "n/a: new product")

## Visitor facts
| Fact | Value | On the page |
(6+ rows: what a visitor of this business must find; rules/floor.md → Facts)

## Materials
| Material | What exists | Plan |
(Photos · Product UI · Brand assets · Image tool · Research materials)
```

`done brief` refuses without `## Visitor facts` (6+ rows), `## Materials` and the Product part
(vision, outcome, metric, scope; "percayakan ke AI" gives an `(AI proposal)`). Show the brief gate
(SKILL.md), at most five blocking questions, then `approve brief --note "…"`, `done brief`.

## 2. research · 3. strategy · 4. roast (strategy gate)

- Research: `research/method.md` → `.design/research.md`: key findings, competitors with price, main
  features, plus and minus, a feature table, a direction when none was given; every finding says what
  it changes. `done research` writes `.design/research.html`: give it to the user at once, in every
  gate style.
- Strategy: `strategy/method.md` → `.design/strategy.md`: canvas, customer, message house, the
  storyline from the awareness level (one beat per section), the subject inventory and idea
  sentence, citing research by number.
- Roast: a separate subagent (`roast/method.md`; one per head at thorough) attacks strategy and
  storyline; answer every point in **Response**. Show the strategy gate, then `approve strategy`,
  `done roast`.

## 5. direction (gate)

```bash
node <skill>/scripts/draw.mjs --sector <sector> [--tone <tone>] [--have <assets>] --options 3 --brief "<one line>"
```

`--have` lists only assets that exist. For each of the three cards write the idea sentence ("On
this page, **[something of the subject]** becomes **[the device]**"), how it serves the storyline,
and the competitor test (put the nearest competitor's name in the sentence; if it still works, find
another item). Redraw (`--exclude <ids>`) only for a stated reason.

**References.** `library.mjs find <business and customer words> --tags <the direction's tags>`
gives the closest judged references with their style cards. Each plays one role
(`rules/copyright.md`). Adapt without asking when the role is structure, rhythm, a pattern or a
motion; ask (one question, options, your recommendation first) when the role is visual and the brand
says otherwise, when the style needs what the client lacks, when two references disagree, or when a
reference carries a tag the team forbids. At quick effort and autopilot adapt and log. Never carry
over `doNotCopy`, vetoed or `patternOnly` items.

**Brand kit.** Read `.design/brand-kit.json` if a brand run made one; otherwise write a short kit to
`.design/brand-kit.md` (`brand/method.md` §8: one hero element, two supporting), or in autopilot log
`progress.mjs log "brand-kit default: …"`. `done direction` refuses without one.

**Style boards** (standard and thorough): 2-3 boards, one per direction, with their pictures,
palette, type and idea in `.design/directions/boards.json`, laid out with `styleboard.mjs`; the user
chooses the look from them, and the chosen board's first picture is the style reference for later
pictures (`rules/visual-dials.md` → Style boards). Admin screens: the style-variation question and `adminoptions.mjs` (`admin/method.md` §4). Guided
gates: a first-screen sketch per direction (`.design/directions/sketch-a.html` …) shown with
`compare.mjs`. Show the direction gate with the dials (`rules/visual-dials.md`, starting from
`team/visual-defaults.json` or `.design/targets.suggested.json`); recommend the direction whose
device only this client has. Then `.design/targets.json`, `progress.mjs log` the choice,
`approve direction`, `done direction`.

## 6. skeleton

`.design/skeleton.html`: grey boxes, real headlines and copy lengths, one section per beat, composed
as the direction says. `inspect.mjs .design/skeleton.html --out .design/skeleton`, then check at
desktop and phone: one grid with equal margins; a named composition per section
(`rules/composition.md`), never the same twice in a row, and by the layout dial 40% (60% when
`wild`) leaving rows and columns; gaps between sections larger than inside; one dense and one airy
section; the phone composed on its own; extreme content (longest headline, 3 vs 7 items, a missing
picture, longer Indonesian text). Fix here, not on the styled page. Write what you saw in
`.design/skeleton.md`. Quick effort may skip with a reason.

## 7. spec

`.design/spec.md`; code may use only what is in it.

```markdown
# Spec: <name> (v1)
Idea: … · Direction: <id> (+ mix)
## Decisions
| Decision | Choice | Value |   (type personality and hierarchy, colour, layout, density, hero,
                                  imagery, shape, depth, motion, copy voice, signature move)
## Tokens
:root { … }
## Sections (from the storyline)
| # | Customer asks | Answer | Proof | Composition | Content | Picture |
## References and their roles
| Decision | From | Their style | Mapped to this client / asked |
## Interactions
| Element | Visitor does | They see or get | Purpose: the customer question | Phone and keyboard |
## Motion spec
## Not on this page
## Imagery plan
| Picture | Shows | Source | Section |
## Council
- Product · Business · Design · Creative · Engineering (budget in KB)
```

- `done spec` refuses without `## Council` naming five heads, a metric on Product and a budget in KB
  or MB on Engineering (`rubric/council.md`), without an Interactions table whose every row
  names its customer question (`motion/functions.md`; the floor wants two kinds, one operated by the
  visitor), and without a Motion spec (Message or "none found" with "Offered to the user", Recipes,
  Entrance, State transitions).
- An AI default from `rules/defaults.md` stays only with its reason written here.
- Imagery follows the path chosen at the brief (`rules/illustration.md`); every found or generated
  picture passes the quality bar or its shot gets a designed placeholder; never present one as the
  client's own. Drawn characters (path 4b) need a `Style reference: <file>` line in the Imagery plan.

## 8. copy

`copy/method.md`: `.design/voice.md` (Reader, Voice, Glossary), then `.design/copy.md`, then
`copycheck.mjs .design/copy.md --voice .design/voice.md` and "## Reader tests" (skim, explain-back,
a visitor walk of five rows or more). Headlines fit two lines; one plain sentence under the headline;
one primary action on the first screen named for what it does; every section the visitor came for
complete; `rules/copy-id.md` for Indonesian; `[SAMPLE]` on filled gaps; no invented proof.

## 9. build

Tokens → hero → sections → pictures → states → motion.

- Tokens become custom properties (or the stack's theme); everything downstream uses tokens only.
- **Kit first** where a spec section answers the same question as a kit section (`kit.mjs list`,
  `get <names> --out .design/kit`): replace every word and picture (the inspector fails leftover
  `data-kit-sample`) and change what the direction asks (`kit/README.md`).
- **The floor from the start** (`rules/floor.md`): `data-fact="<id>"` on every visitor fact,
  `data-brand="<element>"` on every brand-kit use, a composition and a shape per section, two
  interactions from the spec. Carry the idea into pricing, questions and footer too.
- Sticky panels get their own wrapper; check them in the scrolled screenshots.
- Motion last: `motion.mjs get <Recipes> --out .design/motion`, mapped to the spec's tokens and
  subject, with reduced-motion versions.
- No product UI: the mock or labelled placeholder chosen at the brief, `data-sample` on every
  sample element. No logo: a placeholder wordmark `data-placeholder-logo` (`brand/method.md` §9).
- Pages are also opened from disk: inline CSS masks as data URIs (`lint.mjs` warns).
- **Hero best-of-3 at thorough only**: three heroes that differ in composition
  (`.design/variants/hero-a.html` …), ranked by the jury (`jury.mjs rank`).

**Variants (2-3 whole pages).** `.design/variants/v<n>/index.html`, same research, copy and dials,
different direction or composition (never only colour), each inspected and fit-checked. The user
chooses on `compare.mjs` (`approve variant`) or two jurors rank them; write
`.design/variants/choice.json` and continue with the winner.

## 10. reason

```bash
node <skill>/scripts/elements.mjs <path/to/index.html> --out .design/reason
```

A separate subagent at standard and thorough (`rubric/reason.md`) gives every element a job and a
verdict from `elements.md`, the two contact sheets, the brief card, the customer questions and the
spec's Sections and Interactions. Do every fix, merge and cut, write the Response, photograph the
fixed page with `--out .design/reason/after`, then `done reason`.

## 11. gate

```bash
node <skill>/scripts/lint.mjs <source>
node <skill>/scripts/inspect.mjs <path/to/index.html>
node <skill>/scripts/floor.mjs <path/to/index.html>
```

Fix every FAIL; a WARN stays only with a one-sentence defence for the report. Fix every floor miss or
answer it in `.design/floor.md`. `done gate` refuses while a miss is unanswered or the source changed
after the inspection.

**Engineering review** (standard, thorough): right after the gate a separate subagent reviews the
code (`rubric/council.md`) and writes `.design/review/engineering.json`. Fix every blocking finding
(`"status": "fixed"`) or answer it by id in `.design/critique.md` → `## Engineering`. At quick
effort write it yourself with `"independent": false` (optional).

## 12. look

`evidence.mjs <page> --dir .design/inspect`, `fit.mjs .design/inspect --targets .design/targets.json`,
then the jury sized by effort (`rubric/jury.md`): at standard two combined jurors, each a separate
subagent judging our page and the plain-prompt baseline blind (`rubric/jury.md` → Beat the
baseline; combine with `jury.mjs versus`) with only the evidence packs, the brief card, the customer profile and five questions, the
team anchors and the fit result. Combine with `jury.mjs score .design/jury/<round>` into
`.design/critique.md` (scores, disagreements, vetoes, top three problems). Every missed dial is fixed
or explained in `## Fit`. Fix the top three (vetoes first), inspect again; a verifier round follows
when the latest round has a veto or a score under 6 (otherwise it may be skipped and the critique
says the fixes were checked by the builder). Every criterion the baseline wins is fixed or answered
in `## Baseline`. At most three rounds. `done look` refuses without the
jurors, the baseline and its versus result, the engineering review, a fresh inspection, or a
verifier round owed. Without subagents,
look in a separate step from screenshots only and write "not independent".

## 13. deliver (gate)

`.design/deliver.md`, shown to the user:

- **"## Riset"**: the link to `.design/research.html` and the findings that changed the design,
  competitors and clichés, the customer's questions, sources;
- **"## Alasan desain"**: three or more key decisions, each with its UX reason, trade-off ("kapan
  tidak") and source, and the head behind it where it helps (`rules/rationale.md`);
- the engineering verdict, the measured budget and open findings;
- what was built and how to open it; desktop and phone screenshots (copied to
  `.design/snapshots/<date>-v<n>/`); direction, idea, redraws and mixes;
- the jury's scores, the five-questions test, what still falls short, hypotheses with their metric;
- what to replace: the placeholder wordmark, every `[SAMPLE]` and `data-sample`, every stand-in
  picture named as found (with credit), AI-generated (`data-generated`, replaced before launch),
  placeholder or drawing, with the shot list;
- WARNs kept with their defence, the fit against the dials, the subagent tokens measured;
- **"## Supaya lebih bagus"**: at most five things the user can supply or decide, each with what it
  changes (the offered motion when the spec found no message).

`done deliver` checks these sections. After the user approves: `approve final`, `done deliver`.

## 14. learn

SKILL.md → Learning. Standard effort may skip with a reason when the user gave no feedback.
