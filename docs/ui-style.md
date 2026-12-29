# UI Style Guide & Design System (`docs/ui-style.md`)

Settled 2026-11-27 with the owner. The rules live here; exact values live in the code each section names. Sibling to `docs/art-style.md` (world sprites) and `docs/card-catalog.md` (the card cabinet). Every new UI surface, control, modal, or polish pass must follow this spec so new surfaces (Achievements, the player menu, Account/Export) don't drift.

---

## 1. Philosophy: The Two-World Material Contract

Nullion's UI already has a strong, original identity—quiet dark debugger chrome framing a vivid descending pixel world, paired with two intentional physical artifacts. Formalize that split strictly:

1. **World A · Debugger Chrome (all system UI).**
   - Owns: Header bar, Settings modal, How-to-Play modal, End Card (Daily & Endless), Notice toasts, RHS Layer Stack, Reveal CTA (`UNWIND FURTHER ▾`, `hide ▾`, `show ▴`), and all future player-meta panels (Achievements, User Profile, Account/Export).
   - Palette: near-opaque obsidian bezel (`#131118` / `rgba(16, 14, 22, 0.96)`), hard `2px solid #000` outer edges, `1px` inner rule (`#34303f`), warm phosphor amber (`#ffb000`) for primary signal, paper ink (`#ebe6d6`), muted slate (`#8b8598`).
   - **Rule:** Debugger Chrome is *never* re-themed by layer console forms (`data-form`). The scene owns the color-depth descent; system chrome stays dark and calm so the world and tier colors always read cleanly.

2. **World B · Diegetic Physical Objects (only two intentional exceptions).**
   - **Live Prompt Console (`data-form`):** Morphs through 8 computing idioms (`gui`, `repl`, `shell`, `serial`, `bios`, `hyper`, `smm`, `raw`) strictly while answering prompts.
   - **Card Catalog (`src/ui/catalog/`):** A 3D oak and brass card catalog (`src/render/catalog/`), or a flat cabinet of cards without WebGL; bond paper pages (`#f1f0ec`), troff serif (`TeX Gyre Termes`), blue pencil (`Caveat`), rubber date stamps (`Courier Prime`).
   - **Rule:** Nothing else breaks Debugger Chrome. Keep the Card Catalog's styles strictly scoped inside `.cc`, its warm wood and brass on the cabinet and off the pages (owner, 2026-12-25; before that no yellows or ambers outside the plates), and keep `data-form` styles strictly scoped to active prompt play (never leaking into `.result`).

---

## 2. Core Tokens

All Debugger Chrome surfaces draw from the token block on `:root` in `src/ui/chrome/tokens.css`: surfaces and edges
(`--bezel`, `--panel-fill`, `--rule`, `--ink`, `--dim`), semantic signals (`--signal` amber, `--fault`, `--ok`, `--sys`),
stack-shadow slices (`--stack-slice-1`, `--stack-slice-2`), one colour per tier (`--t-*`) and the two chrome fonts
(`--display`, `--body`). Use a token, never a literal copy of its value.

---

## 3. The Stack-Frame Elevation System (Signature Visual Motif)

Nullion is a game about pushing stack frames. Instead of generic soft blurs or arbitrary single-offset drop shadows, **stepped downward stack slices** serve as the unifying elevation language across buttons, chips, panels, modals, and hero CTAs.

| Level | Stack Slices | Used On | Resting Shadow Recipe |
|---|---|---|---|
| **L0 · Recessed** | `0` | Inputs, switch tracks, disabled controls, pressed (`:active`) buttons | `inset 0 2px 0 rgba(0,0,0,0.75)` (flat, zero exterior stack) |
| **L1 · Single Frame** | `1` slice (`3px`) | Header chips, tooltips, quiet keys (`HIDE ▾`, `+N MORE`), notice bars, RHS stack blocks | `0 2px 0 #000, 0 4px 0 var(--stack-slice-2), 0 6px 0 #000` (or tight `0 2px 0 #000, 0 3px 0 var(--rule), 0 5px 0 #000`) |
| **L2 · Double Frame** | `2` slices (`6px`) | Secondary buttons, header icon keys, windowed modals, title CTA card, End Card container | `0 2px 0 #000, 0 4px 0 var(--stack-slice-1), 0 6px 0 #000` (panels are deeper: `.panel` ends at 8px, `.ui-modal` adds a second slice, `--stack-slice-2`, and ends at 13px) |
| **L3 · Primary CTA** | `2` rich amber slices (`11px`) | `UNWIND THE STACK ▾`, `UNWIND FURTHER ▾`, `SHARE RESULT`, `show ▴` | `0 3px 0 #000, 0 5px 0 var(--signal-slice-1), 0 7px 0 #000, 0 9px 0 var(--signal-slice-2), 0 11px 0 #000` |
| **L4 · Exaggerated Hero** | `3–4` deep glowing slices (`14–18px`) | **`ENTER ENDLESS ▾`**, future **Fast-Dive to Landauer** | Emerald slices stepping down into deep green/black glow (`#2aa85e` → `#17693a` → `#0c3d22`), compressing dramatically on press |

> **Layout guard:** Because downward stack shadows extend below an element's border box without pushing siblings, every stacked `.ui-key` reserves matching `margin-bottom` (or sits inside a flex/grid gap ≥ the resting stack depth) so resting shadows never collide with elements below.

---

## 4. Button Primitives (Family C · Stacked Memory Frames)

Every Debugger Chrome button is one of **4 core primitives + 1 hero slot** (`src/ui/chrome/keys.css`, "Debugger Chrome Button
Primitives"). There is no global `button {}` style, so non-key buttons (`.bt-row`, `.cc-end`, the Card Catalog's) inherit nothing.

### 4.1 CSS primitives

| Class | For | Shape |
|---|---|---|
| `.ui-key` | the shared base | Silkscreen, 2px black border, stepped 65 ms press |
| `.ui-key--primary` | the one main action | 2 amber slices; fans open on hover, crunches flat on press |
| `.ui-key--secondary` | other actions | dark plate, 1 slate slice; amber rim on hover |
| `.ui-key--quiet` | hide, +N more, clear, pager steps | small, dim, 1px rule border |
| `.ui-key--icon` | menu ≡, Settings ⚙, Help ?, close × | 34×32 plate, 1 slate slice |
| `.ui-key--endless` | the Endless hero | 3 plunging emerald slices and a glow |

Under `.still` (reduced motion) no key moves; only colour and border respond.

### 4.2 Per-Click Glitch Easter Egg & Central UI Micro-Foley (`src/ui/tactile.ts`)

One delegated listener (`mountTactileChrome`) gives every press two behaviours:

1. **Micro-foley click:** `sound.game.click()` for buttons, `sound.game.switchTo(stop)` pitched by detent for switches and
   volume bars. It honours the sound and volume settings.
2. **Glitch easter egg, rare and non-strobing:** about 1 in 10 `.ui-key` clicks, with a 1,800 ms global cooldown and
   never under reduced motion, plays one artifact of at most 140 ms: `ui-gl-chroma` (cyan/magenta split), `ui-gl-shear`
   (a 2px jolt), `ui-gl-invert` (one inverted blink) or `ui-gl-scan` (a bright scan bar).

---

## 5. Settings Panel & Status-Displaying Stacked Switches

`src/ui/prefs-menu.ts` builds Settings as a **Windowed Modal** (Section 6): title and one-line description on the left, a physical status-displaying switch or stepped meter on the right.

### 5.1 Control Mapping

| Row | Control Type | Stops (Left → Mid → Right) | Semantic Thumb Tones | Backing Pref (`src/prefs.ts`) |
|---|---|---|---|---|
| **Sound** | 3-state popped-frame switch | `MUTE` · `SFX` · `FULL` | `fault` · `ok` · `amber` | `prefs.sound: 'off' \| 'sfx' \| 'full'` |
| **Volume** | 4-bar stepped hardware meter | `25%` · `50%` · `75%` · `100%` | Lit amber stair-steps (dims to `0.4` opacity when Sound = `MUTE`) | `prefs.volume`, `1..4` |
| **Typo Correction** | 2-state popped-frame switch | `ASK` · `AUTO` | `sys` · `amber` | `prefs.autocorrect: 'confirm' \| 'auto'` |
| **Motion** | 3-state popped-frame switch | `CALM` · `SYS` · `FULL` | `dim` · `sys` · `amber` | `prefs.motion: 'reduced' \| 'system' \| 'full'` |
| **Open catalog for** | Seven toggle keys (`.ui-multi`, `.multi-key`), any number pressed | Common … Error (default: Legendary, Mythic, Error) | the rarity's colour | `prefs.catalogOpens` (rarity ids) |
| **Search engine** | Native select | Google (default) · DuckDuckGo · Bing · Kagi | – | `prefs.searchEngine` (`src/search.ts`) |
| **Missed Guesses** | Utility footer row | Count + `COPY` (`.ui-key--secondary`) + `CLEAR` (`.ui-key--quiet`) | Standard keys | `src/game/misses.ts` |
| **Footer Strip** | Reserved slot + Build tag | `Data Export / Sync` (future) + `NULLION vX.Y.Z` | Quiet Silkscreen `9px` | `src/version.ts` |

### 5.2 Popped-Frame Status Switch (HTML + CSS)

The sliding thumb (`.ks-thumb`) shows the **current status label inside itself** and pops slightly **up** out of its
recessed tray. `.ui-switch` is a radiogroup with `data-stops` (2 or 3) and `data-pos`; each `.ks-stop` is a radio, and the
thumb's `data-tone` (`amber`, `sys`, `ok`, `dim`, `fault`) carries the meaning.

### 5.3 4-Bar Stepped Hardware Volume Meter

`.ui-vol-meter`: four `.vol-bar` radios of rising height, amber up to the current level, with the percentage beside them.
It dims while Sound is `MUTE`.

---

## 6. Unified Modal Shell (Style 3 · Windowed Dark Titlebar)

All system dialogs (**Settings**, **How to Play** mid-round, the debug player menu) share one centered, dimmed modal component (`src/ui/modal.ts`). No modal ever floats bare over `.title-foot` or clips at `800px` height.

The shell is a dimmed `.ui-modal-backdrop` above the HUD and notices and below the Card Catalog, holding a `.ui-modal` with a
titlebar (`.ui-modal-bar`, amber title, × key) and a body that scrolls. It carries the L2 shadow.

**Behavioral contract:** Every modal closes on `Escape`, backdrop click, or `×`; saves the triggering element before opening and restores focus on close; never mutates active game timers.

---

## 7. Header Layout, Top-Left Book & Prop-Snap Loop

### 7.1 Spatial Zones (Desktop & Mobile)

```text
Computer: [≡|book|?|⚙]          [ · · · · · · · ][hearts*]          [stack]
Phone:    [≡|book|?|⚙][ · · · · · · · ][stack]
(* Endless only; on a phone its history goes under the keys. The debug build adds the player's cursor icon to the keys.)
```

Three islands (owner, 2026-12-27), so the right side of the screen has one thing on it:

- **Left, the keys** (`barLeft`): menu (`src/ui/menu.ts`), Card Catalog, Help and Settings on one plate, divided by
  hairlines. A new global control joins this plate; it never gets a place of its own.
- **Middle, the day's scores** (`slots`), and Endless's hearts. The reveal's rope hangs from here.
- **Right, the stack** (`src/ui/layer-stack.ts`), level with the bar, with the frame count in small grey words under it. Under
  385 px it starts below the bar.
- **Retired from Header:** `.meta` (green LED + `#puzzle` chip) and standalone `.sound-btn` (Mute chip). Puzzle number continues to live on the End Card (`nullion #n`) and Share text; Mute lives inside Settings (`Sound: MUTE | SFX | FULL`).
- **Title Screen cleanup:** Because the Standalone Book is always visible top-left, `.title-foot` has no Card Catalog button. Title Screen stays focused on: Tagline → `UNWIND THE STACK ▾` → `How to play` → quiet build tag. The End Card keeps a Card Catalog block (the HUD's book and badge, the VT323 logged count, specimen photos; `.cc-end`, owner 2026-12-14: no bar) so players discover what they logged after finishing.
- **`?` Help Key:** Between the book and `⚙` on the keys' plate; opens the How-to-Play modal mid-round, so players can check tiers without losing their spot; at any other time it starts the interactive tutorial.

### 7.2 The Card Catalog's button (`src/ui/catalog-icon.ts`)

Distinct from square `.ui-key--icon` buttons: a drawer of the catalog from the front, a little way out, 16×16 pixels shown two to a pixel, with an amber unread badge
(`.hud-catalog-badge`; the classes keep the name of the book it was until 2026-12-28). It lights with its key on hover and bounces (`.is-catching`) when a photo lands.

### 7.3 Smart-Context Prop-Snap Behavior

A first sighting's photo flies to the live centre of the book: `Hud` gives the scene `scene.snapTarget` (the book's
rect in scene coordinates) and handles `scene.onSnapLanded` (`Hud.onPropSnapLanded`). The book bounces on every catch.
**Never interrupt a running watchdog:** while a prompt is being read or answered it only bounces; when idle (stowed
reveal, end card, title, scroll) the Card Catalog opens at the new entry, if its rarity is one chosen in Settings
(`prefs.catalogOpens`; owner, 2026-12-28: legendary and higher by default, so common finds don't flood the screen).

---

## 8. Typography Ownership Contract

Five font lanes, across the entire codebase:

| Font | Token / Source | Strictly Owns | Rules & Fixes |
|---|---|---|---|
| **7×9 Pixel Wordmark** | `src/pixel/wordmark.ts` | `nullion`, `#n`, `ENDLESS`, `ONE IN A / nullion` | Brand & climax moments only. |
| **5×7 Bitmap SVG** | `watermark.ts` → `layer-stack.ts`, `page.ts` | RHS stack layer names, Card Catalog Habitat chips | Short uppercase labels only; never prose. |
| **Silkscreen** | `--display` | Buttons (`.ui-key`), switch thumbs, modal/section titles, tier names, reveal title, `.build-tag` | Never applied via a global `button {}`. `.build-tag` is `Silkscreen 9px`. |
| **VT323** | `--body` | Prompts, inputs, feedback, rules, Settings descriptions, stats, tooltips, `.cc-end-sub` | **Readability floor:** `≥ 17px` for all body/tooltip copy (`VT323` has a small x-height). |
| **Termes / Courier / Caveat** | `src/ui/catalog/cabinet.css`, `shell.css` | Card Catalog interior only | Never import or reference outside `.cc`. |

---

## 9. Surface-Specific Contracts

### 9.1 End Card (`src/ui/end-card/end-card.ts`)
- **Always Debugger Chrome, never the layer's form:** the console gets `.has-result` when the card shows, and every
  `data-form` rule is scoped `.console:not(.has-result)[data-form='…']`.
- **Stack shadows:** the panel is L2; `Share result` is a full-width L3 `.ui-key--primary`; the Endless hero is L4
  `.ui-key--endless`; `hide ▾` and `+N more` are L1 `.ui-key--quiet`. The Card Catalog block is unframed (`.cc-end`).

### 9.2 Notice toast (`.notice`)
Debugger Chrome bezel, L1 stack shadow and an icon close key. It never overlaps the end card's wordmark.

### 9.3 Prompt console low-time alarm
The alarm pulses an outer `outline` (`alarm-ring`), never a border or `box-shadow`: the BIOS, Hyper and Raw forms own
`box-shadow` and would hide it.

### 9.4 Endless HUD (`src/ui/round-bar.ts`)
Lives are **RAM sticks**: `pixelRamSvg`, a 12×8 pixel DIMM, seated when alive and an empty dark socket when lost.
The round history pages with `◀ ▶` `.ui-key--quiet` buttons around the shown range.

### 9.5 Unified Debugger Chrome Tooltips
`.slot-x` and `.ls-tip` share one recipe:
- `background: rgba(14, 12, 20, 0.97)`
- `border: 2px solid #000`
- `box-shadow: inset 0 0 0 1px <accent>, 0 2px 0 #000, 0 4px 0 var(--stack-slice-2), 0 6px 0 #000`
- Body font: `VT323 17px`, optional kicker: `Silkscreen 9px`.

### 9.6 Card Catalog Chrome Polish (`src/ui/catalog/cabinet.css`)
The colours shared are variables in `shell.css`: oak, brass, card and navy for the cabinet; bond, toner, slate, stamp red and blue pencil for the pages. A brass plate, a card key and the close key travel 2px down when pressed, in steps and not under reduced motion; the plate that is on is polished, the others dull. The focus ring is pale blue on oak (`--ring`) and blue pencil on paper.

---

## 10. Future Extension Slots (Long-Term Scalability)

Everything pinned in `docs/decisions.md` plugs cleanly into this architecture without inventing new styles:

| Future Feature | Attachment Point | UI Pattern | Signature Animation |
|---|---|---|---|
| **Achievements** | The player menu's Achievements tab (`/proc/self`, opened from the player's cursor icon in the dock), no separate trophy key (owner, 2026-12-03) | Shelves of plates as tall as their rarity, faces the rarity icons, a rarity-stack tally and a detail pop-up (`src/ui/player/achievements-tab.ts`, `USER-PROFILE-PLAN.md`) | Unread count on the cursor icon and the tab; unopened plates rattle a gold padlock; earning one plays at the settled reveal or end card and flies into the cursor icon |
| **Revives** | Consumables tab of the same menu | Plain-word counts | None yet |
| **User Profile & Past Runs** | The player menu's You, History and Tapes tabs (debug prototype, `src/ui/player/player-menu.ts`, `USER-PROFILE-PLAN.md`) | Tabs in one Windowed Modal | A finished Endless run becomes a **pixel tape cartridge** (`pins/past-run-cards.md`) |
| **Account / JSON Export / Sync** | Bottom section of **Settings** modal + Profile badge | `.ui-key--secondary` buttons + `.ui-switch` sync toggle | Zero new chrome styles needed |
| **Fast travel to the Void** | Superseded as a hero key (owner, 2026-12-16): a floating black hole beside the prompt (`docs/void.md`) | The Void has its own UI language | The door sequence |

---

## 11. Checks for a UI change

- `src/ui/hud.test.ts` & `src/ui/end-card/end-card.test.ts`: assert End Card renders identically regardless of landing layer (`gui` / `bios` / `raw`); assert Settings modal opens/closes via `⚙`, `Escape`, and backdrop click, and updates `prefs` via the status switches; assert Smart-Context prop snap never opens the Card Catalog while `phase.kind === 'answering'`.
- Reduced motion (`.still`): assert zero keycap translate animations, zero click-glitch animations, instant modal/switch state updates.
- Visual check across `1280×800`, `2560×1440` (`--ui` zoom), and `390×844` / `360×740` phones.
