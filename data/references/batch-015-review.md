# Review batch-015: Outfit, Capitolium, L'Oiseau Dé, Indigo (fashion, women, beauty)

Date: 2026-11-16 (translated to English on 2026-12-20). Read with the fast reader (22-46 seconds a site), judged by one juror (the coordinator, Fable 5.2). One view, not a panel. Data: `batch-015.json`; your notes are kept word for word in `jury/batch-015/owner.json`.

Not verified:
- The inspector was not run: contrast, layout shift and tap targets were not measured.
- Capitolium (20,000px) and Indigo (43,000px) were read only for their first 6,000-11,000px. The phone views of both show only the opening screen.
- Outfit's product detail page was not read, so your note about it was not checked.

## Juror scores

| Site | Category | Score | Strongest | Weakest |
| --- | --- | --- | --- | --- |
| Outfit (hellohello) | fashion, shop | 7.1 | distinctiveness 9, craft 8 | customer 6, story 6 |
| Capitolium | fashion, jersey launch | 7.4 | story 9, distinctiveness 9 | customer 6, clarity 6 |
| L'Oiseau Dé | beauty, shop (Framer template) | 6.8 | clarity 8, craft 8 | business 6, story 6 |
| Indigo | fashion, jewellery | 7.2 | story 9, distinctiveness 9 | business 6, clarity 6 |

You have not given numbers for this batch. Across the last five batches, your scores are usually 2-3 points above the juror's.

## Your notes, measured

**Outfit**
- **"Not a template, a play of typography": true.** One tight grotesk, one red for all text, used at two extremes: 12px captions and a sentence about 100px tall.
- **"Products arranged differently": true, and measured.** 4 of 5 sections are freely composed: products appear at three sizes (a row of four, a small pair, one bag half the screen wide) with empty cells between them.
- Other weaknesses: a black screen with a counter for about 4 seconds before the content appears, and almost no story about the brand.

**Capitolium**
- **"A very good scrolling experience that draws you into the story": true.** 12 screen-high pinned panels were measured. Text moves slower than the page (0.1-0.65 times), headline letters arrive one by one, arched windows widen until they fill the screen, and one chapter moves sideways.
- Its identity is taken from one place: the arches, marble and carved lettering of the Capitole building.
- Weaknesses: three gates before the content (a loading screen, a cookie panel, an "Entrer" button), and the site is heavy (8 videos).

**L'Oiseau Dé**
- **"It wins on good photography": true.** Without its photographs this page is only colour tiles and labels.
- **"The layout is not monotonous": true.** There are six different arrangements: a headline across a photograph, a running band, a checkerboard of photos and colour, small photos stepping down diagonally, a product row, a list of brands as large type.
- Note: this is a Framer template. Its business content is sample content, and its fixed button sells the template.

**Indigo**
- **"Smooth transitions, good photographs, the brand felt while scrolling": true.** Each chapter opens on a full-screen cover with a headline in cut-paper letters. Photographs enter from the side, and a ring floats across the chapters.
- Every chapter has the same order (cover, headline, text, photograph, product), so visitors learn the pattern quickly.
- Weaknesses: a sound gate before the content, no price or way to buy (only "Request info"), and a very long page.

## What enters the skill from this batch

1. **Composition rules** (`rules/composition.md`): 12 named compositions from your references, for example `scale-scatter` (Outfit), `window-open` and `horizontal-track` (Capitolium), `checker-fields` and `stepped-drift` (L'Oiseau Dé), `chapter-cover` and `offset-pair` (Indigo). Each with its use and how to build it.
2. **The layout dial**: grid, composed (default), wild. For fashion and beauty the recommendation is "wild".
3. **The brand dial**: basic or strong. For fashion, beauty and women's products it is asked as its own question in the brief, with "strong" recommended.
4. **A new measure in the floor**: 40% of sections must be freely composed (60% when the dial is "wild"). Measured: the sites you like 57-80%, the blind-test pages 0-17%.
5. **The "visitor walk" test** in the copy step: at least five things the visitor wants to do or find out, where the page answers each, and how many screens down.
6. **This batch's motion** is linked to the existing recipes. Two movements have no recipe yet: a chapter that moves sideways (Capitolium) and cut-letter headlines (Indigo).
