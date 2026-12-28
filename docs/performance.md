# Performance: what makes the game stutter

Structural investigation of 2026-12-27 (owner: "i still think that a deeper cause underlies the stuttering and frame latency spikes").
Measured in headless Chrome on an M4 with the page's thread slowed, and beside processes that keep the processor busy. **Never on a real phone.**

## What it comes to

**The game, the building of its rooms and their drawing shared one thread** (until every room got a worker, below). A room was an iframe, and an iframe of the same site runs on the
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
- **Shader logs** are asked for in the workshop only: asking makes the page wait.

## The cure: every room in a worker of its own (2026-12-27)

The game's thread no longer builds or draws rooms. The owner tried Kernel alone in a worker on their phone first ("good"), then all of them.

**How.** The worker runs the very `Room` a frame runs, so there is one room code. `ApartRoom` (`apart.ts`) is its face on the game's side: what `Dive` asks goes over as
messages, and each picture comes back with all that belongs to it (its row, its pose, who stands where). `apart-host.ts` is the worker's side, `apart-page.ts` the
stand-in for the page the workshop's code expects, `apart-worker.ts` puts them together, `mount.ts` decides. While the worker is busy, only the newest view waits.
What the page has fetched the worker takes from the browser's cache without asking again (`asking` in `files.ts`).

**Frames are the fallback:** a browser without 3D graphics in workers gets them, and one where a room breaks in its worker gets them from then on (`Dive.fail`; this does not count towards giving up on 3D).
Then the small steps, the waiting for quiet and `WAITED_FOR_MS` matter as before. The dive viewer (`?world=3d`) always uses frames, as its slow motion can't reach a worker.
Debug: `?rooms=frames` (saved; `?rooms=workers` ends it), or World → "3D rooms run in"; the inspector's status line says which.

**What it gives** (M4, every thread of the page slowed about four times, four other busy processes, phone size, two rounds of two dives each, `play.mjs`):

| | in frames | in workers |
|---|---|---|
| Frames over 50 ms while rooms were built | 8 and 5 | 0 and 0 |
| Longest frame meanwhile | 100 ms | 50 ms |
| Kernel ready after | 3.6 and 3.2 s | 1.9 and 1.9 s |
| All time lost in halts | 768 and 517 ms | 200 and 100 ms |

What was left is one halt of 100 to 200 ms, in both: the sound engine starting (cured, below).

**The same pictures:** all 34 rooms of Endless, at rest, leaking, flipped and at two moments of the way down, differ from a frame's no more than two frames do from each other (`apart.mjs`).
Firefox 162 and WebKit 27.2 (Playwright's build, not Safari itself) stand their rooms in workers too.

**Memory:** the page takes about 170 MB more at a phone's size (640 against 470 MB with three rooms standing) and 210 MB more at a computer's (`memory.mjs`). After a garbage collection the two are alike (377 and 372 MB):
an idle worker leaves its garbage lying. Over a long game workers hold less, as an ended worker takes everything with it: after one walk through all of Endless the page held 990 MB, against 1,330 MB with frames (one walk each), and never had more than 5 workers.

**Not known:** how a phone with little memory takes that; Safari itself. A floor asked for in the middle of a fall comes a moment late, and the still picture's is shown until then.

## What workers don't cure: one graphics process (2026-12-28)

Owner: "there still seem to be lag spikes and frame rate drops on mobile". Measured in headless Chromium 158 on Linux with software graphics, 412 x 915 at 2.625; for the times the rooms' draw calls
were counted and left out. **Never on a phone**: which thread waits for which carries over, the milliseconds don't.

**Halts.** Every room and the page draw through one graphics process, one task after another. In three played rounds 56 of 59 halts over 34 ms fell while its thread was busy and the page's own was idle in
nearly all; the longest was 0.65 s. With one room allowed to stand, so that nothing was built, the time lost fell from 2.1 to 2.4 s to 0.2 to 0.5. So a room in a worker goes about its building at a pace the game sets (`Pace`, `Dive.pace`):

- `hurry`, while the player waits for it (loading screen, a dive that stands still): steps of up to 300 ms, as before.
- `steady`, beside the game: steps of 30 ms, with two steps' work queued on the chip at most (`Room.drained`, a fence). For a chip that never catches up this stops after 6 s of waiting a room (`CARE_MS`).
- `hold`, under a fall, a reaction or the intro's film, unless this dive still has to come through a room that is not finished. A floor that a fall asks for is made all the same.

And canvases in a worker are the processor's (`apart-page.ts`): reading back one that lay on the chip waited for everything queued there, 865 ms for a sign of 47 x 19.

**Falls.** `pictureRate` lets a picture take 72 % of the time, a rule for rooms on the game's thread. In a worker nobody waits for that thread; a fall now goes by the chip alone (`apartRate`).

| | before (0.50.0) | after |
|---|---|---|
| Time lost to halts while four rooms are built at the title | 2.4, 2.4 and 2.6 s | 0.5 and 0.6 s |
| Longest halt | 417 to 550 ms | 183 and 200 ms |
| Fourth room stands after | 17 s | 23 s |
| Pictures a second on the way down into Runtime, all threads slowed 3 times | 6.2 and 6.6 | 9.5 and 15.9 |
| The same, slowed twice | 13.5 | 21.0 |
| A Bit Flip as the first answer, given after 1 s: the reveal | 24.5 s | 19.7 s, the same three ways played |

The pictures are the same: in Runtime, Application, Kernel and Ring −2 no pixel differs clearly from before. With graphics so slow that a room takes 14 s to stand, it takes about 2 s longer.

**Left:** a daily room is still 520 to 1,750 draw calls a picture (Kernel 1,728 at a phone's size, everything drawn once for its colour and once for who is where, 852 of them shadows), and every picture goes from the chip through the processor and back.
Another framework or WebAssembly would touch neither: at most a fifth of a picture's own work is sums.

## A filter over the whole screen: Heisenbug's tint (2026-12-28)

Owner, on a Pixel 8 Pro with 0.50.1: better, "but on low battery mode I still get lag, especially on multi layer heisenbug dives". Heisenbug alone kept a CSS filter on the scene from 0.48 s after the answer until the reveal closed.
A phone's screen has 2.6 million points where the world's picture has 95 thousand, and the graphics chip took the finished world through one more step of the screen's size in every frame. Now `render/tint.ts` does the same sums on the small picture, about 0.6 ms a frame.
The panels keep the CSS filter: they are small. Same setup as above, every dive 8 frames deep, three rooms standing:

| | Pictures a second on the way down | Page's frames a second, everything slowed twice |
|---|---|---|
| Heisenbug before | 19, 22, 26 | 25, 25 |
| Heisenbug after | 41, 48 | 41, 43 |
| Race condition | 45, 46 | 44, 51 |

Colours differ from the browser's by 8 of 255 at most, by 1 for half of them. **So: no CSS filter on the scene for longer than a moment.** Bit Flip's inversion is still one (41 pictures a second on its 13 frames, 50 without it).

**On a phone** nobody can profile, the debug build says how the last dive ran: Events, "How the last dive ran" (`src/debug/pace-meter.ts`): the page's frames, the rooms' pictures and what one took, and the reveal after it.

## The first touch: the sound engine (2026-12-27)

A page's first `AudioContext` makes the page wait for Chrome to start its audio process: 90 to 160 ms on the M4 whether the page is slowed or not, as the page itself has nothing to do. A second one takes 0.5 ms, waking a sleeping one 0.2 ms.
It fell at the player's first touch, in the middle of the title or the start of the first dive. (`play.mjs` shows it at the first Enter only because it presses buttons without touching them.) The world's 2.6 s reverb took another 15 to 25 ms at the first thing heard in the world.
Now `SoundEngine.prepare` builds both asleep while the game loads, and the touch only wakes them. `main.ts` calls it once the first room is on its way in its worker (called earlier it held the room up,
and a returning player's title came 0.5 s later on the slowed M4), or before the intro's first picture.
Three plays each, alternated, slowed: the halt of 101 to 104 ms at the first tap before, none after. **Its price:** a returning player's title comes later by the wait itself, 0.13 s on the M4 and 0.2 s slowed.
A player who turns sound on later still has the halt at that press. WebKit 27.2 (Playwright's build) wakes the sleeping engine at the first tap; there making one takes only 1 to 6 ms. Never measured on a phone.

## Measuring

Frame counts alone hide the worst of it: the page can run at 60 while the world's picture stands still. `play.mjs` counts both.

- `node scripts/perf/play.mjs <label> --cpu 4 --hogs 8`: plays real answers. One round proves nothing: alternate the versions, at least twice.
- `node scripts/perf/work.mjs <port> <from> <to>`: processor time a picture on the page's thread and on Chrome's graphics thread. Slowing the page (`--cpu`) does not slow the latter.
- `node scripts/perf/same.mjs <rooms>`: grouped against not, pixel by pixel. Run it after any change to the kit.
- `node scripts/perf/build.mjs <workers|frames>`: Kernel built again and again; `node scripts/perf/apart.mjs [rooms]`: rooms' pictures in workers against frames', run it after a change to `apart-page.ts` or the kit; `node scripts/perf/memory.mjs`: what they hold.
- **Chrome's own slowdown (`--cpu`) reaches the page's thread only.** Beside it a worker runs at full speed, which flatters it by that factor. To compare the two use `--slow` (`slow.py`), which
  slows every thread of the page alike; 2.5 came to about four times slower on the M4.
- `node scripts/perf/sound.mjs [--slow 2.5] [--back]`: what the sound engine costs and when, with real touches, for a new player or one who has been here.
- Serve `dist-debug` on port 5310 first (`npx vite preview --outDir dist-debug --port 5310 --host 127.0.0.1`; without `--host` it may answer on IPv6 only).
- **Not a stand-in for a phone:** `taskpolicy -c background`. macOS then holds timers back, frames come every 100 ms and no thread is busy.

## Reading

- [WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) (MDN): what makes the page wait for the chip; reading back through a buffer and a fence.
- [OffscreenCanvas](https://web.dev/articles/offscreen-canvas) (web.dev) and [three.js's page on it](https://threejs.org/manual/en/offscreencanvas): drawing in a worker.
