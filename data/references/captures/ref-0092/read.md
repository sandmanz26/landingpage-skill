# Read: A24 — Films
https://a24.raviklaassens.com/ · read in 79s of 90s · NOT DONE: the page does not scroll: it may move on wheel or key events only, or sit behind an entrance this reader could not pass

## How it moves (measured)
- Libraries: lenis · canvases: 1 (WebGL), largest covers 100% of the first screen · videos: 0 (0 autoplay)
- Running at load: 1 animation(s); e.g. grain 600ms linear ∞ [transform] on <div.grain>
- CSS keyframes: 6 (grain, nav-plate-jitter, nav-text-jitter, button-jitter, button-wiggle, scroll-next-hint) · CSS scroll-driven rules: 0
- Transitions most used: all · var(--duration-nav-open) · ease ×4 | background, font-size · var(--duration-ui) · var(--ease-text) ×1 | box-shadow, background, filter · var(--duration-ui) · var(--ease-text) ×1 | all · 0.01ms · ease ×1
- Sticky elements: 0 · page height 900px

## While loading (first screen)
- 400ms: 1 text element(s) visible, 1 animation(s) running
- 1200ms: 2 text element(s) visible, 1 animation(s) running
- 2500ms: 4 text element(s) visible, 1 animation(s) running
- 4500ms: 4 text element(s) visible, 1 animation(s) running

## While scrolling (desktop, what each step did)
- step 1 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 2 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 3 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 4 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 5 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 6 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 7 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 8 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 9 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 10 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll

## On hover (first controls)
- nothing measured

Phone first screen: 310 characters of text on the first load

Frames: read-sheet.png (load-*, scroll-*, phone). Motion seen here becomes reusable only when it is written as a recipe: motion/recipes.json (library/intake.md).
