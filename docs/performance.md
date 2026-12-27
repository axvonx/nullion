# Performance: what makes the game stutter

Structural investigation of 2026-12-27 (owner: "i still think that a deeper cause underlies the stuttering and frame latency spikes").
Measured in headless Chrome on an M4 with the page's thread slowed, and beside processes that keep the processor busy. **Never on a real phone.**

## What it comes to

**The game, the building of its rooms and their drawing share one thread.** A room is an iframe, and an iframe of the same site runs on the
page's own thread. Building one takes hundreds of milliseconds on the M4 and several times that on a phone: colour tables, noise textures, shapes, shaders.
It is cut into small steps, but some overrun, and while a dive waits for a room they are 300 ms long on purpose (`WAITED_FOR_MS`).
One thread can only trade stutter for waiting. On a slowed and busy machine 51 of the live version's 53 halts over 50 ms fell while a room was being built,
in two rounds of two dives (0.42.2-alpha).

## Done on 2026-12-27

- **What stands still is drawn together** (`gather` and `together` in `three/kit.js`). A room was hundreds of things, each a call to the graphics chip,
  twice a picture and again in the shadows: Kernel about 1,200 calls for 95,000 pixels. Now 426; Ring −3 went from 2,116 to 540, Ring −2 from 970 to 176. Before each picture
  every thing is looked at, and one that moved leaves its group. Falls: 11 to 20 % less work a picture on the page's thread, 19 to 36 % less on Chrome's graphics thread; under load
  a new picture every 17 ms where it was 33. **It does not shorten the halts** (2.75 and 2.38 s lost in two rounds before, 1.70 and 2.45 s after: noise).
  Pictures are the same: at most 2 of 94,554 pixels differ visibly in any room. Shapes take 0.15 to 0.77 MB more a daily room.
  Two solids that share a plane need `userData.alone`, or which one shows changes (Ring −1's disc and walkway).
- **Flat critters no longer make the page wait.** They were drawn by a second WebGL context and copied at once to a software canvas, which waits for the chip each time.
  They are now taken one picture later, and their shaders compile beside the page.
- **The old 2D world** no longer works out its next layer under the 3D one.
- **Shader logs** are asked for in the workshop only: asking makes the page wait.

## The cure, tried but not built: rooms in workers

All 34 rooms stand and draw in a worker, their code unchanged, with a small stand-in for the page's DOM (`scripts/perf/worker-room.js`). The page kept 60 frames a second
while Kernel was built in one go in half a second. (With four browsers at once some pages missed frames; so did the processor.) What is left to do:

- `Room` (`room.ts`) reads its window directly (`SP_PLAYER`, `P3.boxes`, `P3FX`, `P3R`); that becomes messages, and each picture brings what `look` reads with it.
- One worker for all rooms or one each; how many contexts and how much memory a phone gives them.
- Where there is no WebGL in a worker (older Safari; which versions is not checked), the iframe stays as the fallback.
- The steps, the waiting for quiet and `WAITED_FOR_MS` can then go.

## Measuring

Frame counts alone hide the worst of it: the page can run at 60 while the world's picture stands still. `play.mjs` counts both.

- `node scripts/perf/play.mjs <label> --cpu 4 --hogs 8`: plays real answers. One round proves nothing: alternate the versions, at least twice.
- `node scripts/perf/work.mjs <port> <from> <to>`: processor time a picture on the page's thread and on Chrome's graphics thread. Slowing the page (`--cpu`) does not slow the latter.
- `node scripts/perf/same.mjs <rooms>`: grouped against not, pixel by pixel. Run it after any change to the kit.
- Serve `dist-debug` on port 5310 first (`npx vite preview --outDir dist-debug --port 5310`).
- **Not a stand-in for a phone:** `taskpolicy -c background`. macOS then holds timers back, frames come every 100 ms and no thread is busy.

## Reading

- [WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) (MDN): what makes the page wait for the chip; reading back through a buffer and a fence.
- [OffscreenCanvas](https://web.dev/articles/offscreen-canvas) (web.dev) and [three.js's page on it](https://threejs.org/manual/en/offscreencanvas): drawing in a worker.
