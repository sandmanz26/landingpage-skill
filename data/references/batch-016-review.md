# Review batch-016: 16 award-winning sites, two per sector (extra research)

Date: 2026-12-20. This batch was not sent by you. I put it together because you asked for deeper research and more websites.

**How the sites were chosen.** A research agent picked them from Awwwards Site of the Day and Honorable Mentions, 2025-2026. Each site's award was checked on its Awwwards page. There are 8 sectors, 2 sites each:
- spa/yoga
- skincare
- fashion
- food brand
- bakery/café
- hotel/apartments
- dental clinic
- local service/course

Three sites are from Bali (Goldust, Taru, Tandjung Sari). Two more are connected to Indonesia: one of TrueKind's developers has an Indonesian name, and Surfing Academy sells trips to Mentawai and G-Land.

**How they were read and judged.** Each site was read with the fast reader (`read.mjs`). Its speed was measured with `speed.mjs`, a simulated phone on a Slow 4G network with the CPU 4x slower. One juror judged them, me as the coordinator. The data is in `batch-016.json`, the juror file in `jury/batch-016/`.

Not verified:
- The inspector was not run, so contrast, layout shift and tap targets were not measured. No style cards were made either.
- The phone views of Taru Bali, TrueKind, Tandjung Sari and Aventura show only a loader. Tandjung Sari was read mostly behind a pop-up, so its score is the least certain.
- The speed figures are lab estimates on this machine, not data from real visitors.
- You have not scored this batch. Your scores are usually 2-3 points above the juror's.

## Juror scores and speed

| Site | Sector | Score | Lab LCP | First load | Note |
| --- | --- | --- | --- | --- | --- |
| Nettie's Bees | honey, family business | **8.0** | 2.5 s | **549 KB** | the best story, and the lightest |
| Surfing Academy | surf course/trips | 7.5 | 5.8 s | 1.4 MB | hand illustration, a clear trip schedule |
| Casa Momo | apartments, Graz | 7.3 | 1.5 s* | 8.0 MB | the host introduces himself |
| CRISP | barbershop | 7.2 | 7.0 s | 7.8 MB | the price list as a typographic table |
| Yogamaya | yoga studio | 7.0 | 2.5 s | 5.3 MB | the menu as giant type |
| TrueKind | skincare | 7.0 | 1.1 s* | 6.3 MB | title covered by a loader for over 30 s |
| Bernice Bakery | bakery | 7.0 | 15.8 s | 2.3 MB | a tilted "BESTSELLERS" band, a round sticker |
| Aventura Dental Arts | dental clinic | 7.0 | 2.1 s | 5.8 MB | black-and-white portraits + italic serif titles |
| Deadly Ponies | leather bags | 6.9 | 18.8 s | 4.7 MB | the main picture lazy-loaded (FAIL) |
| Taru Bali | body care, Bali | 6.7 | 23.6 s | 5.5 MB | a blank screen while loading |
| LAVA dental | dental clinic | 6.7 | 8.4 s | 1.4 MB | a 32,800px page |
| Krem & Kanel | bakery | 6.6 | - | 1.7 MB | the product's shape as a brand element |
| Agrumea Farm | preserves, Sicily | 6.4 | 9.3 s | 1.9 MB | WebGL, scroll-jacked |
| Almada | fashion | 6.3 | 9.4 s | 9.5 MB | 6.8 MB of video on first load |
| Goldust Spa | spa, Bali | 6.1 | 14.2 s | 16.2 MB | an "Enter with music" gate, a 14 MB video |
| Tandjung Sari | hotel, Bali | 5.8 | 7.0 s | 11.7 MB | a covering pop-up, a 24 MB trailer |

\* These fast LCP figures mislead: what was measured is the loader's text, not the page's content. See finding 2.

## Five findings that change the skill

**1. The admired sites are heavy.** The median first load is about 5.3 MB on a phone. For comparison: the median web home page on a phone is 2.6 MB, and Lighthouse targets under 1.6 MB. Of 16 sites, only 3 really show their content within 2.5 seconds.

So we take their *look*, not their weight. The highest score went to the lightest site: Nettie's Bees, 549 KB. The impression comes from composition, type and photography, not from megabytes.

Added to the skill:
- A speed check in every inspection, with the budget from the spec.
- `photos.mjs fit` to resize photos to WebP.
- The kit made light from the start: first load 314 → 162 KB.

**2. Loaders make the LCP figure mislead.** 7 of 16 sites open with a loader, a 00-99 counter or an "enter" screen. On 4 of them the phone shows only the loader. LCP does not care whether its element is covered, so TrueKind recorded 0.9 seconds while its title was still covered by the counter after 30 seconds.

A new measure, `speed-title-late`, checks when the h1 is really seen, uncovered. The "no loading screen" rule already existed in `motion/functions.md` but was never enforced. Now it is.

**3. Small businesses win with a specific story, not effects.** This is what Nettie's Bees does:
- Numbered chapters from hive to table (01-04).
- A colour scale of honey from light to dark as the product picker.
- A year-long harvest calendar.
- The founder appears as a character ("Nettie, the Queen Bee").

Casa Momo does the same with "Hi, I'm Moritz", and Surfing Academy with photographs of the coach drawn over by hand. This pattern suits your small-business clients, and it can be built without WebGL.

**4. Distinctiveness through type is cheaper than through video.**
- Yogamaya's menu is the hero itself: giant words with an illustration running through the letters.
- CRISP presents its price list as a typographic table.
- TrueKind uses a statement band, "RADICAL TRANSPARENCY. HIDE NOTHING."

All three are light and already covered by the `index-in-type` and `statement-band` compositions.

**5. A pop-up in the first screen spoils the first impression.** It happened on 4 sites: Yogamaya (a promotion), Deadly Ponies (country), Tandjung Sari (newsletter) and Almada (cookies). The inspector already photographs and closes them. Recorded as a pattern to avoid, not a new rule.

## Library candidates

| Pattern | From | Status |
| --- | --- | --- |
| Numbered process chapters, the picture changing as a chapter pins | Nettie's Bees | recorded in the `build-on-scroll` recipe (seen_in) |
| A colour scale of product varieties as the picker | Nettie's Bees | a new composition candidate, not built |
| Words lighting up one by one as they are read | Casa Momo, LAVA, Goldust | a new motion recipe candidate, not built (needs your judgment) |
| A headline wider than the screen, sliding as you scroll | Aventura | recorded in the `type-as-image` recipe |
| The ground colour changing per chapter (cream → forest green) | Taru Bali | recorded in the `chapter-ground` recipe |
| The host or founder as a named character | Casa Momo, Nettie's Bees | proposed for `copy/method.md`, awaiting your approval |
| The price list as a typographic table by tier | CRISP | a composition candidate |
| Hand annotations over photographs | Surfing Academy | a candidate for `rules/illustration.md` |

## Questions for you

1. Please give visual and ship scores (1-10) for the sites that interest you. Not all of them are needed.
2. May I turn "words lighting up as they are read" into a recipe and "the founder as a character" into a copy rule?
