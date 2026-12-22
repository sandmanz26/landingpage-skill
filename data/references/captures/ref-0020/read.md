# Read: COVEO — An Audio/Visual Project
https://coveomusic.com/ · read in 27s of 90s

## How it moves (measured)
- Libraries: lenis, locomotive, swiper · canvases: 2, largest covers 0% of the first screen · videos: 0 (0 autoplay)
- Running at load: 12 animation(s); e.g. recordSpin 3000ms linear ∞ [transform] on <div#record.record> | script-write 1400ms linear [strokeDashoffset] on <path> | script-write 800ms linear [strokeDashoffset] on <path> | script-write 1000ms linear [strokeDashoffset] on <path> | script-write 1200ms linear [strokeDashoffset] on <path>
- CSS keyframes: 11 (swiper-preloader-spin, grained, pulse, bars, recordSpin, loadingIndicator, popup, ringPulse, spin, spinMobile, script-write) · CSS scroll-driven rules: 0 · 1 stylesheet(s) could not be read (other origin)
- Transitions most used: transform · 1s · cubic-bezier(0.22, 1, 0.36, 1) ×3 | color · 0.2s · ease ×2 | transform, opacity · 0.4s, 0.4s · ease, ease ×2 | opacity · 1s · ease ×2 | transform · 0.4s · cubic-bezier(0.34, 1.56, 0.64, 1) ×2 | opacity · 0.3s · ease ×1
- Sticky elements: 0 · page height 4139px

## While loading (first screen)
- 400ms: 0 text element(s) visible, 0 animation(s) running
- 1200ms: 11 text element(s) visible, 12 animation(s) running
- 2500ms: 12 text element(s) visible, 43 animation(s) running
- 4500ms: 13 text element(s) visible, 12 animation(s) running

## While scrolling (desktop, what each step did)
- step 1 at 324px: pinned 2 (<div.modal__title>; <div.contents>) · slower 0 · faster 0 · sideways 4 (<button.release> ←28px; <img.is-inview> ←28px; <button.release> ←26px; <img.is-inview> ←26px) · faded in 0 · scaled 0 · rotated 0
- step 2 at 648px: pinned 2 (<div.modal__title>; <div.contents>) · slower 0 · faster 1 (<canvas.image-sequence> ×1.15) · sideways 0 · faded in 1 (<canvas.image-sequence>) · scaled 0 · rotated 0
- step 3 at 972px: pinned 2 (<div.modal__title>; <div.contents>) · slower 0 · faster 1 (<canvas.image-sequence> ×1.17) · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 4 at 1296px: pinned 2 (<div.modal__title>; <div.contents>) · slower 0 · faster 2 (<canvas.image-sequence> ×1.15; <canvas.image-sequence> ×1.17) · sideways 0 · faded in 1 (<h3.animate__fadeIn>) · scaled 0 · rotated 0
- step 5 at 1620px: pinned 2 (<div.modal__title>; <div.contents>) · slower 0 · faster 0 · sideways 0 · faded in 1 (<div.release__container>) · scaled 0 · rotated 0
- step 6 at 1944px: pinned 2 (<div.modal__title>; <div.contents>) · slower 0 · faster 0 · sideways 0 · faded in 3 (<div.release__container>; <div.release__container>; <div.release__container>) · scaled 0 · rotated 0
- step 7 at 2268px: pinned 2 (<div.modal__title>; <div.contents>) · slower 0 · faster 0 · sideways 0 · faded in 4 (<div.release__container>; <div.release__container>; <div.release__container>; <div.release__container>) · scaled 0 · rotated 0
- step 8 at 2592px: pinned 2 (<div.modal__title>; <div.contents>) · slower 0 · faster 0 · sideways 0 · faded in 3 (<div.release__container>; <div.release__container>; <div.release__container>) · scaled 0 · rotated 0
- step 9 at 2916px: pinned 2 (<div.modal__title>; <div.contents>) · slower 0 · faster 0 · sideways 0 · faded in 1 (<div.image>) · scaled 0 · rotated 0
- step 10 at 3240px: pinned 2 (<div.modal__title>; <div.contents>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0

## On hover (first controls)
- "": transform · transform, opacity, filter 0.35s, 1s, 0.75s cubic-bezier(0.3, -0.46, 0.6, 2.1), ease, ease
- "": transform, opacity · transform, opacity, filter 0.35s, 1s, 0.75s cubic-bezier(0.3, -0.46, 0.6, 2.1), ease, ease
- "": transform, opacity · transform, opacity, filter 0.35s, 1s, 0.75s cubic-bezier(0.3, -0.46, 0.6, 2.1), ease, ease
- "": transform, opacity · transform, opacity, filter 0.35s, 1s, 0.75s cubic-bezier(0.3, -0.46, 0.6, 2.1), ease, ease
- "": transform, opacity · transform, opacity, filter 0.35s, 1s, 0.75s cubic-bezier(0.3, -0.46, 0.6, 2.1), ease, ease
- "": transform, opacity · transform, opacity, filter 0.35s, 1s, 0.75s cubic-bezier(0.3, -0.46, 0.6, 2.1), ease, ease

Phone first screen: 2494 characters of text on the first load

Frames: read-sheet.png (load-*, scroll-*, phone). Motion seen here becomes reusable only when it is written as a recipe: motion/recipes.json (library/intake.md).
