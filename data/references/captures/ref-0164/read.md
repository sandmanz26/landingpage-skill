# Read: Chande Bootcamp 2026 by Mingg Patreon - Design Community in Vietnam
https://www.chandebootcamp.com/ · read in 25s of 90s

## How it moves (measured)
- Libraries: gsap, lenis, barba · canvases: 10 (WebGL), largest covers 100% of the first screen · videos: 1 (1 autoplay)
- Running at load: 43 animation(s); e.g. hs-pills 2920ms linear ∞ [transform] on <div.pillrun__track> | hero-dot 1600ms linear ∞ [opacity] on <img> | hero-dot 1600ms linear ∞ [opacity] on <img> | hero-dot 1600ms linear ∞ [opacity] on <img> | hs-pills 2920ms linear ∞ [transform] on <div.pillrun__track>
- CSS keyframes: 12 (hero-dot, cmenu-ln, hs-pills, hs-pills-m, hs-pills-sm, hs-pills-ag, hs-dots, hs-line-grow, hs-line-in, hs-line-out, hs-bar, ab-journey) · CSS scroll-driven rules: 0
- Transitions most used: color · 0.25s · ease ×4 | color · 0.3s · ease ×3 | opacity, color · 0.2s, 0.2s · ease, ease ×3 | translate · 0.35s · cubic-bezier(0.65, 0, 0.35, 1) ×3 | background-color · 0.6s · ease ×2 | color · 0.6s · ease ×2
- Sticky elements: 9 (<div.hero__scroll> 8px, <figure.hero-card> 267px, <figure.hero-card> 267px, <figure.hero-card> 267px) · page height 15611px

## While loading (first screen)
- 400ms: 0 text element(s) visible, 0 animation(s) running
- 1200ms: 9 text element(s) visible, 50 animation(s) running
- 2500ms: 9 text element(s) visible, 43 animation(s) running
- 4500ms: 9 text element(s) visible, 43 animation(s) running

## While scrolling (desktop, what each step did)
- step 1 at 887px: pinned 35 (<span>; <span>; <a>; <svg>) · slower 12 (<figure.hero-card> ×0.20; <div.hero-card__media> ×0.20; <canvas> ×0.20; <figcaption.hero-card__cap> ×0.20) · faster 0 · sideways 15 (<div.pillrun__track> →60px; <i> →60px; <i> →60px; <i> →60px) · faded in 3 (<svg>; <svg>; <svg>) · scaled 0 · rotated 0
- step 2 at 1788px: pinned 35 (<span>; <span>; <a>; <svg>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 3 at 2688px: pinned 35 (<span>; <span>; <a>; <svg>) · slower 14 (<div.abs> ×0.16; <span.hs-story__cell> ×0.16; <img.abs> ×0.21; <span.hs-story__band-c> ×0.70) · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 4 at 3588px: pinned 27 (<span>; <span>; <a>; <svg>) · slower 8 (<div.travel__intro> ×0.71; <div.hero__intro-text> ×0.71; <div.it-light> ×0.71; <p> ×0.71) · faster 0 · sideways 15 (<div.pillrun__track> →49px; <i> →49px; <i> →49px; <i> →49px) · faded in 0 · scaled 0 · rotated 0
- step 5 at 4488px: pinned 27 (<span>; <span>; <a>; <svg>) · slower 9 (<div.hs-land__pin> ×0.37; <img.abs> ×0.40; <div.hs-land__frame> ×0.37; <div.abs> ×0.25) · faster 0 · sideways 0 · faded in 1 (<div.abs>) · scaled 1 (<div.abs> ×0.81) · rotated 1 (<div.abs> 5°)
- step 6 at 5388px: pinned 32 (<span>; <span>; <a>; <svg>) · slower 0 · faster 0 · sideways 0 · faded in 1 (<div.abs>) · scaled 1 (<div.abs> ×0.82) · rotated 1 (<div.abs> -6°)
- step 7 at 6288px: pinned 33 (<span>; <span>; <a>; <svg>) · slower 0 · faster 0 · sideways 8 (<i> →977px; <i> →977px; <i> →786px; <i> →786px) · faded in 1 (<div.abs>) · scaled 1 (<div.abs> ×0.82) · rotated 1 (<div.abs> 5°)
- step 8 at 7188px: pinned 27 (<span>; <span>; <a>; <svg>) · slower 9 (<div.hs-land__pin> ×0.43; <img.abs> ×0.46; <div.hs-land__frame> ×0.43; <div.abs> ×0.43) · faster 0 · sideways 8 (<i> →1461px; <i> →1461px; <i> →1529px; <i> →1529px) · faded in 0 · scaled 0 · rotated 0
- step 9 at 8087px: pinned 27 (<span>; <span>; <a>; <svg>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 10 at 8988px: pinned 27 (<span>; <span>; <a>; <svg>) · slower 0 · faster 0 · sideways 1 (<div.dotrun__track> →60px) · faded in 0 · scaled 0 · rotated 0

## On hover (first controls)
- nothing measured

Phone first screen: 3242 characters of text on the first load

Frames: read-sheet.png (load-*, scroll-*, phone). Motion seen here becomes reusable only when it is written as a recipe: motion/recipes.json (library/intake.md).
