# Read: Shahed interceptor with auto-guidance | Zirka
https://www.zrk.technology/ · read in 21s of 90s

## How it moves (measured)
- Libraries: gsap, scrollTrigger, lenis · canvases: 2, largest covers 100% of the first screen · videos: 5 (1 autoplay)
- Running at load: 49 animation(s); e.g. blink 260ms linear [opacity] on <span.split-word> | text-fade-in 320ms linear [color,opacity] on <span.split-char> | text-fade-in 320ms linear [color,opacity] on <span.split-char> | text-fade-in 320ms linear [color,opacity] on <span.split-char> | blink 200ms linear [opacity] on <span.split-word>
- CSS keyframes: 6 (spin, text-fade-in, blink, flicker, marquee-up, marquee-down) · CSS scroll-driven rules: 1
- Transitions most used: color · 0.35s · ease ×3 | all · 0.35s · ease ×2 | inherit · inherit · inherit ×1 | unset · unset · unset ×1 | background-color, color · 0.1s, 0.1s · ease, ease ×1 | all · 0.3s · ease ×1
- Sticky elements: 9 (<div.section-hero-st> 900px, <div.line-text-wrap> 900px, <div#effectiveness.number-sec> 900px, <div.info-v-wrap> 900px) · page height 35640px

## While loading (first screen)
- 400ms: 0 text element(s) visible, 0 animation(s) running
- 1200ms: 6 text element(s) visible, 20 animation(s) running
- 2500ms: 6 text element(s) visible, 49 animation(s) running
- 4500ms: 6 text element(s) visible, 49 animation(s) running

## While scrolling (desktop, what each step did)
- step 1 at 64px: pinned 254 (<div.container>; <div.header-wrap>; <div.header-container>; <div.header-left>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 2 at 132px: pinned 254 (<div.container>; <div.header-wrap>; <div.header-container>; <div.header-left>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 3 at 202px: pinned 240 (<div.container>; <div.header-wrap>; <div.header-container>; <div.header-left>) · slower 14 (<div.step-1-top> ×0.15; <div.step-1-top-text-wrap> ×0.15; <div.step-1-bot> ×0.15; <div.step-1-bot-bot> ×0.15) · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 4 at 272px: pinned 240 (<div.container>; <div.header-wrap>; <div.header-container>; <div.header-left>) · slower 14 (<div.step-1-top> ×0.49; <div.step-1-top-text-wrap> ×0.49; <div.step-1-bot> ×0.49; <div.step-1-bot-bot> ×0.49) · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 5 at 342px: pinned 240 (<div.container>; <div.header-wrap>; <div.header-container>; <div.header-left>) · slower 14 (<div.step-1-top> ×0.50; <div.step-1-top-text-wrap> ×0.50; <div.step-1-bot> ×0.50; <div.step-1-bot-bot> ×0.50) · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 6 at 411px: pinned 240 (<div.container>; <div.header-wrap>; <div.header-container>; <div.header-left>) · slower 14 (<div.step-1-top> ×0.50; <div.step-1-top-text-wrap> ×0.50; <div.step-1-bot> ×0.50; <div.step-1-bot-bot> ×0.50) · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 7 at 482px: pinned 240 (<div.container>; <div.header-wrap>; <div.header-container>; <div.header-left>) · slower 14 (<div.step-1-top> ×0.49; <div.step-1-top-text-wrap> ×0.49; <div.step-1-bot> ×0.49; <div.step-1-bot-bot> ×0.49) · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 8 at 552px: pinned 240 (<div.container>; <div.header-wrap>; <div.header-container>; <div.header-left>) · slower 14 (<div.step-1-top> ×0.52; <div.step-1-top-text-wrap> ×0.52; <div.step-1-bot> ×0.52; <div.step-1-bot-bot> ×0.52) · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 9 at 622px: pinned 240 (<div.container>; <div.header-wrap>; <div.header-container>; <div.header-left>) · slower 12 (<div.step-1-bot> ×0.43; <div.step-1-bot-bot> ×0.43; <h1.h1> ×0.43; <span.split-word> ×0.43) · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 10 at 692px: pinned 252 (<div.container>; <div.header-wrap>; <div.header-container>; <div.header-left>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0

## On hover (first controls)
- nothing measured

Phone first screen: 5188 characters of text on the first load

Frames: read-sheet.png (load-*, scroll-*, phone). Motion seen here becomes reusable only when it is written as a recipe: motion/recipes.json (library/intake.md).
