# Read: premotio — finished design into polished motion
https://premotio.com/ · read in 22s of 90s

## How it moves (measured)
- Libraries: lenis · canvases: 5 (WebGL), largest covers 1% of the first screen · videos: 0 (0 autoplay)
- Running at load: 6 animation(s); e.g. hero-marquee-321f34ea 3000ms linear ∞ [transform] on <span.hero__marquee-track> | agents-bob-de13d765 2800ms linear ∞ [translate] on <span.agents__caption--0.agents__caption> | agents-bob-de13d765 3300ms linear ∞ [translate] on <span.agents__caption--1.agents__caption> | agents-bob-de13d765 3000ms linear ∞ [translate] on <span.agents__caption--2.agents__caption> | agents-blink-de13d765 1060ms linear ∞ [opacity] on <span.agents__caret>
- CSS keyframes: 4 (hero-marquee-321f34ea, agents-bob-de13d765, agents-blink-de13d765, start-marquee-edc3f623) · CSS scroll-driven rules: 0
- Transitions most used: transform · 0.12s · linear ×2 | opacity · 0.3s · ease ×1 | opacity · 0.3s · linear ×1 | opacity · 0.4s · cubic-bezier(0.16, 1, 0.3, 1) ×1 | transform · 0.2s · cubic-bezier(0.16, 1, 0.3, 1) ×1 | transform · 0.45s · cubic-bezier(0.16, 1, 0.3, 1) ×1
- Sticky elements: 1 (<div.story__stage.is-told> 900px) · page height 50734px

## While loading (first screen)
- 400ms: 5 text element(s) visible, 6 animation(s) running
- 1200ms: 16 text element(s) visible, 6 animation(s) running
- 2500ms: 12 text element(s) visible, 7 animation(s) running
- 4500ms: 23 text element(s) visible, 6 animation(s) running

## While scrolling (desktop, what each step did)
- step 1 at 900px: pinned 470 (<div.app-consent__skin>; <section.app-consent__bar>; <div.app-consent__choice>; <div.app-consent__buttons>) · slower 0 · faster 0 · sideways 3 (<span.hero__marquee-track> ←37px; <span.hero__marquee-word> "move" ←37px; <span.hero__marquee-word> ←37px) · faded in 0 · scaled 0 · rotated 0
- step 2 at 1800px: pinned 493 (<div.app-consent__skin>; <section.app-consent__bar>; <div.app-consent__choice>; <div.app-consent__buttons>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 3 at 2700px: pinned 493 (<div.app-consent__skin>; <section.app-consent__bar>; <div.app-consent__choice>; <div.app-consent__buttons>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 4 at 3600px: pinned 482 (<div.app-consent__skin>; <section.app-consent__bar>; <div.app-consent__choice>; <div.app-consent__buttons>) · slower 0 · faster 0 · sideways 0 · faded in 13 (<div.library__wall>; <div.reveal-char> "S"; <div.reveal-char> "a"; <div.reveal-char> "w") · scaled 0 · rotated 0
- step 5 at 4500px: pinned 483 (<div.app-consent__skin>; <section.app-consent__bar>; <div.app-consent__choice>; <div.app-consent__buttons>) · slower 0 · faster 0 · sideways 0 · faded in 1 (<a.app-button>) · scaled 0 · rotated 0
- step 6 at 5400px: pinned 481 (<div.app-consent__skin>; <section.app-consent__bar>; <div.app-consent__choice>; <div.app-consent__buttons>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 7 at 6300px: pinned 478 (<div.app-consent__skin>; <section.app-consent__bar>; <div.app-consent__choice>; <div.app-consent__buttons>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 8 at 7200px: pinned 494 (<div.app-consent__skin>; <section.app-consent__bar>; <div.app-consent__choice>; <div.app-consent__buttons>) · slower 0 · faster 0 · sideways 0 · faded in 0 · scaled 0 · rotated 0
- step 9 at 8100px: pinned 460 (<div.app-consent__skin>; <section.app-consent__bar>; <div.app-consent__choice>; <div.app-consent__buttons>) · slower 26 (<div.reveal-line> ×0.12; <span.categories__letter> "C" ×0.12; <span.categories__letter> "a" ×0.12; <span.categories__letter> "o" ×0.12) · faster 0 · sideways 0 · faded in 6 (<div.categories__still>; <div.reveal-line>; <div.reveal-line>; <div.reveal-line>) · scaled 0 · rotated 0
- step 10 at 9000px: pinned 475 (<div.app-consent__skin>; <section.app-consent__bar>; <div.app-consent__choice>; <div.app-consent__buttons>) · slower 0 · faster 0 · sideways 0 · faded in 1 (<div.reveal-line>) · scaled 0 · rotated 0

## On hover (first controls)
- nothing measured

Phone first screen: 2912 characters of text on the first load

Frames: read-sheet.png (load-*, scroll-*, phone). Motion seen here becomes reusable only when it is written as a recipe: motion/recipes.json (library/intake.md).
