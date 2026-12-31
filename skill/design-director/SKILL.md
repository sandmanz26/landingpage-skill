---
name: design-director
description: >-
  Art direction and a checked build process for web pages that look designed for their subject
  instead of generated: landing pages, marketing and product sites, portfolios, multi-page sites,
  single sections, brand kits (elements, palette, type, a placeholder wordmark on a board), and improving, restyling, redesigning or reviewing an existing web UI or app
  screen. Use it whenever the user asks to design, build, redesign, restyle, polish, review or audit
  a web page, site, hero, section or dashboard, or says a page looks generic, templated or AI-made.
  Every run researches the business, competitors and customers, builds a storyline that serves both
  the business and the customer, roasts its own plan, applies the team's taste and the client's
  brand, asks the designer at short gates, checks the result in a real browser, and returns the
  research with the work. Not for backend work, data pipelines, slides or documents.
---
# Design Director

A model left to itself designs the average of every page it has seen, for a customer it has
imagined. This skill starts from research into the real business and its customers, turns it into
a storyline, attacks the plan before building, puts the designer's taste in where it matters, and
checks the result in a browser and with other eyes. Good design here serves the business, answers
the customer and looks right, all three.

`<skill>` is this folder. Run scripts from the project root; working files go to `.design/` there.
Scripts need Node 18+ and Playwright with Chromium (`CHROME_PATH` if needed).

## Principles

1. **Research first, always** (`research/method.md`); every decision traces to a finding. The research goes to the user in every gate style as `.design/research.html` (key findings, competitors with price, features, plus and minus, a feature table, and a direction when none was given).
2. **Business and customer before looks**: the storyline answers the customer's questions in order and ends at the action that pays (`strategy/method.md`).
3. **Roast before you build**: a separate agent attacks the plan; every point is accepted or rejected with a reason, and it may change the direction (`roast/method.md`).
4. **Decide before you build**: decisions go to `.design/` first; code uses only what the spec says.
5. **The designer chooses, you propose**, at short gates: brief, strategy, direction, final.
6. **The team's taste is data**: `team/taste.md` and the brand outrank your preferences; brand elements come from `brand/method.md`.
7. **Never judge the look from code, never judge alone**: screenshots, a jury of separate agents at standard and above (`rubric/jury.md`), humans breaking taste ties, accessibility vetoes final; the code has its own reviewer (`rubric/council.md`).
8. **Respect what exists**: in an existing project change tokens and components, not page overrides.
9. **Never invent proof**: no made-up testimonials, logos, numbers, awards or press.
10. **Read only what the step needs**: each step names its files.
11. **Five heads sign off** (Product, Business, Design, Creative, Engineering; `rubric/council.md`); the spec ends with their `## Council`.
12. **Clear the floor**: content, visitor facts, something to operate, shape and depth, a layout that changes and leaves rows and columns, the brand in every section, pictures (`rules/floor.md`, measured by `floor.mjs`). A floor, not the goal.

## Start every run

1. **Mode.** Pick one; if unsure, state your reading in one line and go on.

   | Mode | When | File |
   | --- | --- | --- |
   | `create` | A new page | `modes/create.md` |
   | `site` | Several pages, or a stepped flow | `modes/site.md` |
   | `section` | One section or component in an existing design | `modes/section.md` |
   | `review` · `restyle` · `redesign` | Audit only · new look, same layout · new structure, same content | `modes/improve.md` |
   | `brand` | A brand kit on a board, before or without a page | `modes/brand.md` |

   Add `modes/app-screen.md` for screens that are worked in (dashboard, admin, settings): shadcn/ui
   by default (`rules/stack.md`), style options (`admin/method.md`), table rules (`admin/table.md`).

2. **Effort.** Log the real subagent tokens in the deliver report.

   | Effort | For | Subagents | Budget |
   | --- | --- | --- | --- |
   | quick | a section, a small fix | one critic; the heads played by the main session (not independent) | about 70k |
   | standard (default) | a page | roaster, reason roaster, a plain-prompt baseline builder, 2 combined jurors judging ours against it, engineering reviewer, 1 verifier when owed | about 550-700k |
   | thorough | a pitch, a flagship page, a site | 4 head roasters, reason roaster, hero jury (2), full panel (5-6), engineering reviewer, 2 per later round | about 1.1-1.4M (estimate) |

   Measured (Sidang Receh, standard, 2026-12-24): roast 89k, reason 125k (before the two-sheet
   brief), engineering 113k, jurors 94k and 97k, verifier 92k: 626k. The main session comes on top.
   Skip the verifier round when round 1 has no veto, no criterion under 6, and the baseline wins nothing.

3. **Gates.** `guided` (default): three direction cards. `quick`: one recommendation and
   "continue?", for "terserah" or "up to you". `autopilot`: no human in the loop (evals, batch runs,
   "simulasikan", "generate saja"); every choice is logged with its reason. Check
   `designers/<name>.md` for a saved preference.
4. **Guide the user in one message** before research (`rules/brief-interview.md`): who and what
   for, the product (vision, outcome, metric, scope), liked and disliked sites, three feeling words,
   materials (photos, product UI, brand assets), what is ruled out, the facts a visitor looks for,
   and, with no photos, which stand-in pictures (`rules/illustration.md`). Say at once what the
   pictures will be.
5. `node <skill>/scripts/progress.mjs init --mode <mode> --effort <effort> --gates <style> [--variants N --choose user|jury]`
6. Read `team/taste.md`, the brand file (`brands/<client>.md` or `.design/brand.md`),
   `designers/<name>.md` if named, and `rules/precedence.md`.
7. Open the mode file and follow it step by step.

## Rules for every step

- `progress.mjs check <step>` before, `done <step>` after; when it refuses, do what it says. Never edit `.design/progress.json`.
- **Gates:** show the gate, stop, wait. `approve <gate> --note "<the user's words>"` only after an explicit reply, unless the run is `autopilot`.
- Sample content may fill gaps: `[SAMPLE]` in copy, `data-sample` on mock UI, listed in the report. Proof is never sampled.
- References follow `rules/copyright.md`. Conflicts follow `rules/precedence.md`; name them in the report.
- In a long session re-read `.design/spec.md` before each section. Never report a check you did not run.
- **Explain key decisions** with the UX reason, the trade-off and a source, in neutral words (`rules/rationale.md`).

## Gates

- **Brief** (`approve brief`): a card of at most 10 lines (what, for whom, the one action, the product part, the materials and the plan for what is missing, brand limits, what to avoid, your reading of anything unclear) and at most 5 blocking questions.
- **Strategy** (`approve strategy`, after the roast): `.design/research.html` first, then the 3-5 findings that change the design, the clichés, the customer's questions in their words, sources read; the action that pays, awareness level, message house, storyline beats; what the roast changed and any high point rejected; open questions and missing proof.
- **Direction** (`approve direction`): *guided*, three cards from `draw.mjs` (idea sentence, composition and the named compositions of `rules/composition.md`, type and colour, why it fits), your recommendation, the mix if the user mixes, the style boards (`styleboard.mjs`: the look chosen from pictures, standard and up), and the visual dials (`rules/visual-dials.md`) set with one reason each and written to `.design/targets.json`; *quick*, the recommended card only. After three "terserah" in a row, offer quick gates and save it in `designers/<name>.md`.
- **Final** (`approve final`): the package of the mode file in `.design/deliver.md`, with "Alasan desain" and "Supaya lebih bagus" (`modes/create.md` step 13).

## When the user changes their mind

Steps depend on the ones before: brief → research → strategy → roast → direction → skeleton → spec
→ copy → build → reason → gate → look → deliver. Find the earliest decision that changed, say in one
line what is redone and what stays, run `progress.mjs back <step> --reason "<what changed>"`, redo
from there. Keep dealt directions and old snapshots. A small change (one colour, one line) is not a
turn back: change it, `progress.mjs log`, inspect again.

## When feedback is vague

"Kurang wow", "not premium enough": write 2-3 concrete hypotheses, make small variants of only the
affected area side by side, and write the user's pick into the spec as a rule.

## Learning

At the end ask for one sentence of feedback. Turn it, and every correction during the run, into a
proposed diff to `team/taste.md` (or `designers/<name>.md`) with its source; apply only what the user
approves.

## Files

| File | Read when |
| --- | --- |
| `modes/*.md` | The chosen mode, at the start |
| `rules/precedence.md` | At the start |
| `rules/brief-interview.md` | Every question to the user; the brief: materials, stand-in pictures, liked sites into dials |
| `research/method.md` · `strategy/method.md` · `roast/method.md` | Research and the report the user gets, strategy and storyline, roast (every run) |
| `rules/floor.md` | The brief (`## Visitor facts`), spec, build and gate: the eight measures and how a miss is answered |
| `rules/composition.md` | Skeleton, spec, build: the layout dial, six moves, twelve named compositions |
| `rules/visual-dials.md` | The direction gate: colour, type, imagery, motion, layout, brand, price; presets |
| `rules/defaults.md` · `rules/objective.md` | The spec (AI defaults to avoid) · building and fixing (what the inspector measures) |
| `rules/illustration.md` | Pictures: the paths (drawn characters in one style for consumer, social and humour products), the quality bar, placeholders, the shot list |
| `rules/copyright.md` · `rules/copy-id.md` · `rules/stack.md` · `rules/rationale.md` | References · Indonesian copy · stack and component library · decisions and "Alasan desain" |
| `brand/method.md` | The direction step (short kit) and the brand mode; placeholder wordmark |
| `copy/method.md`, `copy/words.json` | The copy step: reader, voice, glossary, three reader tests |
| `motion/functions.md`, `motion/recipes.json` (`motion.mjs`) | The motion spec and building motion |
| `kit/README.md`, `kit/sections.json` (`kit.mjs`) | The build: tested sections as the starting floor |
| `rubric/reason.md` | The reason step: every element names its job or goes |
| `rubric/critic.md` · `rubric/jury.md` · `rubric/council.md` | Critique format · the look step and juries · the five heads, the spec sign-off, the engineering review |
| `admin/method.md`, `admin/directions.json`, `admin/table.md` | Admin and app screens: style options, data tables |
| `library/intake.md`, `library/index.json` (`library.mjs find`) | References the team sends · the direction step |
| `team/taste.md`, `brands/`, `designers/` | At the start, if present |

## Scripts

| Command | Does |
| --- | --- |
| `progress.mjs init / check / done / approve / back / skip / log / status` | Step order, gates, turn back, and the content checks of each step |
| `draw.mjs --sector <s> [--tone <t>] [--have a,b] [--options 3]` | Deals directions into `.design/directions/` (`--list sectors`) |
| `dials.mjs suggest <liked dirs> [--dislike dirs]` | Liked and disliked sites into suggested dials |
| `library.mjs build / groups / find <words> --tags a,b` | The team library of judged references and their style cards |
| `brandboard.mjs <brand-kit.json>` | The brand board (`board.html`, `board.pdf`) |
| `adminoptions.mjs [--components sidebar,modal,table] …` | Admin style options rendered side by side |
| `kit.mjs list / get <names> [--out dir]` | Tested sections built from tokens |
| `motion.mjs list / find <words> / get <ids> [--out dir]` | Tested motion recipes with their code |
| `photos.mjs search / get / generate / credits` | Licensed stock photographs (Openverse, Wikimedia; Unsplash, Pexels, Pixabay with a free key) and free AI drafts |
| `placeholder.mjs --shot <kind> --label "<shot>" … / sheet` | Designed placeholders in the page's colours |
| `research.mjs [.design/research.md]` | Renders the research report for the user as `.design/research.html` (`done research` does it too) |
| `copycheck.mjs <copy.md or page> [--voice .design/voice.md]` | Reading experience and voice, measured; the skim test |
| `lint.mjs <files or folders>` | Stock copy, placeholders, default styling, masks that break when opened from disk |
| `inspect.mjs <url or file> [--out dir] [--allow rule]` | Real browser at 1440/768/390: accessibility, overflow, fonts, AI defaults, data tables; screenshots and inventory |
| `floor.mjs <page> [--sections]` | The eight floor measures; writes `.design/inspect/floor.json` |
| `elements.mjs <page> [--out .design/reason]` | Every element numbered, two contact sheets, hints: the reason roast's input; refuses to overwrite a cited numbering (fixed page → `--out .design/reason/after`) |
| `fit.mjs <inspect dir> [--targets .design/targets.json]` | The page against the dials and the team's taste |
| `evidence.mjs <page> --dir <dir>` · `digest.mjs <dir>` | The jury's evidence pack and the one file a juror reads first |
| `compare.mjs <v1.html> <v2.html> … [--blind]` | Variants side by side for the user to choose |
| `jury.mjs score / rank <dir>` · `versus <dir> --key …` | AI and human votes combined: scores, disagreements, vetoes, best-of-N; our page against the baseline |
| `styleboard.mjs [.design/directions/boards.json]` | The style boards: 2-3 looks with their pictures, palette, type and idea, to choose from |
| `read.mjs <url> [--out dir]` · `capture.mjs <list.txt>` · `style.mjs <dir>` | Reading references: fast (20 s), full batch, style card |
| `smooth.mjs <url>` | Scroll stutter against a plain page |
