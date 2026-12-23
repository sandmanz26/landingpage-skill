# Read: SSTR — Friction Reduction Systems
https://sstr.tech/ · read in 32s of 90s · NOT DONE: the page does not scroll: it may move on wheel or key events only, or sit behind an entrance this reader could not pass

## How it moves (measured)
- Libraries: gsap, scrollTrigger, lenis, barba · canvases: 1 (WebGL), largest covers 0% of the first screen · videos: 3 (3 autoplay)
- Running at load: 5 animation(s); e.g. cctpPreloaderBlink 1200ms linear ∞ [opacity] on <span.preloader__square> | scrollHintMove 3000ms linear ∞ [transform,opacity] on <div.scroll-hint__chev> | scrollHintMove 3000ms linear ∞ [transform,opacity] on <div.scroll-hint__chev> | scrollHintMove 3000ms linear ∞ [transform,opacity] on <div.scroll-hint__chev> | scrollHintPulse 2000ms linear ∞ [opacity] on <span.scroll-hint__text>
- CSS keyframes: 4 (cctpPreloaderBlink, cctpRevealFallback, scrollHintMove, scrollHintPulse) · CSS scroll-driven rules: 0
- Transitions most used: opacity · 0.3s · ease ×5 | background-color · 0.2s · ease ×4 | color · 0.2s · ease ×3 | all · 0.65s · cubic-bezier(0.625, 0.05, 0, 1) ×2 | background-color · 0.3s · ease ×1 | color, background-color · 0.2s, 0.2s · ease, ease ×1
- Sticky elements: 0 · page height 13934px

## While loading (first screen)
- 400ms: 0 text element(s) visible, 0 animation(s) running
- 1200ms: 9 text element(s) visible, 1 animation(s) running
- 2500ms: 2 text element(s) visible, 50 animation(s) running
- 4500ms: 2 text element(s) visible, 5 animation(s) running

## While scrolling (desktop, what each step did)
- step 1 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 2 at 0px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 3 at 890px: pinned 158 (<div.container>; <div.nav_wrap>; <div.nav_items-wrap>; <a.nav_logo-container>) · slower 2 (<div.hero_bg-video> ×0.79; <video> ×0.79) · faster 0 · sideways 2 (<img.shape> →43px; <img.shape> ←45px) · faded in 5 (<div.hero_scroll-darken>; <div.heading_container>; <div.grid-col>; <div.grid-col>) · scaled 7 (<img.shape> ×1.25; <img.shape> ×1.14; <img.shape> ×1.14; <img.shape-engineering> ×1.21) · rotated 3 (<img.shape-engineering> 38°; <img.shape-engineering> -38°; <img.shape-engineering> 77°)
- step 4 at 1788px: pinned 158 (<div.container>; <div.nav_wrap>; <div.nav_items-wrap>; <a.nav_logo-container>) · slower 0 · faster 2 (<span> "0
1
2
3
4
5
6
7
8
9
0
1
2
3
4
5
6
7
8
9" ×1.42; <span> "0
1
2
3
4
5
6
7
8
9
0
1
2
3
4
5
6
7
8
9" ×1.84) · sideways 0 · faded in 5 (<div.heading_container>; <div.grid-col>; <div.grid-col>; <div.grid-col>) · scaled 0 · rotated 0
- step 5 at 2681px: pinned 158 (<div.container>; <div.nav_wrap>; <div.nav_items-wrap>; <a.nav_logo-container>) · slower 0 · faster 2 (<span> "0
1
2
3
4
5
6
7
8
9
0
1
2
3
4
5
6
7
8
9" ×1.21; <span> "0
1
2
3
4
5
6
7
8
9
0
1
2
3
4
5
6
7
8
9" ×1.32) · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 6 at 3594px: pinned 158 (<div.container>; <div.nav_wrap>; <div.nav_items-wrap>; <a.nav_logo-container>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 7 at 3787px: pinned 154 (<div.container>; <div.nav_wrap>; <div.nav_items-wrap>; <a.nav_logo-container>) · slower 4 (<div.cap-line> "Friction and vibration act in" ×0.19; <div.cap-line> "different zones — the" ×0.19; <div.cap-line> "solution has to work in" ×0.19; <div.cap-line> "every one of them" ×0.19) · faster 0 · sideways 0 · faded in 1 (<div.cap>) · scaled 0 · rotated 0
- step 8 at 3787px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 9 at 3787px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll
- step 10 at 3787px: pinned 0 · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0 · the page did not scroll

## On hover (first controls)
- nothing measured

Phone first screen: 4249 characters of text on the first load

Frames: read-sheet.png (load-*, scroll-*, phone). Motion seen here becomes reusable only when it is written as a recipe: motion/recipes.json (library/intake.md).
