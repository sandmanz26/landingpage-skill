# Read: Gianluca Boccia — UI Designer & Design Systems
https://www.gianlucaboccia.me/ · read in 34s of 90s

## How it moves (measured)
- Libraries: gsap, scrollTrigger · canvases: 1 (WebGL), largest covers 100% of the first screen · videos: 0 (0 autoplay)
- Running at load: 0 animation(s)
- CSS keyframes: 0 · CSS scroll-driven rules: 0
- Transitions most used: transform · 0.5s · ease ×1 | color, background · 0.18s, 0.18s · ease, ease ×1 | transform · 0.2s · ease ×1 | opacity, visibility · 240ms, 0s · ease-out, linear ×1 | opacity, visibility · 180ms, 0s · ease-out, linear ×1
- Sticky elements: 2 (<div.stage> 900px, <div.panel-top> 0px) · page height 52222px

## While loading (first screen)
- 400ms: 0 text element(s) visible, 0 animation(s) running
- 1200ms: 18 text element(s) visible, 0 animation(s) running
- 2500ms: 18 text element(s) visible, 0 animation(s) running
- 4500ms: 18 text element(s) visible, 0 animation(s) running

## While scrolling (desktop, what each step did)
- step 1 at 900px: pinned 102 (<a.wordmark>; <nav>; <a>; <button> "Contact") · slower 0 · faster 0 · sideways 0 · faded in 2 (<div.stage-footer>; <button>) · scaled 1 (<h1.signature-title> ×0.72) · rotated 0
- step 2 at 1800px: pinned 86 (<a.wordmark>; <nav>; <a>; <button> "Contact") · slower 0 · faster 0 · sideways 15 (<div> →589px; <svg> →589px; <g> →589px; <path> →589px) · faded in 2 (<div>; <div>) · scaled 1 (<h1.signature-title> ×0.45) · rotated 0
- step 3 at 2700px: pinned 88 (<a.wordmark>; <nav>; <a>; <button> "Contact") · slower 19 (<div> ×0.09; <svg> ×0.09; <g> ×0.09; <path> ×0.09) · faster 0 · sideways 15 (<div> →455px; <svg> →455px; <g> →455px; <path> →455px) · faded in 0 · scaled 0 · rotated 0
- step 4 at 3600px: pinned 88 (<a.wordmark>; <nav>; <a>; <button> "Contact") · slower 19 (<div> ×0.53; <svg> ×0.53; <g> ×0.53; <path> ×0.53) · faster 0 · sideways 15 (<div> ←1025px; <svg> ←1025px; <g> ←1025px; <path> ←1025px) · faded in 2 (<section.copy>; <div.stage-footer>) · scaled 0 · rotated 0
- step 5 at 4500px: pinned 87 (<a.wordmark>; <nav>; <a>; <button> "Contact") · slower 0 · faster 0 · sideways 15 (<div> →1137px; <svg> →1137px; <g> →1135px; <path> →1135px) · faded in 3 (<p.narration-problem> "I started with business cards, village f"; <div>; <g>) · scaled 0 · rotated 0
- step 6 at 5400px: pinned 88 (<a.wordmark>; <nav>; <a>; <button> "Contact") · slower 0 · faster 0 · sideways 14 (<div> →192px; <svg> →192px; <g> →194px; <path> →194px) · faded in 2 (<p.note> "Those small projects became my professio"; <g>) · scaled 0 · rotated 0
- step 7 at 6300px: pinned 86 (<a.wordmark>; <nav>; <a>; <button> "Contact") · slower 19 (<div> ×0.59; <svg> ×0.59; <g> ×0.59; <path> ×0.59) · faster 0 · sideways 17 (<h1.signature-title> ←431px; <svg> ←431px; <div> ←1769px; <svg> ←1769px) · faded in 0 · scaled 0 · rotated 0
- step 8 at 7200px: pinned 86 (<a.wordmark>; <nav>; <a>; <button> "Contact") · slower 0 · faster 0 · sideways 17 (<h1.signature-title> ←762px; <svg> ←762px; <div> ←763px; <svg> ←763px) · faded in 0 · scaled 0 · rotated 0
- step 9 at 8100px: pinned 107 (<a.wordmark>; <nav>; <a>; <button> "Contact") · slower 0 · faster 0 · sideways 21 (<h1.signature-title> ←213px; <svg> ←213px; <div> ←212px; <svg> ←212px) · faded in 1 (<section.copy>) · scaled 0 · rotated 0
- step 10 at 9000px: pinned 88 (<a.wordmark>; <nav>; <a>; <button> "Contact") · slower 0 · faster 0 · sideways 12 (<div> →2765px; <svg> →2765px; <g> →2769px; <path> →2769px) · faded in 3 (<p.narration-problem> "For five years, I designed landing pages"; <div>; <g>) · scaled 0 · rotated 0

## On hover (first controls)
- "GB
.": opacity
- "Work
09": opacity
- "Contact": opacity

Phone first screen: 420 characters of text on the first load

Frames: read-sheet.png (load-*, scroll-*, phone). Motion seen here becomes reusable only when it is written as a recipe: motion/recipes.json (library/intake.md).
