# Review batch-012: SquadEasy, Figure Film, Coveo Music

Date: 2026-11-10 (translated to English on 2026-12-20). Six pages captured (10 minutes, 0 tokens). Two AI jurors judged all three sites together (93 thousand + 101 thousand tokens). Full data: `batch-012.json`.

## Scores

| Site | Category | AI | You (visual/ship) | Combined |
| --- | --- | --- | --- | --- |
| SquadEasy | An employee-engagement app, sold to HR (B2B) | 6.3 | 8 / 8.5 | 7.4 |
| Figure Film | A film production house, London | 6.3 (distinctiveness **9**) | 7 / 8.2 | 7.3 |
| Coveo Music | An independent musician's site | 6.7 (story **8**) | 8 / 8.5 | 7.6 |

## Your notes, measured

**SquadEasy**
- Its category really cannot be read, and that is the page's weakness, not yours. The main headline is a pun, and the words "team-building app" appear only at 18% of the page.
- **Scrollcraft: partly true.** The hero that turns into the app mockup on the phone is worth keeping. The rest is mostly decoration: 9 loops with no pause, statistics that show 0 until their animation runs, and the layout shifting on phones.
- **"Simple colours" is not quite right:** 9 colours were measured.

**Figure Film**
- **"A unique concept": confirmed, and the strongest distinctiveness in this batch.** The pattern repeats on the home page, Works and About: lines labelled with film aspect ratios (2.76:1 to 1:1), a wordmark shaped like a cropped frame, a cream/cobalt/black palette, and a black "LET'S COLLABORATE" footer.
- **"Retro/vintage" is not quite right.** What is used is the language of film framing, not nostalgia.
- The best example of our brand-element rule: **the signature comes from the profession's own world.**
- Its weaknesses are technical: very large layout shift (CLS 1.09), 16 work titles that never appear, no main headline, and text at 9–12px.

**Coveo Music**
- **Simple, white space, tilted photographs, suits a portfolio: true.**
- **The strongest story of the three:** a first-person origin story, a discography numbered 001–011, and "Behind the song" for every release.
- **"Small motion" is partly not right:** 37 elements move on opening, driven by 4 animation libraries. It feels calm, but the number is not small.
- Its weaknesses:
  - a "Credits" pop-up covers the content;
  - a `{TRACK.TITLE}` placeholder leaks;
  - text down to 8.4px;
  - 38 images without alt;
  - no button to the streaming services.

## The pattern across batches

This is the third batch in a row with the same pattern: **strong visual expression, weak technical execution** (text size, layout shift, hidden content). Your "ready to ship" scores are 1.8–2.2 above the AI's, because the AI counts those technical faults as a risk when shipping to a client.

That does not mean your judgment is wrong. The lesson for the skill: **take the expression, without inheriting the technical faults.** Our inspector already catches this kind of fault.

## Library candidates

| Pattern | From | Function |
| --- | --- | --- |
| A signature from the profession's world (aspect-ratio lines as the page grid) | Figure Film | Reads at once as "this is a film production house" |
| A wordmark shaped like the medium (a cropped film frame) | Figure Film | A brand element without illustration |
| A hero that turns into the product on scroll | SquadEasy | From promise to product in one movement |
| A numbered archive + "Behind the song" | Coveo | Story through an archive |
| Slightly tilted photographs in a calm grid | Coveo | Breaks monotony without clutter |
