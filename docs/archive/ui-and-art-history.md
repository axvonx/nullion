# UI and art history

Passages moved out of `docs/ui-style.md` and `docs/art-style.md` on 2026-12-21, verbatim: finished plans and the audit
of the setpieces as they were before the 2026-12-02 reworks. Not current reference.

## ui-style §9.1 to §9.4 as written 2026-11-27 (all built)

### 9. Surface-Specific Contracts & Bug Fixes

#### 9.1 End Card (`src/ui/end-card.ts`)
- **Decouple from `data-form`:** Either render `.result` outside `.console[data-form]` or guard every form selector with `.console:not(:has(.result:not([hidden])))[data-form='...']` (cleaner: add `.has-result` class on `.console` or mount `.end-card-panel` as its own Debugger Chrome panel).
- **Delete all 17 `.console[data-form='gui']` End Card override rules** (`src/style.css:568-584`).
- **Stack shadows on the End Card:**
  - End Card outer panel: **L2 Double-Frame Stack** (`0 3px 0 #000, 0 6px 0 var(--stack-slice-1), 0 8px 0 #000`).
  - `SHARE RESULT`: full-width **L3 `.ui-key--primary`**.
  - `ENTER ENDLESS ▾`: full-width **L4 `.ui-key--endless`** (exaggerated 3-slice plunging emerald stack!).
  - `Field Manual` block: superseded 2026-12-14 by the unframed `.fm-end` (book, VT323 `18px` `.fm-end-sub`, specimen photos).
  - `HIDE ▾` & `+N more`: **L1 `.ui-key--quiet`**.

#### 9.2 Notice Toast Bar (`src/style.css:1129`)
- Upgrade to full Debugger Chrome bezel + **L1 stack shadow** + `.ui-key--icon` close button.
- Position cleanly so it never overlaps the End Card wordmark: dock at bottom-above-console (`bottom: calc(16px + var(--kb, 0px))` during Title/End Card clearance or `top: 56px` while ensuring End Card opens at `top ≥ 64px` with `z-index: 30` and auto-clears transient info notices when opening End Card).

#### 9.3 Prompt Console Low-Time Alarm (`BIOS` / `Hyper` / `Raw`)
Today `.console[data-form='bios']`'s 5-layer `box-shadow` overrides `.console.low`'s pulsing red border. Use an outer `outline` (which never collides with `box-shadow`!):

```css
.console.low {
  outline: 2px solid var(--fault);
  outline-offset: 2px;
  animation: alarm-ring 900ms ease-in-out infinite, bob 7s ease-in-out infinite;
}
@keyframes alarm-ring {
  50% { outline-color: transparent; }
}
```

#### 9.4 Endless HUD: Specular Pixel Hearts & Stacked Pager (`src/ui/hud.ts`)
Replace Unicode `♥ / ♡` text with crisp **9×8 Specular Pixel Hearts** (matching `docs/art-style.md`'s 1px dark outline + top-left highlight), and replace the native `<select class="history-page">` with compact `.ui-key--quiet` prev/next pager buttons (`◀ 1–14`, `15–28 ▶`):

```ts
// 9×8 Specular Pixel Heart SVG (alive vs empty dark socket)
export function pixelHeartSvg(alive: boolean): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 9 8');
  svg.setAttribute('width', '18');
  svg.setAttribute('height', '16');
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = alive
    ? '<path fill="#000" d="M1 0h3v1h1V0h3v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z"/>' +
      '<path fill="#ff4d6d" d="M1 1h3v1h1V1h3v3H7v1H6v1H5v1H4V6H3V5H2V4H1z"/>' +
      '<path fill="#ffccd5" d="M2 2h1v1H2z"/>' +
      '<path fill="#c9184a" d="M7 3h1v1H7zM6 4h1v1H6zM5 5h1v1H5z"/>'
    : '<path fill="#000" d="M1 0h3v1h1V0h3v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z"/>' +
      '<path fill="#2c2838" d="M1 1h3v1h1V1h3v3H7v1H6v1H5v1H4V6H3V5H2V4H1z"/>' +
      '<path fill="#544e66" d="M1 1h3v1H2v2H1z"/>';
  return svg;
}
```

## ui-style §11: the three-pass roadmap (finished)

### 11. 3-Pass Implementation Roadmap & Disposition Receipt

#### Pass 1 — Core Primitives, Modal Shell, End Card Decouple & Bug Fixes
- Add stack-shadow tokens, `.ui-key` (Family C: `--primary`, `--secondary`, `--quiet`, `--icon`, `--endless`), and `.ui-modal` to `src/style.css` + `src/ui/modal.ts`.
- Add `src/ui/tactile.ts` (delegated micro-foley + ~10% per-click glitch easter egg) and `sound.uiClick()` / `sound.uiSwitch()` in `src/audio/sound.ts`.
- Decouple End Card from `data-form` (delete 17 GUI overrides); migrate `title-start`, `rv-next`, `share-big`, `endless-go`, `endless-back`, `rv-hide`/`eod-hide`, `rv-show`/`eod-show`, `sheet-more`, `fm-end-btn` to `.ui-key`.
- Migrate `How to play` to the windowed `.ui-modal`.
- Fix `.fm-end-sub` font cascade, `.build-tag` Silkscreen font, `.notice` stack bezel + clearance, BIOS low-time `outline` alarm, unified tooltips (`.slot-x` ≥ `17px`), and Binder `◀ ▶ ×` press travel.

#### Pass 2 — Header Reorg, Top-Left Standalone Book & Smart-Context Prop Snap
- Remove `.meta` (LED + `#puzzle`) and standalone `.sound-btn` from `.bar-left`; remove duplicate `Field Manual` button from `.title-foot`.
- Mount Standalone Pixel Binder/Book (`.hud-book`) in `.bar-left` with unread badge; reserve CSS flex gap for future Trophy & Profile keys.
- Move Settings `⚙` to `.bar-right` beside `N stack frames`, and add `?` Help key beside `⚙`.
- Wire `Scene.snapProp` to fly directly to `[data-el="hudBook"]`'s live rect, trigger `.is-catching`, and implement Smart-Context auto-open (catch quietly during active timer; open & flip when idle/stowed/End Card).
- Verify `360px` / `390px` mobile header fit and `layerStack.setTopOffset`.

#### Pass 3 — Tactile Settings Modal & Endless HUD Polish
- Rebuild `src/ui/prefs-menu.ts` inside `.ui-modal` with Family C popped-frame status switches (`Sound: MUTE|SFX|FULL`, `Typo: ASK|AUTO`, `Motion: CALM|SYS|FULL`), the 4-bar stepped hardware Volume meter, and compact `Missed Guesses` (`COPY` / `CLEAR`).
- Replace Endless Unicode hearts with 9×8 Specular Pixel Hearts (`pixelHeartSvg`) and replace `.history-page` native `<select>` with `.ui-key--quiet` prev/next pager controls.

#### Complete 9-Item Tracked-Batch Disposition Receipt

| ID | Disposition | Spec Section | Pass |
|---|---|---|---|
| `UI-01` | Retire top-left LED & `#puzzle` chip | §7.1 | Pass 2 |
| `UI-02` | Fold standalone Mute chip into Settings | §5.1, §7.1 | Pass 2–3 |
| `UI-03` | Persistent top-left Standalone Book + Smart-Context snapshot target | §7.2, §7.3 | Pass 2 |
| `UI-05` | Move Settings `⚙` (+ `?` Help) to top-right corner | §7.1 | Pass 2 |
| `UI-06` | Rework Settings with status-displaying popped-frame switches & 4-bar volume meter | §5.1–§5.3 | Pass 3 |
| `UI-08` | Unify Settings & How-to-Play on Windowed Dark Titlebar modal shell | §6 | Pass 1 |
| `UI-12` | Decouple End Card from Console `data-form` (pure dark Debugger Chrome) | §1, §9.1 | Pass 1 |
| `UI-14` | Fix `.fm-end-sub`, `.build-tag`, `.notice` bezel/clearance, BIOS low-time alarm | §8, §9.1–§9.3 | Pass 1 |
| `UI-16` | Specular Pixel Hearts & stacked-frame history pager in Endless HUD | §9.4 | Pass 3 |

---

## Setpiece audit, 2026-12-02 (before the reworks)

The audit is by eye, from screenshots at seed 7 (`.lavish/art-review/`, local only). Motion (S3) was read from the
code for Userspace only; check the other layers in motion before reworking them. A layer marked "keep" needs nothing.

| Layer | Setpiece | Kind | Breaks | Proposed fix |
|---|---|---|---|---|
| Application | sky, mountains, sun | horizon | S4: thin for a desktop; icons float in the sky | furnish a desktop surface the icons sit on (done: a monitor bezel, owner 2026-12-02) |
| Runtime | shelving girders | almost nothing | S4: barely reads as a place | a heap machine: shelves with a collector cart |
| Libraries | card wheel, bookcases | machine | – | keep |
| OS userspace | night skyline, spire | horizon | S3: searchlight, beacon blink and train all move | keep the train, still the rest |
| Kernel | interlocking gears | machine | S2: the full-chroma orange gear outshines the props | gears in mid and dark tones |
| Drivers | neon die and traces | machine | S2, borderline: bright traces | dim the traces one step |
| Firmware | phosphor ring | machine | S5 next to Ring −1 (fixed in batch 1) | keep; move the neighbours off green |
| Ring −1 | wireframe room, bar-chart panels | place | S1: bar charts; S5: green | panels become racks; new hue |
| Ring −2 | frozen clock | machine | – | keep |
| Ring −3 | 1-bit rails and buildings | place | – | keep |
| Internet | sky, hill, routing arcs | horizon | S1: arcs are strokes; S4: thin | arcs become cables on poles |
| Browser | window panes | place (GUI) | S4: thin | furnish |
| Bytecode | tree of diamond nodes | diagram | S1 | an object, e.g. a hanging mobile of nodes |
| JIT | concentric target and cross | diagram | S1 | a machine, e.g. a forge or furnace |
| Dynamic linker | grey pillars and rails | almost nothing | S4: thin | a switchyard or patch bay |
| Kernel entry | gate hall, portcullis | place | – | keep |
| Virtual file system | mount junction: a trunk main branching to four filesystems | machine | – | new (2026-12-06) |
| Memory management | Kernel's interlocking gears | machine | as Kernel | shares Kernel's machine room |
| Block layer | coupling yard: wagons couple behind a locomotive | machine | – | new (2026-12-06) |
| Scheduler | paternoster with a time-slice clock | machine | – | new (2026-12-06) |
| Arch & interrupt | red rails, central conduit | almost nothing | S1, S4 | an interrupt controller machine |
| PCI Express | chip and traces | machine | S2: bright traces | dim |
| VMM | wireframe room, monitor | place | S5: green | new hue |
| Extended page tables | grid and pipe | almost nothing | S4: thin; S5: green | new hue; a machine |
| SMRAM | vault padlock | machine | – | keep |
| ME MINIX userspace | frame with a bar chart | diagram | S1 | racks or a small city |
| MINIX microkernel | hub with spokes | diagram | S1: star topology | a machine |
| Microcode | patch loader: ROM chip fed by a tape reader | machine | – | new (2026-12-06), palette `rose` |
| Microarchitecture | multiplexer trapezoid | diagram | S1 | a die or pipeline machinery |
| RTL & gates | wire and a gate glyph | diagram | S1, S4 | a breadboard of gates |
| CMOS & metal | metal-layer stripes | place | S2: saturated stripes | dim |
| Lithography | wafer rings | machine | – | keep |
| Bandgap | sine wave on a ladder | diagram | S1 | a physical apparatus (a tunnelling junction) |
| Landauer | near-empty | exception | – | keep (intentional) |
| Slab Spa | perspective room, pool | place | exempt (True Endless) | keep |
| Kthread Kabin | log wall, waterfall | place | exempt (True Endless) | keep |

Tally (before the reworks): 7 need nothing, plus Firmware (keeps its own art) and the two exempt True Endless
layers; S1 10, S2 4, S3 1, S4 8, S5 4. A layer can break more than one rule. Reworks go in thematic batches,
most significant first: 1 Daily tuning (done 2026-12-02), 2 Daily redraws (done 2026-12-02), 3 Endless diagrams and 4 Endless leftovers (both done
2026-12-02).
