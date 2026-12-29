# Phones and big screens

Moved verbatim from CLAUDE.md on 2026-11-29 (it loads every session; feature reference lives here).

## Phones

- `src/ui/viewport.ts` (`mountVisualViewport`, mounted once by `Hud`) sets `--vvh` (visible height), `--vvt`, `--kb` (keyboard height, 0 unless the keyboard is open, so a pinch-zoom moves nothing) and `html.kb-open` while a text field is focused and the visual viewport has shrunk. Bottom UI (console, debug inspector) lifts by `--kb`; the console drops its bob but keeps the low-time alarm.
- At ≤ 760 px the keys, the day's scores and the stack share the top row, smaller: the stack keeps its names (137 px wide) and explains a layer under its badge instead of beside it. At ≤ 640 px Endless's history goes under the keys, and at ≤ 385 px the stack starts below the bar. The end card's stack is tighter.
- Debug scroll mode also scrolls by touch drag.

## Big screens

- The scene's integer pixel scale (`pixelScale(vw, vh)`, `src/render/cursor-geom.ts`) aims for about 270 scene pixels tall (×3 at 800 px, ×4 at 1080, ×5 at 1440, ×8 at 4K), capped by width (at least 240 across), never below 2.
- The UI is zoomed with the page (`src/pixel/ui-scale.ts`, CSS `zoom` on `body`, `--ui` on `:root`): 1 up to 1080p, then `min(vh/1080, vw/1700)`. Under zoom, viewport units and lengths written into styles are multiplied, while rects, `innerWidth` and pointer positions stay in screen pixels. So stylesheets write viewport units as `calc(100vh / var(--ui, 1))`, and code that writes a screen-pixel measurement into a style converts it with `toCss` (flights, the reveal layout, the title, the canvas size, `--vvh`).
