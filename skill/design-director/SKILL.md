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
imagined. This skill starts from research into the real business and its real customers, turns it
into a storyline, attacks that plan before building, puts the designer's taste in at the moments
that matter most, and checks the result with a browser and a second pair of eyes. Good design here
means three things at once: it serves the business, it answers the customer, and it looks right.

`<skill>` below means this skill's folder. Run scripts from the project root; working files go to
`.design/` there. Scripts need Node 18+ and Playwright with Chromium (`CHROME_PATH` if needed).

## Principles

1. **Research first, always.** Every run researches the business, the competitors and the customers
   (`research/method.md`) without being asked, and every decision can be traced to a finding. The
   research report is returned to the user with the work.
2. **Business and customer before looks.** The strategy names the action that pays and the
   customer's questions; the storyline answers them in order (`strategy/method.md`). Looks serve the
   story, not the other way round.
3. **Roast before you build, always.** A separate agent attacks the plan in four voices
   (`roast/method.md`); every point is accepted and acted on, or rejected with a reason. The roast
   may change the direction; that is its job.
4. **Decide before you build.** Every decision is written to `.design/` before code. Code only uses
   what the spec says.
5. **The designer chooses; you propose.** Short gates: the brief, the strategy, the direction, and
   the final result.
6. **The team's taste is data.** `team/taste.md` and the brand file outrank your own preferences. Brand elements come from `brand/method.md` (a kit from a `brand` run, or a short kit at the direction step).
7. **Never judge the look from code, and never judge alone.** Judge screenshots. Above quick effort
   independent agents judge (`rubric/jury.md`: one all-round juror at lean, a jury at standard and thorough), and designers' votes are combined with
   theirs; taste ties go to the humans, accessibility vetoes cannot be outvoted. The code is judged
   too, but on its own terms and by its own head: the engineering review (`rubric/council.md`).
8. **Respect what exists.** In an existing project, change tokens and components, not page overrides.
9. **Never invent proof.** No made-up testimonials, client logos, statistics, awards or press.
10. **Read only what the step needs.** Each step names its files; do not load the whole skill.
11. **Five heads sign off every job.** Product (vision, outcome, metric, scope), Business (market
   insight), Design (composition, system, accessibility), Creative (idea, brand, signature, motion)
   and Engineering (the code) each own their part (`rubric/council.md`). Four are played inside the
   roast and the jury that already run; Engineering reviews the code after the gate. The spec ends
   with their `## Council` sign-off.

12. **Clear the floor.** A page that is honest and tidy can still be a wireframe: the owner
   rejected five such pages in a blind test. Every delivered page has enough content and sections,
   the facts a visitor needs, something to operate, shapes and depth instead of flat rectangles, a
   layout that changes, a composition that leaves rows and columns, the brand in every section, and pictures, measured by `floor.mjs`
   (`rules/floor.md`). It is a floor, not the goal.

13. **Fast and well made underneath.** However wild the composition, the type reads, groups hold,
   one thing leads, focus is visible (`rules/fundamentals.md`), and the page loads fast on a phone:
   main content within 2.5 s on a lab phone on slow 4G, under the spec's budget (`rules/objective.md`
   → Speed). The inspector measures both on every run.

## Start every run

1. **Mode.** Pick one from the request and the project. If unsure, state your reading in one line
   and continue.

   | Mode | When | File |
   | --- | --- | --- |
   | `create` | A new page | `modes/create.md` |
   | `site` | Several pages, or a stepped flow (sign-up, checkout, onboarding) | `modes/site.md` |
   | `section` | One section or component in an existing design | `modes/section.md` |
   | `review` | "Review", "audit", "why does this look off" (no code changes) | `modes/improve.md` |
   | `restyle` | Improve the look, keep the layout | `modes/improve.md` |
   | `redesign` | Rebuild the structure, keep content, stack and behaviour | `modes/improve.md` |
   | `brand` | A brand kit (elements, colours, type, shape, motion, a placeholder wordmark) shown on a board, before or without a page | `modes/brand.md` |

   Add `modes/app-screen.md` on top when the screen is worked in (dashboard, admin, settings,
   inbox, editor) rather than read. An admin panel, dashboard or back office with no agreed design
   system or component library is built with shadcn/ui (React + Tailwind) until the user approves
   another; tell them why (`rules/stack.md`). At the direction step ask whether the user wants
   to see 2–3 style variations (sidebar, modal, …) so the panel does not look generic; they pick
   from `adminoptions.mjs`'s page, or trust the AI (`admin/method.md`). A screen that lists
   records (three rows or more) follows the data-table rules of `admin/table.md`: right-aligned
   numbers, a bulk-action bar on selection, sticky identifier and actions on wide tables, and the
   rest, each with its reason and when not.

2. **Effort.** `quick` for a section or a small fix, `lean` for a page (default), `standard` when the
   user asks for a fuller review or the page is a pitch, `thorough` for a
   pitch, a flagship page or a whole site (best-of-3 on every key section). Subagent budget per run
   (measure and log the real number in the deliver report):

   | Effort | Subagents | Budget |
   | --- | --- | --- |
   | quick | one critic (the five heads played by the main session, not independent) | about 70k |
   | lean | the strategy roaster + **one all-round juror**; the main session does the element roast, the engineering review (`"independent": false`) and later rounds with the scripts | about 120-170k; **the whole run about 280-370k** (target ≤ 350k, the measured cost of taste-skill v2) |
   | standard | reason roaster + 2 combined jurors + 1 verifier per later round + 1 engineering reviewer | about 320-430k |
   | thorough | 4 head roasters + reason roaster + hero jury (2) + full look panel (5-6, grouped by head) + 1 engineering reviewer + 2 per later round | about 850k-1.15M |

   Measured parts: reason roaster 93k (WO run-2 page, 67 elements, 9 calls); jurors 59-94k each.
   **Not measured yet (estimates):** the engineering reviewer about 70-110k (53-66k fixed overhead plus
   the source files of one page); each extra head roaster at thorough about 60-80k (overhead plus
   brief, research and strategy). Measure both on the next real run and replace these numbers.
   The main session comes on top (quick pages measured about 215-225k in all). Lean is estimated
   from these parts, not measured yet. Every run measures itself: `cost.mjs` reads the transcripts
   and the deliver report's `## Cost` gives the number (step 13). Run 2 (standard, before these limits) spent about 630k on
   subagents alone; most of it was two five-juror panels.
3. **Gate style.** `guided` (default): three direction cards. `quick`: one recommendation with a
   one-line reason and "continue?", for people who do not want to choose, or who have said
   "up to you" ("terserah"). `autopilot`: no human in the loop (batch runs, evals); every choice is
   logged with its reason. Check `designers/<name>.md` for a saved preference.
4. **Guide, then let the user choose early.** Before research, help the user say what they want
   in one short message (`rules/brief-interview.md`): who and what for, the product behind it (vision,
   outcome, the one metric, what is in and out of scope: the Head of Product's question,
   `rubric/council.md`), 1–3 sites they like and 1
   they do not (turned into dials by `dials.mjs`), three feeling words, what exists (photos, product
   UI, brand assets: `rules/brief-interview.md` → Materials), what is ruled out, and the facts a visitor will look for (hours, place, facilities, prices,
   contact: `rules/floor.md` → Facts). With no photos,
   ask which stand-in pictures the user wants and offer the five paths (stock photographs they pick
   or you search, a free AI-generated draft, designed placeholders with drawing, or no pictures:
   `rules/illustration.md`). Say at once which path is used and what it will look like. At the direction gate the user picks from first-screen sketches of each direction; that
   choice sets the composition, so standard effort needs no hero best-of-3. Full-page variants (2–3 whole
   pages, `--variants`) are for thorough effort or when the user asks; the user chooses on
   `compare.mjs` (`--choose user`), the jury only in autopilot.
5. Run `node <skill>/scripts/progress.mjs init --mode <mode> --effort <effort> --gates <style> [--variants N --choose user|jury]`.
6. Read `team/taste.md`, the brand file (`brands/<client>.md`, or `.design/brand.md` in the
   project) if one exists, `designers/<name>.md` if the user is named, and `rules/precedence.md`.
7. Open the mode file and follow it step by step.

## Rules for every step

- Before a step run `progress.mjs check <step>`; after it run `progress.mjs done <step>`. When the
  script refuses, do what the message says. Never edit `.design/progress.json` by hand.
- **Gates.** Show the gate (formats below), then stop and wait for the user's answer. Run
  `progress.mjs approve <gate> --note "<the user's words>"` only after an explicit reply (it refuses a
  gate whose earlier steps are not done or whose file does not exist yet: nothing to approve). Never
  approve for the user unless the run was started with `--gates autopilot`.
- Sample content may fill gaps the brief leaves (dish names, room rates); mark it `[SAMPLE]` in
  `.design/copy.md` and list it in the final report. Proof (quotes, logos, numbers about customers)
  is never sampled: leave the section out or ask for the real thing.
- References follow `rules/copyright.md`: at least three sources, one role each, no assets copied.
- When two rules conflict, `rules/precedence.md` decides. Name the conflict in the report.
- In a long session, re-read `.design/spec.md` before building each section.
- Do not report a check you did not run. If the browser or a subagent is unavailable, say so.
- **Explain every key decision** with its UX reason, its trade-off (when it would be wrong) and a
  source where there is one, in neutral words ("most guidance recommends … because …; an exception
  is …"), so the user can defend the design next to another AI's (`rules/rationale.md`).

## Gate formats

**Brief gate** (`approve brief`). A card of at most 10 lines: what it is, who it is for and their
situation, the one action, the product part (vision, outcome, the one metric, what is in and out of
scope: `rubric/council.md`), the real content and assets that exist (the `## Materials` section of
the brief: photos, product UI, brand assets, and the plan for what is missing), brand constraints,
what to avoid, and your one-line reading of anything unclear. Ask at most 5 questions, only for facts that
block the work.

**Strategy gate** (`approve strategy`, after the roast). This is where the user first sees the
research. Show, in this order:
1. the research summary: the 3–5 findings that change the design, the category clichés, the
   customer's top questions in their own words, and how many sources were read;
2. the strategy: the action that pays, the customer and their awareness level, the message house
   (promise, three pillars, objections), and the storyline as a list of beats;
3. what the roast changed, and any high-severity point you rejected, with the reason;
4. the open questions for the client and the proof that is missing.

**Direction gate** (`approve direction`).
- *Guided:* three cards from `draw.mjs`, each with the idea sentence, composition in one line, type
  and colour approach, and why it fits this subject, with the compositions it will use (`rules/composition.md`). Say which you recommend and why. The user may
  pick one or mix ("type from A, layout from B"); write the mix into the spec.
  Under the cards, the **visual dials** (`rules/visual-dials.md`), each set to your recommendation
  with one reason and what it needs from the client: colour energy, type expression, imagery,
  motion, layout (grid, composed, wild), brand (basic, strong), price. Name team references as presets ("colour like Swehl"). Translate vague words
  into dial values and show the translation back. The answer goes to `.design/targets.json`.
- *Quick:* the recommended card only, plus "the other two are in `.design/directions/` if you want
  them". Continue on "ok", "go on" ("lanjut") or similar.

If the user answers "up to you" or takes the recommendation three times in a row, offer to switch
them to quick gates and, if they agree, write that to `designers/<name>.md`.

**Final gate** (`approve final`). The package from the mode file, written to `.design/deliver.md`:
what was built, screenshots at desktop and phone, what is sample content (`[SAMPLE]` copy, sample UI
marked `data-sample`, every stand-in picture: found photographs with credits, AI-generated drafts, designed placeholders and drawings, with the shot list), open issues (with the engineering
review's verdict, measured budget and open findings), **"Alasan
desain"**: at least three key decisions, each with its UX reason, trade-off and source, and the
head behind it where that helps (`rules/rationale.md`, `rubric/council.md`), and **"How to make it better"**: at most five concrete things the user can do or decide to lift the result (pictures to
supply, with the shot list; real proof to collect; a dial worth turning; a higher effort level; the
signature motion, when the motion spec found no message to move), each with what it would
change.

## When the user changes their mind

Every step depends on the ones before it:
brief → research → strategy → roast → direction → skeleton → spec → copy → build → reason → gate →
look → deliver.

1. Find the earliest decision that changed ("go back to direction B" → `direction`; "the audience is
   students now" → `brief`; "the real problem is price, not fear" → `strategy`).
2. Say the impact in one line before doing anything: what will be redone and what stays.
3. Run `progress.mjs back <step> --reason "<what changed>"`, then redo from that step.
4. Keep earlier work: dealt directions stay in `.design/directions/`, old screenshots in
   `.design/snapshots/`. Never patch a new decision on top of a build made for the old one.

A small change (one colour, one size, one line of copy) is not a turn back: change the token or the
copy, log it with `progress.mjs log`, inspect again.

## When feedback is vague

"Kurang wow", "something's off", "not premium enough": do not guess and repaint the page.
1. Write 2–3 concrete hypotheses ("the hero has no single focal point", "type sizes are too close",
   "the photos are generic").
2. Make small variants of only the affected area (a hero crop A/B/C) and show them side by side.
3. The user picks; write what they picked into the spec as a rule for the rest of the page.

## Learning

At the end ask for one sentence of feedback. Turn it, and anything the user corrected during the
run, into proposed changes to `team/taste.md` (or `designers/<name>.md` for personal taste), shown
as a diff with the source (`project, date, who`). Apply only what the user approves.

## Files

| File | Read when |
| --- | --- |
| `modes/*.md` | The chosen mode, at the start |
| `rules/precedence.md` | At the start |
| `research/method.md` | The research step (every run) |
| `strategy/method.md` | The strategy step: business canvas, customer, message house, storyline |
| `roast/method.md` | The roast step (every run) |
| `rules/objective.md` | Building and fixing: what the inspector measures and the targets; **Speed**: LCP on a lab phone on slow 4G, first-load weight against the spec's budget, pictures, fonts, blocking scripts, with sources and how to build fast by default |
| `rules/floor.md` | The brief (the `## Visitor facts` table), the spec, the build and the gate: the seven measures every delivered page meets (content, facts, interaction, shape and depth, layout, brand, pictures), how each is met, and how a miss is answered |
| `rules/defaults.md` | Writing the spec: the AI defaults to avoid and what to use instead |
| `rules/fundamentals.md` | The spec (Type hierarchy, the Design line) and the build: the craft under every direction, measured by the inspector (F1-F9: body and display leading, caps tracking, centred text, a heading grouped with its text, one lead in the first screen, button colours, one-word last lines, visible keyboard focus), what is judged by eye (scale, alignment, colour proportion, first screen, scanning), each with its source and whether it is evidence or convention; claims not to repeat |
| `rules/copyright.md` | Before using any reference |
| `rules/copy-id.md` | Writing page copy in Bahasa Indonesia, when the client's audience reads Indonesian (the skill itself works in English) |
| `motion/functions.md`, `motion/recipes.json` (via `motion.mjs`) | Writing the motion spec and building motion: the site's message and its one signature motion (or "none found", offered to the user at delivery), the tested motion recipes kept from the team's references (what each shows and carries, when not, trigger, timing, reduced-motion version) and the spec's `Recipes:` line, the required entrance and state transitions with reduced-motion versions, pause control and budget |
| `copy/method.md`, `copy/words.json` | The copy step: the reader framed first, the voice felt not stated, the glossary, reading experience, the skim and explain-back tests |
| `kit/README.md`, `kit/sections.json` | The build step: which tested section answers which customer question, and the rules for using them |
| `brand/method.md` | The brand mode; the direction step of the design modes (read `.design/brand-kit.json` or write a short kit); a placeholder wordmark when there is no logo |
| `rubric/reason.md` | The reason step: every element of the built page names its job or goes |
| `rubric/critic.md` | Briefing the critic subagent; the critique format every juror uses |
| `rubric/jury.md` | The look step and best-of-N at standard effort and above; judging references |
| `rubric/shadow.md` | Standing in for the owner's taste: the shadow juror, briefed with the owner's pairwise choices and measured against them on held-out pairs; the protocol (pairs → voting page → votes → brief in both orders → merge → score), its brief, the thresholds (may decide from 75%, advise from 65%, at least 15 pairs), the owner's own consistency as the ceiling, and its limits |
| `rubric/council.md` | The five heads (Product, Business, Design, Creative, Engineering): what each owns, asks and may veto, where each speaks by effort; the Product question at the brief; the spec's `## Council` sign-off and the starting performance budget; the engineering review after the gate (reviewer brief and `.design/review/engineering.json`) |
| `library/intake.md` | When the team sends references with their notes: the three reading depths (fast read, with motion, full with the jury) and how a reference's motion becomes a recipe |
| `rules/brief-interview.md` | Every question to the user (plain words, what it changes, an example per choice, a recommendation, "leave it to the AI"); the brief step: the one guiding message, the materials (photos, product UI, brand assets; mock or placeholder for missing UI; telling the user about dummy pictures; with no photos, the five stand-in paths and the free key steps for Unsplash, Pexels and Pixabay), liked sites into dials, sketches at the direction gate |
| `rules/stack.md` | The brief step: the stack and component library; an admin panel, dashboard or back office defaults to shadcn/ui (React + Tailwind) until the user agrees another |
| `admin/table.md` | Building any screen that lists records (3+ rows): the data-table rules (the owner's nine basics, right-aligned numbers, the bulk-action bar, and research basics such as sticky header, states, density, row actions), each with why, when not, accessibility and dated sources; what the inspector measures |
| `rules/rationale.md` | Every gate and the deliver report: each key decision with its UX reason, its trade-off and a source, neutral; the "Design rationale" section of `.design/deliver.md` |
| `admin/method.md`, `admin/directions.json` | The direction step of an admin or app screen: the ten style levers (change 3–4, consistently), the style directions from the team's admin references, the variation question, the brand kit overriding a direction, the chosen tokens into the shadcn/ui theme |
| `rules/visual-dials.md` | The direction gate: the dials (colour, type, imagery, motion, layout, brand, price), presets from the library, how to guide the user; brand-led sectors |
| `rules/composition.md` | The skeleton, the spec and the build: layouts that are not rows and columns: the layout dial, the six moves (scale contrast, stagger, overlap, type over picture, empty cells, leaving the frame), the named compositions seen in the team's references and how to build each |
| `rules/illustration.md` | Writing the spec and building when the client has no pictures: the seven picture paths and the quality bar every found or generated picture must pass, finding photographs, AI-generated drafts, designed placeholders (`placeholder.mjs`), a page with no pictures, drawing flat illustration, the shot list |
| `library/labels.md` | Scanning references and searching them: the three layers of labels (measured facts, a description in a fixed vocabulary with evidence, evaluations kept apart), the vocabulary, the labeller's brief, how a scan runs without the owner |
| `library/index.json` (via `library.mjs find`) | The direction step: the team's judged references with their style cards; adapt each to the client or ask (`modes/create.md`) |
| `team/taste.md`, `brands/`, `designers/` | At the start, if present |

## Scripts

| Command | Does |
| --- | --- |
| `progress.mjs init / check / done / approve / back / skip / log / status` | Order of steps, gates, turn back; content checks per step (brief Materials, Visitor facts and Product part, the floor measure at the gate with every miss fixed or answered, spec `## Council` with all five heads, the engineering review with a verdict and no unanswered blocking finding before a standard or thorough look, AI-generated draft pictures named in deliver.md when the brief planned them, an admin brief's Component library with the shadcn/ui default logged, an admin direction's style options with a logged choice or decline, spec Interactions and Motion spec with its `Recipes:` line, deliver.md with "Design rationale" (3+ decisions with a trade-off), …) |
| `brandboard.mjs <brand-kit.json or directions.json> [--out .design/brand] [--no-pdf]` | The brand board: palette with roles and contrast pairs, type, shape and motion, elements, the placeholder wordmark, the brand in use (web hero, price card, social post); `board.html` and `board.pdf` |
| `draw.mjs --sector <s> [--tone <t>] [--have a,b] [--options 3]` | Deals directions into `.design/directions/` (`--list sectors`) |
| `inspect.mjs <url or file> [--out dir] [--allow rule]` | Real-browser check at 1440/768/390, screenshots, design inventory; the design fundamentals (`rules/fundamentals.md`) and a keyboard pass (Tab through the controls: no visible focus is a FAIL); WCAG 2.2 AA checks (`rules/objective.md` → Accessibility: page language and title, viewport, names of links and buttons, field labels, focus hidden under a fixed layer, reflow at 320 px, heading order, moving content) and the share preview; speed on a lab phone on slow 4G against the spec's budget (`checks.speed`; `--allow speed` skips it); INFO `no-favicon`; INFO `placeholder-logo`, `sample-ui` (`data-sample`), `placeholder-image` and `generated-image` for the deliver report; data tables (`admin/table.md`): numbers not right-aligned, checkboxes out of line or under 24px, cut values with no way to read them, selection with no bulk actions (clicks a row at desktop), wide tables without sticky identifier/actions |
| `floor.mjs <url or file> [--brief .design/brief.md] [--sections]` | The floor of `rules/floor.md`, measured on the built page: words, sections, navigation and footer; the brief's visitor facts on the page (`data-fact`); kinds of interaction; sections with a shape or depth cue; different section layouts; sections that are composed (by the layout dial); sections carrying a brand element (`data-brand`, by the brand dial); pictures per section. Writes `.design/inspect/floor.json`; a miss is fixed or answered in `.design/floor.md` |
| `speed.mjs <url or file> [--spec .design/spec.md] [--out f.json]` | Speed alone, in about ten seconds (`rules/objective.md` → Speed): LCP and its element, first-load and after-scroll KB by type (text as gzip), main-thread blocking, pictures too heavy, far larger than shown, unsized or lazy in the first screen, fonts, blocking scripts, video posters; a lab estimate on this machine |
| `lint.mjs <files or folders>` | Stock copy, placeholders, default styling patterns in source |
| `copycheck.mjs <copy.md or page> [--voice .design/voice.md]` | Reading experience and voice, measured: sentence and paragraph length, headline length, long words, self-praise, corporate abstractions, glossary words the reader does not use, generic buttons; prints the skim test |
| `kit.mjs list` / `get <names> [--out dir]` | Tested sections built from tokens (hero with arch photo, price near the action, evidence rows, reveal cards with a tap path, before/after, sticky story, proof quote, FAQ, closing action): the build's starting floor |
| `elements.mjs <url or file> [--out .design/reason]` | The built page with every element numbered, one picture per section and the phone pages, with hints (decorative, endless motion, repeated, unsourced number, stock copy, emoji, twin cards): the input of the reason roast |
| `evidence.mjs <url or file> --dir <dir>` | Evidence pack for the jury: contact sheets, motion frames, outline, motion, reduced-motion and idle results |
| `digest.mjs <dir>` | `digest.md`: the one short file a juror reads first (outline, motion, inventory, findings, page text) |
| `capture.mjs <list.txt> [--jobs 3]` | Runs inspect, evidence, digest and style for a whole batch in parallel (the full read: minutes per page) |
| `read.mjs <url or file> [--out dir] [--budget 90]` | The fast read of a reference, one browser pass inside a time budget (about 20 s): how it moves (libraries, canvases, running animations with duration and easing, keyframes, transitions, sticky elements; per scroll step what is pinned, slower, sideways, faded in, scaled, rotated; hover changes), frames while loading and scrolling and the phone screen on one sheet; `read.md` and `read.json`. Measures, never scores |
| `motion.mjs list` / `find <words> [--ref id]` / `get <ids> [--out dir]` | Motion recipes kept from the team's references, rebuilt and tested: what each shows, the message it carries, when not to use it, trigger and timing, the reduced-motion version, where it was seen; `get` gives the HTML, CSS and JS |
| `dials.mjs suggest <liked dirs> [--dislike dirs]` | Sites the user likes and dislikes → suggested dials, with where they agree and what to avoid |
| `adminoptions.mjs [--kit f] [--brief "…"] [--components sidebar,modal,table] [--only ids] [--recommend id --why "…"]` | Admin style options: 2–3 directions from `admin/directions.json` rendered side by side as real components (sidebar, modal, table), labelled A/B/C with their character and reference ids, restyled by the brand kit, with the reply to copy ("Pilih B"); `.design/options/admin-options.html` + `.json` (shadcn/ui variables per option) |
| `compare.mjs <v1.html> <v2.html> … [--labels a,b] [--blind]` | A page for the user to compare variants side by side at desktop or phone width, score them and copy a reply |
| `photos.mjs search "<query>" [--sheet f.png]` / `get <ref or Unsplash link> [--by name --page link]` / `generate "<what it shows>" [--seed n]` / `credits` / `fit <file or folder> [--widths 800,1600]` | Licensed photographs of the subject's world (Openverse and Wikimedia Commons with no key; Unsplash, Pexels, Pixabay with their free key in `UNSPLASH_ACCESS_KEY`, `PEXELS_API_KEY`, `PIXABAY_API_KEY`), downloaded with their credits; a pasted `images.unsplash.com` link loads without a key, credited "photographer unknown" until the name is given; `generate` makes a free AI draft picture (Pollinations, no key, one per 45 s, watermark), a stand-in marked `data-generated`; `fit` resizes pictures to the widths shown and saves WebP (in the browser, no extra package), printing the `srcset` with width and height |
| `placeholder.mjs --shot <portrait\|team\|product\|food\|place\|hands\|detail\|screen> --label "<the shot>" [--ratio 4:5 --shape arch --kit .design/brand-kit.json --seed n --out f.svg]` / `sheet` | Designed placeholders: a storyboard frame of the shot to come, in the page's colours, labelled with the shot and marked `data-placeholder-image` |
| `fit.mjs <inspect dir> [--targets .design/targets.json]` | The built page against the chosen dials and the team's taste; misses need a fix or a reason |
| `style.mjs <dir>` | Style card of a captured reference: palette, type, shape, motion, tags, do-not-copy |
| `library.mjs build` / `groups` / `find <words> --tags a,b --label k=v --not k=v` | Builds `library/index.json` from judged batches, grouping every reference by sector and by style on its own; finds the closest references with their style; `--label` and `--not` filter on the labels of `library/labels.md` |
| `gallery.mjs cssda [--list winners\|nominees] [--pages 1-10]` | Candidate references from CSS Design Awards: the site's link and the gallery's facts (award, date, category, tags, judges' UI/UX/innovation), one request every 3 s after robots.txt; a bot check stops it (Awwwards, Land-book and Godly were checked and are not collected) |
| `cost.mjs [--since run] [--out .design/cost.json]` | What the run cost, read from the Claude Code transcripts: per agent (main session, each subagent) its calls, base context (paid before it reads anything), peak context, output and dollars at assumed prices; the deliver report's `## Cost` |
| `label.mjs pick <sources> [--n 40]` / `batch <picked> --batch NNN` / `measure <ids>` / `brief <ids>` / `check <ids>` | Labels (`library/labels.md`): a balanced batch from gallery candidates, measured facts (entrance, length, weight, WebGL, pinned, sideways, parallax) and `first.webp`, the labeller's input, and the vocabulary-and-evidence check |
| `smooth.mjs <url> [--dir d] [--cpu 4]` | Scroll stutter against a plain page on the same machine |
| `jury.mjs score / rank <dir>` | Combines AI and human jurors: blended scores, disagreements, vetoes, best-of-N winner; a `"kind": "shadow"` juror counts as the owner's proxy only while its calibration says `may-decide` |
| `shadow.mjs pairs` / `page` / `votes <file>` / `history` / `knn` / `brief [--swap --sheets --anchors 3]` / `merge` / `score <verdicts>` | The shadow juror (`rubric/shadow.md`): a balanced pair set of the library's references with swapped repeats and a held-out share; the owner's voting page (WebP pictures, five-step choice, reasons, per-site scores; published as a private page with a database); the juror's input in both orders; merged verdicts; agreement with the owner and its 90% range → `report.json` with the status |
