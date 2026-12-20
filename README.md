# design-director

A Claude skill that designs and improves web pages so they feel designed for their client, not generated to the average. The full design is in [`docs/SPEC.md`](docs/SPEC.md).

**Status: v0.2.** The core flow, the gates and the checking tools work. Every run now has to research (the business, competitors, customers), build a strategy and a storyline, and roast its own plan; the research is returned to the user. The team's reference library (v0.4) and the library of code sections (v0.5) do not exist yet; the design directions come for now from taste-skill's starter library (MIT, see [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)).

## Contents

```
skill/design-director/      ← the skill folder you install
├── SKILL.md                entry point: modes, principles, gates, turning back
├── research/, strategy/, roast/   research method, strategy + storyline, roast (required)
├── modes/                  create, improve (review/restyle/redesign), site, section, app-screen
├── rules/                  objective rules, AI defaults, copyright, precedence, Indonesian copy, fundamentals
├── motion/                 motion as UX
├── rubric/                 critic rubric + calibration log
├── team/                   the team's taste (filled in by the team)
├── brands/, designers/     client and designer profiles (templates)
├── library/                directions library
├── scripts/                progress, draw, inspect, speed, lint, selftest
└── evals/                  test protocol, briefs, trigger tests, fixtures
docs/SPEC.md                specification and the reasons behind it
templates/references-and-briefs.xlsx  Excel template to collect references, test briefs and designers
```

## Installing on a local machine

Needs Node 18+ (22 recommended) and Chromium for Playwright.

```bash
# 1. Copy the skill into the project (or into ~/.claude/skills/ for every project)
mkdir -p .claude/skills
cp -r path/to/landingpage-skill/skill/design-director .claude/skills/

# 2. Install Playwright and its browser
cd .claude/skills/design-director
npm install
npx playwright install chromium

# 3. Check that everything works
npm test
```

Once installed, just ask Claude Code, for example *"Make a page for Senyum Dental, a dental clinic in Bandung"* or *"Review how this dashboard looks"*. The skill starts by itself.

## Tools you can run directly

| Command | What it does |
| --- | --- |
| `node scripts/inspect.mjs <url or file>` | Opens the page in a browser at 1440/768/390px and measures contrast, overflow, fonts, tap targets, hidden content, AI default patterns, design fundamentals (line spacing, heading grouping, focal point, keyboard focus) and speed on a simulated phone on 4G, then saves screenshots and a design inventory |
| `node scripts/speed.mjs <url or file>` | Speed only, about 10 seconds: LCP, when the title is seen (loaders show up), first-load weight by type against the spec's budget, pictures too large or without a size, fonts, blocking scripts. A lab estimate, not data from real visitors |
| `node scripts/lint.mjs <folder>` | Finds stock copy (English and Indonesian), placeholders and default styling patterns in the source |
| `node scripts/draw.mjs --sector health --options 3` | Deals 3 different design directions |
| `node scripts/progress.mjs status` | Shows where the project is in its steps and gates |
| `node scripts/floor.mjs <file> --sections` | Measures the page's "floor": content and number of sections, visitor facts (opening hours, facilities, address), interaction, shape and depth, layout variety, brand elements, pictures |
| `node scripts/read.mjs <url> --out <folder>` | Reads a reference fast (about 20 seconds): how the page moves, a sheet of frames while it loads and scrolls |
| `node scripts/motion.mjs list` | The tested motion recipes; `get <id>` gives the code |
| `node scripts/photos.mjs search "<words>" --sheet sheet.png` | Finds licensed stock photos (no key: Openverse, Wikimedia; with a free key: Unsplash, Pexels, Pixabay); `generate "<picture>"` makes a free AI draft picture; `fit <file>` resizes photos to WebP at the size shown and prints the `srcset` |
| `node scripts/placeholder.mjs sheet` | Designed photo placeholders in the page's colours |

## Filling in the team's taste

1. Write rules in `skill/design-director/team/taste.md` (the format and examples are in that file).
2. Put screenshots of approved designs in `team/approved/` and rejected ones in `team/rejected/`, then note why in the *Anchors* section.
3. To change how strictly the AI-default checks apply, copy `team/taste-rules.example.json` to `team/taste-rules.json`.

## Next steps

1. Set the test briefs (see `skill/design-director/evals/README.md`).
2. Baseline: no skill vs taste-skill vs design-director, judged blind by designers.
3. v0.2: the direction gate with references + hero best-of-3, then v0.3: the team-taste loop.
