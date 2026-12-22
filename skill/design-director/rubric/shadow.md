# The shadow juror: an AI juror calibrated to the owner's taste

The owner asked (2026-12-22) for "a shadow juror with human-like detail and sense, able to validate
taste". What can be built, and what this file defines:

- **Not a human-equivalent mind.** Taste is not a fact a model can verify; it is what a person or a
  team prefers. The only thing any juror can be checked against is that person's choices.
- **A predictor of the owner.** A juror briefed with the owner's own choices and words, that
  judges new pairs the way the owner would, and is **measured** against the owner on pairs it never
  saw as examples. It may stand in for the owner only as far as that measure allows.

Why it is needed (measured 2026-12-22): on the 15 references the owner scored, the existing AI
jurors pick the side the owner preferred in **60%** of 90 pairs (a coin flip gets 50%). They
follow the general rubric (`rubric/jury.md`, business and customer 40%), not the owner, who scores
identity, art direction and motion.

## The data

All in `data/references/shadow/` (built by `scripts/shadow.mjs`):

| File | What it holds |
| --- | --- |
| `pairs.json` | The pair set: every reference in 2-6 pairs, about half within its sector or style group, 6 repeats with the sides swapped, a held-out share (35%, by a hash of the two ids) never shown to the juror as an example |
| `owner-votes.json` | The owner's choices: −2..2 (A much better … B much better), with a reason where given |
| `brief.md`, `brief-swapped.md` | The juror's input, in both orders |
| `verdicts.json`, `verdicts-swapped.json`, `verdicts-merged.json` | The juror's answers; a merged verdict stands only when both orders pick the same site |
| `report.json` | Agreement with the owner, its 90% range, by sector, the owner's own consistency, and the status |

The owner votes on a private page (the "Taste pairs" artifact, built by `shadow.mjs page`; the
votes sit in its database, collections `votes` and `scores`). Claude reads them with the artifact's
database tools, saves the rows to a file and runs `shadow.mjs votes <file>`.

## The protocol

1. `shadow.mjs pairs` → `shadow.mjs page` → the owner votes (60-80 pairs; 1-2 hours, an estimate).
2. `shadow.mjs votes <export>` imports them.
3. `shadow.mjs brief` and `shadow.mjs brief --swap`; run the juror (a subagent with the brief below)
   once on each; each writes its verdicts file.
4. `shadow.mjs merge` → `verdicts-merged.json` (disagreeing orders become abstentions: position bias
   or a close call, either way not the juror's to decide).
5. `shadow.mjs score data/references/shadow/verdicts-merged.json` → `report.json` and its status.
6. Repeat 3-5 after every 20 new owner votes or each new reference batch: taste drifts, and a
   calibration older than the owner's last 20 votes is stale.

## The juror's brief

```
You stand in for one person: the owner of this design team. You do not judge what is good in
general; you predict which of two sites THIS person prefers, and how strongly.

Read first: team/taste.md (their rules, with sources), the training votes in the input file (their
choices, with their own words), and rules/fundamentals.md only for craft they have named.
What the owner rewards, from their record: an identity taken from the subject itself (Mana's can,
Figure Film's aspect ratios), expressive type, colour judged by harmony not count, motion that
carries the message, real photographs, composed layouts that leave rows and columns. What they
reject: flat rectangles, too little content, no interaction, generic layouts, missing visitor
facts (rules/floor.md, their five reasons). They score the look and the feel more than the
business case; do not import the general rubric's weights.

For each pair: open the pictures of both sides (first screen, two scroll frames, the phone) and
skim the reading notes for motion. Decide which the owner prefers and how strongly (−2..2,
positive = A). Give a confidence 0..1 and one line in the owner's terms. Choose 0 only when you
would genuinely not know. Do not let the order shown, the site's fame, its sector or its speed
decide. At most 3 tool calls per pair. Write the JSON file the input names; reply in three lines:
pairs judged, how many 0, the pair you were least sure of.
```

## When it may decide

| Status (`report.json`) | Held-out agreement, at least 15 pairs with an owner choice | What the shadow juror may do |
| --- | --- | --- |
| `may-decide` | 75% or more | Counts in the human column of `jury.mjs` (as the owner's proxy) for ranking variants and scoring references; its abstentions go to the owner |
| `advise-only` | 65-74% | Shown beside the jury as advice; `jury.mjs` leaves it out of every score |
| `not-trusted` / `not-calibrated` | below 65%, or too few pairs | Advice only, and say why |

Enforced: `jury.mjs` counts a juror file with `"kind": "shadow"` only when `report.json` says
`may-decide`, and prints why it did not otherwise. Never, whatever the status: approve a gate for
the owner (`progress.mjs approve` needs the owner's words), outvote an accessibility veto, or
replace the owner's final look (`approve final`).

**The ceiling.** The repeats measure how often the owner agrees with themself (`ownerConsistency`).
A juror cannot meaningfully beat that; if the owner is consistent 80% of the time, 75% is close to
the best possible. Report both numbers together.

## Limits (say them when you report)

- It sees pictures and reading notes, not the scroll as the owner feels it on their machine.
- 15-25 held-out pairs give a wide range (the report's `interval90`): a 75% result may be 58-88%.
- Few-shot briefing, not training: the juror carries no memory between runs beyond the brief.
- Models favour the first option shown, agree too readily, and favour AI-made pages; the swapped
  run and the abstentions catch the first, the held-out measure the rest only partly.
- The owner's taste changes; the status is only as fresh as the last calibration.
- No published study was checked for how well AI judges match one person's design taste; the
  thresholds here are the team's (SPEC §9 set 70% for the critic), not research results.
