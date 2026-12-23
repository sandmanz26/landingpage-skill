# Read: Design that makes you unmistakable — garcy.studio
https://www.garcy.studio/ · read in 29s of 90s · NOT DONE: the page does not scroll: it may move on wheel or key events only, or sit behind an entrance this reader could not pass

## How it moves (measured)
- Libraries: lottie · canvases: 42 (WebGL), largest covers 9% of the first screen · videos: 4 (0 autoplay)
- Running at load: 7 animation(s); e.g. transform 520ms cubic-bezier(0.22, 1, 0.36, 1) [transform] on <li.notification> | background-color 300ms ease [backgroundColor] on <li.notification> | transform 520ms cubic-bezier(0.22, 1, 0.36, 1) [transform] on <li.notification> | opacity 260ms ease [opacity] on <div.notification-content> | joy-turn 45000ms linear ∞ [rotate] on <img.final-joy>
- CSS keyframes: 19 (logo-rise, entry-actions-in, entry-copy-in, player-dim, joy-turn, next-ready, next-float, search-form, menu-expand, disk-arrival, orbit-enter, tv-interference) · CSS scroll-driven rules: 0
- Transitions most used: opacity · 700ms · ease ×2 | transform, opacity · 0.65s, 0.4s · cubic-bezier(0.7, 0, 0.2, 1), ease ×2 | background, color · 0.2s, 0.2s · ease, ease ×2 | transform · 0.75s · cubic-bezier(0.22, 1, 0.36, 1) ×2 | opacity · 650ms · ease ×1 | opacity, visibility · 700ms, 700ms · ease, ease ×1
- Sticky elements: 1 (<div.story-viewport> 892px) · page height 900px

Entrance: the page did not scroll until this was pressed: "Enter studio COOKIES ON SOUND ON Enter without cookies"

## While loading (first screen)
- 400ms: 2 text element(s) visible, 1 animation(s) running
- 1200ms: 6 text element(s) visible, 3 animation(s) running
- 2500ms: 6 text element(s) visible, 2 animation(s) running
- 4500ms: 6 text element(s) visible, 1 animation(s) running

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

Phone first screen: 471 characters of text on the first load

Frames: read-sheet.png (load-*, scroll-*, phone). Motion seen here becomes reusable only when it is written as a recipe: motion/recipes.json (library/intake.md).
