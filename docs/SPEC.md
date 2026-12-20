# Skill specification: design-director (working name)

Status: draft v0, 29 October 2026 (translated to English on 2026-12-20). This document answers one question: **what happens when people use this skill**, and why each step is designed the way it is.

## 1. Goal

Produce web designs, new pages as well as improvements to existing UI, that are:

- specific to the client, not the average of the category;
- in line with the taste of the design team using it, not the universal taste of the skill's author;
- proven to win blind tests by human designers against two baselines: no skill, and taste-skill v2.

## 2. Design principles and their technical reasons

| # | Principle | Reason from how the model works |
| --- | --- | --- |
| 1 | A thin core, details loaded when needed | A full context dilutes instructions. `SKILL.md` at most about 3k tokens; total context per step aimed at 20k tokens or less |
| 2 | Decisions are written before code | The model writes in one direction, top to bottom, and does not go back. A written spec stops decisions being taken silently in the middle of the code |
| 3 | Humans come in at the cheapest point | Taste matters most at the direction decision. Two short gates (brief, direction) work better than long revisions at the end |
| 4 | The team's taste is data, not universal rules | Universal rules become a "skill style" that is in time recognised as a tell. The team's taste profile and the client's brand profile are loaded every time |
| 5 | Scripts for what is certain, the model for judgment | Finding references, lint, inspection and similarity checks are done by scripts: zero tokens, consistent results |
| 6 | The judge is not the maker | A model is lenient with its own work. Critique is done by a subagent with a clean context that sees only screenshots and does not know who made them |
| 7 | Respect what exists | Improvement modes work at the token and component level, not by overriding pages. This is the main reason taste-skill often fails when improving UI |
| 8 | Learn through files | The model does not remember between sessions. After each job the skill proposes changes to the taste profile; a human approves them |

## 3. Modes

The skill picks the mode in the first step from the words of the request and the contents of the project. When unsure, it states its guess in one line and goes on.

| Mode | Triggered by | Result |
| --- | --- | --- |
| **Create** | A new page or site | A complete page + spec + screenshots + report |
| **Review** | "review", "audit", "why does this look bad" | A report of findings + the 3 changes with the most impact. Changes no code |
| **Restyle** | "improve the look", layout kept | Tokens and components updated, structure kept |
| **Redesign** | "overhaul", "redesign" | A new structure; content, stack and behaviour kept |
| **Section** | One section or component | A section that fits the design around it |
| **Site** | More than one page, or a stepped flow (onboarding, checkout) | The shared system first (tokens, navigation, footer, components), then page by page; see §13 |

Extra flags: **app screen** (dashboard, admin, settings) uses the rules for working screens, not for marketing pages. **Autopilot** skips the human gates and records every choice with its reason, for environments without interaction.

## 4. The Create flow

Example request: *"Make a page for Senyum Dental, a dental clinic in Bandung."*

| Step | What the skill does | What the user sees | Gate |
| --- | --- | --- | --- |
| 0. Load | `SKILL.md`, `team/taste.md`, `brands/<client>.md` if there is one | — | — |
| 1. Brief | Extracts the facts from the request and the project files. At most 5 questions, only for what blocks the work | A **brief card** of 10 lines or fewer: product, audience, the one main action, the assets that really exist, what to avoid | **Gate 1**: confirm or correct |
| 2. Subject and argument | An inventory of 8–12 things only this client has. The page is written as a claim and its proof per section; a section without a claim is removed | A summary of the argument and the order of sections | — |
| 3. Direction | The `find_refs` script takes 12 candidates from the team library and filters them for variety, then the skill builds 3 directions. Each direction has a table of decisions, 3 reference thumbnails with their roles, an idea sentence and the result of the competitor test | **3 direction cards** that are really different | **Gate 2**: pick one, or mix ("type from A, colour from B") |
| 3b. Skeleton | A grey skeleton (wireframe) of the chosen direction rendered at 1440 and 390px: the composition of each section, the dense/airy rhythm, a mobile composition of its own, extreme-content tests (long names, 3 vs 7 items, no picture) | Skeleton screenshots | With Gate 2, or approved silently in the quick gate style |
| 4. Spec | Tokens as CSS variables, the section plan, the table of reference roles and the idea sentence saved to `.design/spec.md` | A one-page spec | Optional |
| 5. Copy | All the copy is written before the markup, with real content from the brief. Sample content is marked to be replaced | — | — |
| 6. Build | Tokens → hero → sections → pictures. The hero is made in **3 variants**, judged blind by a critic subagent, and the best one goes on. Sections are adapted from the library of code sections | — | — |
| 7. Automatic gate | `lint` + `inspect` at 1440/768/390px: the objective rules + the rules from the taste profile + a similarity check against the references | — | 0 FAIL required |
| 8. Look | A critic subagent (clean context, screenshots only, the team's rubric) judges. Fix the top 3 problems, at most 3 rounds | — | — |
| 9. Deliver | Files, desktop and mobile screenshots, the spec, the check report, the list of sample content to replace | **The delivery package** | **Gate 3**: approve or ask for revisions |
| 10. Learn | Asks for one sentence of feedback, then proposes changes to `team/taste.md` as a diff | Proposed new rules | The designer approves |

## 5. The improvement flow (Review, Restyle, Redesign)

| Step | What the skill does |
| --- | --- |
| 0. Know the project | Detect the stack and the design system: Tailwind config, CSS variables, component library, token files |
| 1. Record the starting point | `inspect` at 3 screen widths + a **token audit**: how many unique colours, font sizes, spacing values, radii and shadows are really used. The result is a "design debt" report in numbers |
| 2. Review | A critic subagent judges the screenshots. Findings are ranked by impact and risk. **Review mode stops here** |
| 3. Gate | The designer chooses which improvements to make |
| 4. Fix at the lowest layer | Tokens first, then components, then pages. Page overrides are forbidden when a change of token or component would do. Order: type → colour → frame and spacing → states → components |
| 5. Record the end point | `inspect` again, a visual before/after comparison, a regression check (links, forms, menus still work) |
| 6. Report | Before and after numbers side by side: colour count, font sizes, FAILs, contrast |

## 6. Context per step

Target: no step loads more than about 20k tokens of instructions and references.

| Step | What is loaded | Estimated tokens |
| --- | --- | --- |
| 0–2 | `SKILL.md`, the mode file, the taste profile, the brand profile | about 7k |
| 3 | + a summary of 12 candidates (compact JSON) + 9 small thumbnails | about 6k |
| 4–6 | The spec + 2–3 relevant code sections, replacing what step 3 loaded | about 8k |
| 7–8 | The inspection report + screenshots (in the critic subagent, not in the maker's context) | about 6k |

For comparison: taste-skill v2 loads a `SKILL.md` of about 10k tokens, plus reference files of up to some ten thousand tokens each.

## 7. File structure

```
skill/design-director/
├── SKILL.md                 router + principles + short flow
├── modes/                   create.md, improve.md, app-screen.md, section.md
├── rules/
│   ├── objective.md         universal measurable rules (contrast, overflow, headline lines, spacing scale)
│   ├── defaults.md          the AI default patterns that are detected
│   └── copyright.md         rules for references
├── rubric/critic.md         the critic's rubric (weights from the team)
├── team/                    filled in by the team: taste.md, approved/, rejected/
├── brands/                  one file per client
├── library/                 index.json + thumbs/ (exemplars from the team library)
├── sections/                code sections by role (hero, pricing, …)
├── scripts/                 find_refs, inspect, lint, similarity, tokens_audit
└── evals/                   test briefs + results
```

The full reference library is kept outside the skill; the skill carries only the index and the exemplars.

## 8. Differences from taste-skill v2

| Area | taste-skill v2 | design-director |
| --- | --- | --- |
| Ideas founded on the subject | Yes (inventory, competitor test) | Used, with attribution (MIT) |
| Choosing a direction | Shuffled by a script, chosen by the AI itself | Drawn from the team library, decided by the designer |
| Taste | The repo owner's universal rules | The team's taste profile + the client's brand profile |
| Data | 247 sites from global galleries | The team's references, matched to its business models and markets |
| Judge | The model that made it | A clean, blind subagent with the team's rubric |
| Improving UI | A side path, often colliding with the design system | A first-class mode: token audit, lowest layer, regression check |
| Context size | Very large | Lean, loaded per step |
| Learning | Revised by the repo owner | A taste loop per team, approved by humans |
| Proof | Model judges, wins 4 of 16 briefs against no skill | Designer judges, target a 60% or better win rate against taste-skill |

## 9. Measures of success

- **Create:** win 65% or more of blind pairwise votes by at least 3 designers, on 20 briefs (60 votes per comparison), against taste-skill v2 and against no skill. With 60 votes, 65% means p ≈ 0.014; a 60% target (p ≈ 0.08) cannot yet be told apart from chance. 5 of the 20 briefs are kept as a **hold-out** that is never used while revising the skill, so the skill is not only good at its practice questions.
- **Critic:** the critic subagent's choice matches the designers' majority choice on 70% or more of the pairs. Below that, the critic's rubric is revised before it is used to choose variants.
- **Improvement:** 80% or more of proposed improvements are accepted by the designer; zero functional regressions.
- **Variety:** results from different briefs do not look alike (measured by visual similarity).
- **Copyright:** no result passes the similarity threshold with any reference.

## 10. Build order

Each new version goes ahead only if it beats the previous version in testing.

| Version | Contents |
| --- | --- |
| v0.1 | `SKILL.md`, the Create and improvement modes, the objective rules, the inspector, the critic subagent, the spec file |
| v0.2 | The direction gate (3 direction cards) + hero best-of-3 |
| v0.3 | The team's taste profile, brand profiles, the learning loop |
| v0.4 | The team reference library (1,000) + `find_refs` |
| v0.5 | The library of code sections |

## 11. Known limits

- The critic subagent needs an environment that supports subagents (Claude Code). Elsewhere, critique is done in a separate step that loads only the screenshots; weaker, but still better than judging from code.
- The inspector needs Node and Chromium. Without them the automatic gate does not run, and the report has to say so.
- The human gates add 2–3 minutes per project. Autopilot mode is available, with lower expected quality.

## 12. Project state and "turn back"

Every decision is kept in the project's `.design/` folder, not only in the conversation, because a conversation can get long, be cut or be restarted.

```
.design/
├── brief.md            the approved brief card
├── argument.md         the subject inventory + the claim per section
├── directions/         all three directions are kept, the ones not chosen included (A.md, B.md, C.md)
├── spec.md             the active spec, with a version number
├── decisions.log       one line per decision: time, step, decision, reason, who
└── snapshots/          screenshots of every version ever delivered
```

**Dependency map.** Every step depends on the ones before it:

brief → argument → direction → skeleton → tokens → copy → sections → pictures → motion

**The turn-back protocol.** When the user changes their mind ("back to direction B", "the audience turned out to be young people"):

1. The skill identifies which decision changed and records it in `decisions.log`.
2. Only the steps **after** that decision are undone; the ones before it stay.
3. The skill states the impact in one line before working: "Switching to direction B: the tokens, the skeleton and 4 sections are rebuilt; the brief, the argument and the copy stay."
4. Old directions are not deleted. The user can go back again without losing work.
5. A small change (one colour, one size) does not trigger this protocol; change the token and record it.

Patching an old result with a new decision on top is forbidden. That is what produces muddled designs.

## 13. Complex flows: many pages and stepped flows

**Site mode:**

1. **A sitemap + the role of each page**, flows included (for example landing → pricing → sign-up → onboarding).
2. **The shared system first:** tokens, navigation, footer, base components and one reference page. The direction gate is held once for the whole site.
3. **Page by page**, each with its own argument, but using only the shared system.
4. **A consistency check across pages:** the same tokens, the same components, no values outside the system.
5. **A logic spec** for the parts that have behaviour: states, edge cases and acceptance tests with the expected answers (format from the team's guide).

For large projects, each page is worked in a separate session or subagent that loads only `.design/`, so the context does not pile up.

## 14. Users with different styles

### Gate styles

| Style | Suits | Gate form |
| --- | --- | --- |
| **Guided** (default) | Designers who want to take part | 3 direction cards, pick or mix |
| **Quick** | Users who do not like choosing | One recommendation + a one-sentence reason + "go on?". The two alternatives are shown only on request |
| **Autopilot** | No interaction | No gates; every choice and its reason are recorded in the report |

When the user answers "up to you" or takes the recommendation three times in a row, the skill offers to switch to the Quick style and records the preference in the user's profile. A recommendation is always marked as one, and the other options stay really different, not three near-identical variations.

### Taste that is hard to put into words, or contradicts itself

- **Calibration by comparison.** People find it easier to choose than to explain. The skill shows 4–6 pairs of small thumbnails that differ on one axis ("more to the left or to the right?"). The answers place the brand on a positioning scale without the user having to write adjectives.
- **The reverse brief.** "Name 1–3 sites you do not like, and why." Concrete dislikes are easier to get than wishes.
- **The tension table.** When wishes conflict ("premium but friendly"), the skill writes down where each one applies: "premium in the type and the space, friendly in the copy and the photographs". The user corrects the table, not the design.

### Vague feedback after the build

"Not wow enough" or "not quite right" is not guessed at. The skill:

1. Writes 2–3 hypotheses about the cause ("the hero's focus is weak", "too little contrast in size", "the photos are too generic").
2. Makes small variants **of that area only** (hero crops A/B/C), instead of overhauling the whole page.
3. The user picks; the choice becomes a rule in the spec.

### Team taste vs personal taste

Layers of taste: `team/taste.md` (shared) → `designers/<name>.md` (personal, optional). When they conflict, the precedence order of §15 applies. Every taste rule records where it came from (project, date, who) and is reviewed after 3 months, so stale rules do not apply silently.

## 15. Rule precedence

When two rules conflict, the higher one wins:

1. Objective rules: accessibility, contrast, no overflow, functions keep working
2. Copyright and the rules for references
3. The client's brand profile
4. This project's brief and the decisions in `decisions.log`
5. The designer's personal taste
6. The team's taste
7. The skill's defaults

A conflict settled by these rules is named in the report.

## 16. Layout structure

The skeleton (step 3b) settles the structure before the style:

- **One grid, the same outer margin left and right;** asymmetry only inside the grid.
- **Neighbouring sections do not use the same composition;** one word per section (split, list, full-bleed, statement…) is never repeated back to back.
- **Rhythm:** the space between sections is clearly larger than the space inside a section; at least one dense section and one airy one.
- **Mobile is a composition of its own,** not the desktop squeezed: order, crops and headline lines are planned.
- **Extreme-content tests** before the style: long names or titles, different numbers of items, missing pictures, Bahasa Indonesia text, which is usually longer than its English version.

## 17. Internal simulation (a walkthrough on paper)

Each scenario was run as a walkthrough against the v0 design (§1–§11) and the design after the fixes (§12–§16). This judges the design, not the results of running a model; the real numbers come from the tests in §9.

| # | Scenario | v0 | After the fixes | How it is handled |
| --- | --- | --- | --- | --- |
| 1 | A complete brief, an active designer | Handled | Handled | The Create flow |
| 2 | A one-sentence brief, no assets | Partly | Handled | Brief card + labelled sample content + a picture strategy |
| 3 | A user who does not like choosing | Fails: the gates become a burden | Handled | Quick style + recommendations + learning the preference |
| 4 | Back to direction B after the build | Fails: the result is patched | Handled | `.design/` + dependency map + turn-back protocol |
| 5 | The audience changes midway | Fails | Handled | Undo from the brief step; copy and direction rebuilt |
| 6 | "Premium but friendly, like A but not too…" | Partly | Handled | Calibration by comparison + tension table |
| 7 | "Not wow enough" | Fails: guessed at | Handled | Hypotheses + small variants per area |
| 8 | A 5-page site + a sign-up flow | Fails: one page only | Handled | Site mode + shared system + logic spec |
| 9 | Strict brand guidelines | Partly | Handled | Brand profile + precedence order |
| 10 | Fix a Tailwind + shadcn dashboard | Handled | Handled | Improvement mode, token layer, app-screen flag |
| 11 | Two designers with different taste | Fails | Partly | Taste layers; conflict between people still needs a team decision |
| 12 | A long session, the spec starts being forgotten | Partly | Handled | `.design/` is re-read before each section; a new session only needs that folder |
| 13 | The critic likes a style the team dislikes | Fails: not detected | Handled | Critic calibration against designer votes (70% or more) + approved/rejected examples as anchors |
| 14 | An environment without Chromium or subagents | Partly | Partly | Documented degradation; quality does drop |
| 15 | The 1,000-reference library is not ready | Fails: directions have no source | Handled | v0.1 uses a starter directions library (taste-skill, MIT, with attribution) + the team's existing references |

Summary: v0 handles 2 of 15 scenarios fully, 5 partly, 8 fail. After the fixes: 13 handled, 2 partly. The two left are outside the skill's control: differences in taste between people, and an environment without the tools.

## 18. Motion as part of UX

Motion is designed in the spec (step 4), not added at the end. There is no quota of moving elements; every movement must have a function.

| Function | Example | Rule |
| --- | --- | --- |
| Feedback | Hover, press, focus, button loading | Required on every control, 120–200ms |
| Orientation | Changing page, opening a panel, switching tabs | Shows where from and where to |
| Continuity | A thumbnail grows into the detail page's hero | The same element stays recognisable as it moves |
| Storytelling | A scroll that reveals the steps of a process | At most 1–2 per page, derived from the page's idea |
| Atmosphere | A looping video, a slow drift on a photograph | One, never in the way of reading |

The **motion spec** holds tokens (fast/medium/slow durations, easing, travel distance, stagger), the choreography per section, page transitions, and one signature move.

**Implementation choices**, lightest first: CSS → View Transitions API (page transitions; browsers without support simply get none) → GSAP + ScrollTrigger or Motion (complex choreography) → Lenis (smooth scroll, only when the direction needs it).

**The motion gate:**

- Only `transform` and `opacity` are animated; no layout shift; late frames are measured.
- `prefers-reduced-motion`: all content stays, only the movement goes.
- Content reads without JavaScript; no loading gate holds the content back.
- Frame strips during load, scroll and transitions are judged by the critic.

**The motion catalogue.** Animations from references are recorded as recipes in our own words and numbers: trigger, property, duration, easing, stagger, UX function. The source site's code is not copied.

**Motion capture (pipeline):** a headless browser opens the site and records:

1. Frame strips at 10–30 per second at the moments that matter: the first 4.5 seconds, every scroll step with real mouse input, hover, and page transitions.
2. Animation data: `document.getAnimations()`, the loaded CSS transitions and keyframes, GSAP and ScrollTrigger timelines when exposed, detection of Lenis, Barba/Swup, View Transitions, WebGL.
3. Quality: late frames, layout shift, time until the content can be read.

A video model (Gemini, for example) may be used as an optional step for a rough description of a long video. The numbers still come from the code, because sampling one frame a second misses animations under a second.

## 19. Local use

- **Needs:** Node 22+, Chrome/Chromium and Playwright for the pipeline scripts. Without them the skill runs in a limited mode and the report says so.
- **Installing:** `.claude/skills/design-director/` in the project (for that project) or `~/.claude/skills/` (for all of the user's projects). For teams, shared as a plugin.
- **The reference library** lives outside the skill, pointed to by the `DESIGN_LIBRARY_PATH` variable. The skill still runs without the library, using the built-in directions library.
- **Capture safety:** third-party sites are opened in an empty browser profile with no login and no credentials; downloaded files are kept in a separate folder and treated as data, not code.

## 20. The second roast: further gaps and their fixes

| Gap | Risk | Fix |
| --- | --- | --- |
| Long steps written as prose | The model skips steps, above all in long sessions | **Gates guarded by a script:** `.design/progress.md` records the status of each step; the build script refuses to run when the spec is missing or not approved; the report script refuses when the last inspection is older than the last change |
| The skill does not trigger, or triggers on non-design tasks | The skill is not used, or gets in the way of other work | The skill description is tested with 20 "must trigger" and 20 "must not trigger" prompts |
| Every task gets the full process | Small tasks become slow and expensive | **Effort levels:** quick (a section, no best-of-3, one gate), standard (a page), thorough (a site or a pitch, best-of-3 on every key section) |
| No pictures | The page feels empty, or uses stock photos | **Order of picture sources:** the client's own → an image generator if available → licensed open archives (a script from taste-skill, MIT) → drawn in code → type only. Stand-in pictures are always listed in the report |
| Copy in Bahasa Indonesia | Stiff translation, inconsistent "Anda/kamu", longer text breaking the layout | Indonesian copy rules: one form of address per brand, no literal translations, text length tested in the skeleton |
| Different stacks | Results only fit static HTML | Tokens are mapped to their target: CSS variables, the Tailwind theme (v3 and v4), or the component library's theme |
| Results cannot be repeated | Hard to compare versions of the skill | The seed of the direction deal is recorded; the skill version and the critic prompt are recorded in every report |
| No record of quality over time | No way to know whether the skill gets better or worse | Every run writes one line to `evals/runs.jsonl`: mode, FAILs, critic score, gate decisions, feedback |

## 21. File structure (updated)

```
skill/design-director/
├── SKILL.md
├── modes/            create.md, improve.md, site.md, section.md, app-screen.md
├── rules/            objective.md, defaults.md, copyright.md, copy-id.md, precedence.md
├── motion/           functions.md, tokens.md, recipes.json
├── rubric/           critic.md, critic-calibration.md
├── team/             taste.md, approved/, rejected/   (filled in by the team)
├── designers/        <name>.md                         (optional)
├── brands/           <client>.md
├── library/          index.json, thumbs/, directions-seed.json
├── sections/         code by role
├── scripts/          find_refs, draw, inspect, lint, similarity, tokens_audit,
│                     motion_audit, progress, assets
└── evals/            briefs/, holdout/, runs.jsonl, trigger-tests.json

pipeline/             capture (layout + motion), dedupe, palette, slice, tag
```

## 22. The final Create flow, in short

1. Load the core + team taste + brand → 2. Brief card (gate 1) → 3. Subject inventory + argument → 4. Three directions from references (gate 2, Guided/Quick/Autopilot style) → 5. Grey skeleton + extreme-content tests → 6. Spec: tokens, sections, reference roles, motion spec → 7. Copy → 8. Build (hero best-of-3 at standard effort and above) → 9. Automatic gate: layout, accessibility, motion, similarity → 10. A calibrated critic, at most 3 rounds → 11. The delivery package (gate 3) → 12. Learn: proposed changes to the team's taste.

## 23. What cannot be known before testing

- Whether designers really prefer the direction gate to directions chosen by the AI.
- Whether the hero best-of-3 is worth its time.
- Whether the critic can reach 70% or more agreement with designers.
- Whether a 1,000-reference library adds wins on top of a strong process.

Each is tested in the version that introduces it (§10), and dropped if it does not win.

## 24. Research, strategy and roast as required steps (v0.2)

A design is judged on three things at once: it serves the business, it answers the customer, and it looks right. So every run now carries out three steps without being asked:

- **Research** (`research/method.md`): the business, 3–6 competitors and their category clichés, the customers' voice in their own words, their level of awareness, the proof that exists and what is missing. Every finding is labelled Fact/Inference/Assumption with its effect on the design. The report is returned to the user.
- **Strategy** (`strategy/method.md`): the business canvas, the customer profile, the message house, a storyline chosen from the level of awareness (one step per section: question → answer → proof → reason to continue), then the idea.
- **Roast** (`roast/method.md`): a separate subagent attacks the plan from four points of view (a sceptical customer, a competitor's marketer, the business owner, a senior art director), plus a pre-mortem and a check for contradictions with the research. Every point must be answered; the roast may change the design direction.
- A new **strategy gate**: the user sees the research, the strategy and what the roast changed before choosing a visual direction.
- The critic's rubric now judges business, customer and story alongside clarity, distinctiveness and craft, including the "5-question test".
- `progress.mjs` refuses research without a list of sources and a roast that has not been answered. Research and roast cannot be skipped at any effort level.
