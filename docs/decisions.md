# Deferred decisions

Moved verbatim from CLAUDE.md on 2026-11-29 (it loads every session; feature reference lives here).

## Deferred decisions (don't lose these)

- **World cull (decided 2026-11-27, done 2026-11-27).** Every world prop should be a Card Catalog entity. The naming-desk cull (163, `by: "cull"`) and the ART-STYLE slate (83, `by: "art"`, `scripts/naming-apply-art.py`) were removed from the code in the art pass, with replacement props bringing every layer back to at least 20 scatter types. Keep it that way: **don't lower the 20-type minimum**, and a prop that should go is replaced, not left as unnamed scenery. New props get a draft page from `scripts/manual-from-desk.py` once named in the desk. **Over since 2026-12-28 (owner):** the 2D world, its props and critters and the naming desk were taken out, and the 3D rooms' critters and props each have a page. All of it is in git at 4eee20071.
- **Hosting (decided 2026-11-26): the site stays static on GitHub Pages.** Anything that needs shared state goes to a small separate API that the static site calls, for example a Cloudflare Worker with KV or D1. The site itself never moves to a server platform. That shared state means cross-player averages and percentiles, the rejected-guess counter, leaderboards, and account or Gist sync. Not built yet; `ROADMAP.md` has the player-data plan.

- **Menu (owner, 2026-12-07; built, see `docs/gameplay-ui.md`):** the Nulland Void's menu (its headline
  "Nothing is ticking." is settled, Void round 4 (9); its last line summons the Landauer limit as its exit, round 7 (2)), whether menu headline text returns (the owner dropped "The
  clock is still ticking" under the big clock in review), and quick jump (`pins/quick-jump.md`).
- **Other players' answers:** each row of the end-of-day backtrace will get a dropdown arrow that reveals what other players answered for that question (requested 2026-11-26). It needs server-side answer counts, so it waits for a backend. The row layout already leaves room for it.
- **Achievements, progress & True Endless (pinned 2026-11-27; updated 2026-11-28):** reaching the Landauer limit (`2,500` frames) in Endless triggers a milestone ("You have reached the end of endless." → "But, there is a *true endless* beyond" — not real computing, fantasy/procedural layers + critters beyond). Stopping / claiming the milestone awards an achievement (part of a broader achievements/progress system to design); achievement holders unlock a sparkly rainbow fast-dive button at the start of Endless to blast straight down to the Landauer limit and continue into True Endless to collect entities and creatures. **Designated Landauer End Button for True Endless (pinned 2026-11-28):** lore-wise, True Endless is the machine's dreams and fantasies; True Endless will include a designated Landauer end button that summons the Landauer Limit to pull the machine back into reality, consuming everything on screen into the black-hole singularity and triggering the finale end screen.
- **True Endless: name, fiction and shape (WIP, pinned 2026-12-03; a brainstorm, nothing here is built or final).**
  The old drawing (a debug-only stack of two flat layers, the Slab Spa and the Kthread Kabin) was taken out on 2026-12-28
  (owner) with the rest of the 2D world; it is in git at 4eee20071. The notes stay: they are the Nulland Void's.
  Extends the pin above; where they differ, this one is newer.
  - *Decided (owner):* it is **a stroll**: no watchdog, no hearts; you leave only by summoning the Landauer limit.
    "Endless" keeps its name and only "True Endless" is renamed. "The Full Stack" is held as a candidate name for the
    achievement of reaching the Landauer limit. It stays a separate stack from Endless, with fast travel once unlocked.
  - *Working names (owner, 2026-12-03; nothing renamed in code):* the realm is **the Nulland Void** ("Null and
    Void"), everyone in it calls it **Nothing**, and **Nulltopia** is its main settled region or civilisation. The
    nickname carries the joke in copy; candidates: "Here goes Nothing" (enter), "Nothing lies beyond" (reveal),
    "Nothing to lose" (no hearts), "Nothing was lost" or "Thanks for Nothing" (exit), and regions Next to Nothing,
    Nothing to See Here, Sweet Nothings. How the name was reached:
  - *Name: a Null-based name, with lore behind it (owner's direction).* "The Null" alone says
    too little and "The Null Page" is a layer's name, not the mode's. The owner wants an abstract space or place name
    that plays on the place called Nothing being the most crowded one; Nullspace was turned down (it drags in a matrix
    concept with nothing to build on) and so was Nullion (means nothing). Candidates: Nulland (the owner's; it also
    reads "Null and", so "Nulland Void"), the Nullitude (multitude), Nulltropolis, the Plenum (a space entirely full,
    the opposite of a void, and the cable space under a data centre's floor), Nonesuch, Nulltopia (utopia already
    means "no place"), the Nullarium, Nilheim, Much Nothing and Nothing-on-Sea (village and resort names), the
    Nullarbor (a real plain named "no trees", here full of them), Null Island, Nullwhere, Nullaby. Its address can be
    0.0.0.0, which means both no address and every address. Reveal line candidate: "You have reached the end of Endless." then "Nothing lies beyond."
  - *Design session 2 (owner, 2026-12-14, `.lavish/void-achievements/`; answers to its numbered questions):*
    (1) **the loop:** stroll freely; a terminal in each region takes a prompt when you want one, and each accepted
    answer brings in a resident carrying the answer's name, its form set by the tier (answers have no art of their
    own, so a summon brings a drawable resident, not the thing). The owner asked how much of it could be 2.5D or 3D;
    samples are on that page (pixelated three.js isometric, a 3D descent, 2D parallax). (2) **direction:** down,
    region by region, *preliminary* until the owner has judged the 2.5D samples. (3) **the door:** one door
    (reaching the Landauer limit), with Endless retuned so a good player sometimes gets there; the owner doubts the
    2026-12-06 finding that no curve meets all three pacing targets, so try curves. (5) quick jump with the Landauer
    limit as its first stop is the lead, *not final* until graphics prototypes are judged.
    *Round 2 (owner, 2026-12-15):* (10) **the look:** pixelated 3D (three.js) for the Void only, upstairs stays 2D;
    an overview that descends region by region, and a zoom into an isometric close-up of one region (sample D, "with
    the zoom in"); crossing from flat 2D to 3D at the Landauer limit is the reveal. (11) **quick jump:** the rail shape
    (stops unlock by best depth, a card explains each jump, a jumped run is marked and earns no depth achievements,
    the Landauer stop is The Full Stack's), living in the menu (the Esc overlay) in the game's UI style. (12) Endless
    pacing: ship the deep pull +30, a heart refill every 300 frames and an easier deep draw (the sim's numbers are in
    the session page). (13) the achievements mechanics draft stands. The owner then asked for 2–3 fleshed-out regions,
    less pixelated (sample E: Next to Nothing, Nulltopia, Nothing to See Here, under the Landauer limit).
    *Round 3 (owner, 2026-12-15/16):* the cast is settled on the WIP blend and its making is recorded
    (`docs/void-art-pipeline.md`); pixelation is off for now, to come back more precisely later. **Worlds:** the
    Void's layers are grouped into **set pieces**, each a world around one centrepiece whose layers are islands that
    orbit it (deeper = inner, lower, faster). Set pieces are picked at random, and each draws a few islands from its
    own pool. Scrolling goes freely back up to any layer reached today, and down only as far as you have played; it
    settles on the nearest island when you let go. The first set piece, the black hole (working name "Below the
    horizon"), holds the deepest four layers (Firmware to Ring −3), with the Landauer abyss as its innermost island;
    its composition is the edge-on disk with the lensed halo and falling debris streams. Islands going forward to
    modelling: the POST orchard, the guest house, SMRAM and the Bit Flip reef. The working split of the ten layers (owner,
    2026-12-16) is user space (Application to OS userspace), kernel and drivers, and below the OS. The leads (owner,
    2026-12-16): the event loop for user space, the scheduler for kernel and drivers, the overview pick for the black
    hole. The alternatives stay on file: user space the event loop or the tower; kernel and drivers the
    scheduler, the clock or the carceri; below the OS the overview pick or the ferry (`art/void/cards/worlds/`). The three worlds were then built in 3D
    and shown in six design languages (`docs/void-art-pipeline.md`, Status). **Design languages (owner,
    2026-12-16):** woodblock and chiaroscuro brass go forward; photographic glow, engraving, lantern dusk and board
    and silkscreen stay on file (`art/void/cards/worlds/languages.json`). Each world gets its own language, drawn
    from the ones kept. **The pairing (owner, 2026-12-16):** woodblock for user space, chiaroscuro brass for kernel and
    drivers, and a deeper, redder cut of the brass below the OS (`brass-deep`). The Bit Flip reef joins the black
    hole as a sixth island (layer: any, from the Bit Flip tier), beside the standby lighthouse.
    *Round 4, the open questions (owner, 2026-12-16):* (1) **the worlds are a reconstruction:** everything erased
    grows back into the machine it came from, the same stack rebuilt from memory and a little wrong (the islands'
    funny business is the "sometimes wrong"); the settled commons (Nulltopia, the quarters, PID 0) is the floor, the
    Landauer abyss grown into a town. (2) **The stroll goes up:** you arrive in the abyss and climb through the worlds
    toward Application; the scroll rule flips (free down to the floor, up only as far as you have earned). (3) **One
    black hole:** the exit wakes the world's hole, which takes the worlds from the floor up, the island you are on
    last; the 2026-12-03 "a black hole flies in" is replaced. (4) **Landing:** you zoom into one island at a time while
    the world orbits behind it; the cursor walks the island; each island has a terminal whose prompt comes from its
    layer, and residents land on the island where they were answered. (5) **Arrivals:** every answer brings a resident
    from the cast carrying the answer's name, its form set by the tier; an answer that is already an entity brings that
    entity instead, with an arrival card in Volume III. (6) **Scope before shipping: medium:** two centrepieces per
    world (the event loop and the tower; the scheduler and the clock or the carceri; the black hole and the ferry) and
    three islands per layer. (7) **Into the game:** three.js from npm in its own lazily loaded chunk, fetched only at the
    door; the debug build first, reached from the True Endless debug entry, with a budget before release of under 8 MB,
    60 fps on a laptop and 30 on a mid-range phone. (8) **Pixelation:** decided from a side-by-side of each paired look
    at three pixel sizes, ink lines drawn after the pixelation. (9) **The lines:** entering "Here goes Nothing"; the
    reveal "You have reached the end of Endless." then "Nothing lies beyond."; in place of hearts "Nothing to lose";
    the menu headline "Nothing is ticking." (sentence case); leaving "Nothing was lost." (10) **Lore:** threads (b) to
    (e) stay beside the lead (a); undefined behaviour and the resort framing go on file; dreams as the day's residue and
    an afterlife for dead tech are pinned as alternatives (`pins/void-lore-alternatives.md`). (11) **Quick jump** is
    final as designed for Endless; inside the Void the scroll rule replaces it. (12) **The Void ships before
    achievements:** the door is depth alone; The Full Stack and the Void's achievements come in the achievements
    session.
    *Round 5, the door (owner, 2026-12-16, from prototypes recorded over the real game, `.lavish/void-achievements/void-door.html`):*
    (1) **"Here goes Nothing"** is a floating black hole beside Endless's end card, playing the same door as fast
    travel (the finale's own hole has gone by the time the card shows). (2) **The door:** the hole flies to the centre
    (0.9 s), the screen is pulled into it and darkens (by 2.4 s), the hole swells over everything as its glow dies (black
    at about 2.9 s), half a second of black, then the Void fades in at the abyss (by 5.4 s); never through white, no pop.
    (3) **Fast travel:** the same floating hole beside the prompt, in Endless only, once the player has been through
    "Here goes Nothing"; jumping saves the run (resumable) and marks it jumped, so depth achievements don't count for it.
    (4) **The hole is live 3D,** its canvas made only while it is visible and torn down before the finale (the
    prototype's blanked the finale in a headless browser; cause not found), tested beside the finale in real Chrome
    before building further. (5) **Design language:** the Void gets its own UI language, not the game's buttons and
    panels; directions come first, while the door and fast travel are built in the debug build with placeholder
    styling. (6) **Quick jump's rail:** the hole replaces the Landauer stop; the rail keeps its depth stops. (7) The Void
    gets one spec, `docs/void.md`. (8) **Pixelation: none** for the whole render; pixelating only the borders, or other
    partial treatments, are to be tried. Still to redo: the hole's look and pull, after the finale's real black hole
    sequence.
    *Round 6 (owner, 2026-12-16, same page, second take):* (1) **the hole and door are built from the second take:**
    the finale's own black hole drawn small (its disk particles, palette, doppler side and pale-blue horizon, one game
    pixel each) on a real 3D plane that sways, in a dithered dark pocket with a pulsing violet rim; the door wakes and
    spins it up as it flies to the centre, darkens the screen, lifts the HUD onto orbits in the disk's plane that
    spiral in, then the finale's black disc grows over everything. (2) **Pixelation: a dithered palette everywhere**
    (a small palette with an ordered dither, no blocks), as a post pass. (3) "Here goes Nothing" is only on the end
    card of a run that reached the bottom. (4) **Leaving** brings you back to the end card you came from, showing what
    you found this visit and "Nothing was lost."; no second finale (replaces the 2026-12-03 exit into the finale).
    (5) **Three islands per layer**, as written (twelve for the black hole's four layers).
    *Round 7 (owner, 2026-12-17, `.lavish/void-achievements/void-open-questions.html`):* (1) **next:** the landing
    menu with the lantern, on the debug build. (2) **The way out** is the menu's last line: it summons the Landauer
    limit and asks once more first. (3) **Kernel and drivers' second centrepiece is the carceri** (Piranesi's prisons),
    not the clock. (4) **The font is Cabin** (SIL OFL 1.1), picked by eye on the landing menu over Alegreya Sans, Fira
    Sans and Source Sans 3. (5) Where
    dreams and the afterlife show is decided when the stroll's lines are written. (6) The 2D world's re-draft with the
    Void's art process waited until the Void ships; it fell away with that world on 2026-12-28. The UI's look (lantern light), the lantern and the motion rule
    (rubber) were settled the same two days on `void-ui.html` and `void-lantern.html` (`docs/void.md`).
  - *Lore threads (owner, 2026-12-03: (a) is the lead story, the rest support it):* (a) Landauer's limit is the price of erasing a bit, erasing means resetting to
    zero, and the price is paid in heat, so every bit ever erased ended up here and the place is warm (the slab spa's
    hot water); (b) below the limit nothing can be erased, so nothing is lost: no hearts, and everything can be
    undone; (c) reversible computing only stays free if it goes slowly, which is why this is a stroll; (d) every null
    pointer points here, and the far side of `/dev/null` rains down; (e) the natives are the falsy family (nil, None,
    undefined, NaN, void, the empty string, negative zero) and the erased (unsaved documents, dropped tables, closed
    tabs). Earlier framings still open: dreams as residue of the day's answers, an afterlife for dead tech, a resort,
    undefined behaviour.
  - *How things get here (WIP lore, 2026-12-03):* a bit is overwritten, the cost is paid as heat, the heat sinks
    (the realm is the bottom of every heat sink) and settles as a warm zero. Zeros are the soil; what grows from them
    is a reconstruction of what was erased, usually right, sometimes wrong. Zeroed data, reaped processes and paged-out
    pages all land here (owner's ideas), so a critter REAPED! in today's daily could turn up the same day. The project's
    own cut props and old setpiece versions can retire here too.
  - *What we see:* the Zero Page is the bedrock (one shared page of zeros, so every blank patch of ground is the same
    tile; also a candidate layer, owner) and copy-on-write COWs graze on it, splitting in two when touched. Every
    machine's null is the same place, so this is the commons where all machines meet: a quarter per architecture and
    era. Residents trade by swapping; nothing is spent. PID 0, the idle task, runs the place. Residents are retired,
    never waiting to go back, or the exit turns cruel.
  - *Why we are here:* the player is a stack frame with a return address, the only thing here with somewhere to go
    back to. Looking is free, since only erasure costs. Summoning the limit is `return`: popping the frame is the
    erasure and the black hole is the stack unwinding. Each answer calls its subject back into the scene ("a thing is
    lost only when nothing refers to it"), as a resident carrying its name (decided 2026-12-14, design session 2).
  - *Inversion:* what removes things upstairs brings them in here. PAGED OUT! is an entity's **intro** animation
    (owner); idea: play the upstairs exit backwards, stamp first, entity assembling under it. Other inversions:
    predators become staff (the reaper drives the shuttle, the out-of-memory killer is a concierge, the garbage
    collector runs lost property), the watchdog is asleep at the gate (no timer), the commonest answers are the
    crowds and the rare ones hermits, animations play forward then back.
  - *Forms (decided, owner, 2026-12-03):* an upstairs entity that lands here has forms, e.g. a Kernel bot with a rarer
    Reaped form; not every arrival is paged out. The form is how it arrived and how settled it is: paged out (common;
    dozing day visitors who may be called back), reaped (permanent residents), killed (frozen mid-gesture), core
    dumped (arrived with luggage), zombie (waiting at the gate, uncollected), leaked (wandered in, unknown to anyone).
  - *Corruption is its own rare event (owner), not a form:* weather, e.g. a cosmic-ray shower crossing a region, during
    which entities in view go wrong and can be logged. Looks to draw from: bit-flipped, inverted palette,
    endian-swapped (back to front), torn write (half one entity, half another), truncated, off-by-one (rows shifted),
    dangling (translucent; a double free is twins), mojibake (garbled name), stale (an older draft of the art). Most
    are a filter over a snapshot of the entity. Other happenings: a page-in call (dozers leave with PAGED IN!),
    defrag (a settlement slides into tidy rows), backup night (everything doubles), the collector's census, a leap
    second. The event-day system (`docs/events.md`) could carry them.
  - *Card Catalog: three volumes (decided, owner, 2026-12-03; built 2026-12-14 with III blank, `docs/card-catalog.md`, "Volumes"; superseded 2026-12-25 by one cabinet with a drawer a layer, a black drawer in III's place):* Daily,
    Endless and The Nulland Void, on a shelf. One registry underneath, and **every entry has one home volume**:
    Volume I holds anything that appears in a Daily layer (about 200 of today's 385 entries), Volume II only what
    lives in the 19 Endless-only layers (185), Volume III the Void's natives and arrival cards. This is the book's
    existing rule (home is the shallowest Daily chapter, deeper chapters get cross-listed stubs) applied one level up;
    an "Endless volume of all 29 chapters" was dropped because about 200 pages would sit in two volumes. Volume II
    keeps all 29 chapter tabs so the stack reads in order, its Daily chapters holding stubs that jump to Volume I, and
    the lettered chapter numbers (`0a`, `2b`) stay; only the "Show Endless creatures" toggle is superseded. The book
    opens to the page for the layer the player is at, in whichever volume holds it, and zooms out to the shelf. Each
    volume shows its own rarity figure (% of days, % of runs). Volume III's spine stays blank until unlocked; its
    tags could all be section 0 (`KERNEL-BOT(0)`).
  - *Habitat strip (decided, owner, 2026-12-03):* a page shows only its own volume's strip (10 cells in Volume I,
    the full 29 in Volume II), replacing today's stacked Daily, Endless-only and Void rows. A small I · II · III
    spine mark lights where the entity also appears and jumps to its page, stub or card there. Volume III's strip
    has one cell per region, lit if the entity is in any of its layers, so a new layer never widens it.
  - *Volume III's pages:* **natives** (the falsy family, COWs, PID 0) get full written pages and **arrivals** get a
    slim card that points to the upstairs page and collects form stamps; a form's prose is one line for the whole
    realm, never one per entity (the writing backlog is already 279 items).
  - *The exit:* summoning the limit is the one irreversible act down here. A black hole flies in (position varies),
    pulls everything into orbit and absorbs it, entities first and setpieces last, then opens into the Endless finale
    with its own message ("Nothing was lost." is a candidate). It must read as waking or paying the bill, not as
    destroying a place the player collects in. Build idea: snapshot each entity to an offscreen canvas when triggered
    and spiral the snapshots in, so it works however an entity is drawn. The end card shows what was found this visit.
  - *Region and setpiece seeds:* Deadlock Diner (five philosophers, five forks), the Sleeping Barber's shop with a yak
    waiting, the Big-Endian and Little-Endian egg islands, Cache Coast (the tide evicts), Port Town (docks 22, 80,
    443), a semaphore railway, Turing's tape as a railway to the horizon, a Game of Life meadow, the Epoch Observatory
    counting to 2038, a billiard-ball computer as a pool hall, Maxwell's demon retired with a full memory, a
    Heisenbug sanctuary whose critters vanish near the cursor. A special day reskins one region, not the realm.
  - *Code and size (measured 2026-12-03):* the build is 3.9 MB of JS (about 1.1 MB gzipped), mostly lazy bank chunks;
    art is code, and a layer is 8–23 KB of source. So per-region download packs are not worth building: one
    whole-site service worker behind a Settings toggle covers offline play, and its hard part is not serving a stale
    bank. What will not scale is every layer id living in `src/core/layers.ts` and being statically imported into
    `LAYER_ART`: move to an eager region manifest plus one lazily imported folder per region when regions multiply.
- **Character bibles (pinned 2026-11-27, folded 2026-11-27):** settled designs are catalogued by `writing/catalog/` (one page per entity) and `docs/art-style.md`; add a separate art directory only for things those can't hold (design sketches, turnarounds).
- **Endless tuned to the player (pinned 2026-12-06, deferred):** the owner's idea of an Endless that notices a
  systems person and stops serving round after round of theoretical CS. Deferred behind the 2-prompt choice (show
  two prompts, the player picks one; also deferred, owner 2026-12-06), which does the tuning in the open with
  nothing hidden to calibrate. Against inferring it: a 30-prompt run has about 3 off-home prompts per topic, too
  few to tell strengths from luck; a player who blanks on a topic would stop seeing it and never learn it; and the
  home topic per stretch (`ENDLESS_POOL`) is what makes the descent mean something, so tuning could only reweight
  the off-home 45%. If it comes back, read it across runs (the run log `nullion.endless.runs` would need each
  round's topic), never from one run.
- **Hearts (decided 2026-11-27, Endless):** see Endless mode. **Revives (pinned 2026-11-27):** none yet; achievements should let players collect revives, and extra hearts may someday be offered by small easter eggs on screen.
- **Card Catalog as a book, and the header reorganized (pinned 2026-11-27, implemented 2026-11-27; spec in `docs/ui-style.md`):** the Card Catalog lives as a persistent standalone top-left pixel book icon (`.hud-catalog`) with an amber unread counter badge; first-sighting prop snapshots fly to its live screen rect (`Scene.snapTarget`) and bounce it (`.is-catching`), catching quietly during active prompts and opening straight to the new entry when idle/stowed/on the End Card. Top-left LED + `#puzzle` chip and the standalone header mute button are retired; Settings `⚙` and `?` Help sit top-right beside `N stack frames`, leaving the top-left dock open for future Achievements & Profile icons.
- **Settings panel and UI tactility (pinned 2026-11-27, implemented 2026-11-27; spec in `docs/ui-style.md`):** Settings (`src/ui/prefs-menu.ts`) and How to Play share one Windowed Dark Titlebar modal shell (`src/ui/modal.ts`). Settings uses Family C popped-frame status switches (`Sound: MUTE|SFX|FULL`, `Typo correction: ASK|AUTO`, `Motion: CALM|SYS|FULL`) and a 4-bar stepped hardware Volume meter (`25/50/75/100%`). All Debugger Chrome buttons use `.ui-key` stacked-memory-frame primitives (`--primary`, `--secondary`, `--quiet`, `--icon`, `--endless`) with central micro-foley and a rare (~10%) non-strobing per-click glitch easter egg (`src/ui/tactile.ts`). End Card is decoupled from console `data-form` (`.console.has-result`).
- **Answer-key casing (pinned 2026-11-28):** consider using lowercase everywhere in answer keys except proper nouns, acronyms, and similar case-sensitive names (e.g. `pod` rather than `Pod`).
- **Broader audience and the "whiplash" problem (scaffolded 2026-11-29, scheduler rules live 2026-12-03):** krillion's prompts are all
  enterable by anyone (a reptile, a clothing retailer, a body of water touching two countries) and keep their depth in
  the tail; ours often put the depth in the prompt ("Name a Linux perf event"). Plan: a fifth domain
  `everyday-computing` (devices and ports, the web, everyday software, games, AI; 22 approved, one in every daily:
  `FIRST_CLASS`), an entry level per category (`bank/entry.md`, lenient Haiku passes the owner has still to vet), and
  two scheduler rules under `CURATION` in `src/data/schedule.ts` (on): every day gets an opener at entry <= 2, at most
  two prompts at entry >= 4, and runs broad to deep, and
  `bank/themes.md` pins themed categories onto days (fixed dates, nth weekdays like Ada Lovelace Day's `2nd-tue-10`, Cyber Monday's `4th-thu-11+4`, `day-256`) and boosts observance months (`MM` or `MM-DD..MM-DD`, MONTH_BOOST = 3; regional months like Black History Month Feb US / Oct UK are boosted in both, since one global schedule cannot follow a player's country); a category pinned in the coming weeks is held back, and the file's Reserved line keeps one (timekeeping-bug) for its pinned days only. The draw itself (2026-12-03): a category rests two thirds of its lane's cycle, then is drawn at random, and is forced at four thirds; strict oldest-first replayed the same days every cycle. Endless should use the same entry
  levels, deeper as the player descends (ROADMAP's schedule item). Open: how many broad categories make chance alone
  balance well, and whether krillion-style qualifiers ("released before 2000") should mint extra prompts from one bank.
- **Content control panel (pinned 2026-11-30, not built).** Today every batch is "owner asks, one Claude session
  coordinates". As categories multiply, the owner wants one place to see running builds and their progress, issues
  and errors, open an agent console to debug, and submit category or domain ideas, with cheap models doing cheap work.
  Recommendation (Claude, 2026-11-30): **compose, don't build a panel yet.** The pipeline still changes weekly, so a
  bespoke console would mostly be rework, and the project rule (no infrastructure before playtests justify it) applies
  in spirit. In order of value per effort:
  1. *Status:* the state already exists as files (`scripts/bank/runs/<id>/state.json`, stage logs, gates, token
     usage lines). A generated read-only status page (or `bank:build -- status` grown a few columns: stage, gate
     failures, tokens, age) covers "what is running, what broke" with no server.
  2. *Ideas intake:* GitHub Issues with an issue form and a `category-idea` label, the same channel as missed-answer
     reports (locked decision: GitHub links). A scheduled Sonnet agent can triage new ideas into the
     `REVIEW-categories` sheet format (rank, source, reason).
  3. *Agent console:* Claude Code itself: Agent View (`claude agents`) lists many sessions; cloud sessions and Remote
     Control reach them from a phone. Repo-defined subagents (`.claude/agents/*.md`, `model: sonnet` in the
     frontmatter) route cheap jobs (idea scouting, sheet triage) off Opus without a custom UI.
  4. *Orchestration, only when batch runs become routine or scheduled:* wrap `build.py`'s per-category work as Prefect
     flows (Python-native decorators, a self-hosted UI on SQLite with run history, logs and retries) after a one-day
     spike. Windmill fits better if forms and approval steps matter more (but needs Postgres and Docker, and is AGPL);
     Dagster's asset model ("a category is an asset") is attractive but heavier. Langfuse adds cost per model and per
     stage if the usage lines in the logs stop being enough.
  Revisit when: more than one batch a day, or the owner wants to queue work without a session open.
- **Model per pipeline stage (pinned 2026-11-30, to measure, not decided).** `scripts/bank/llm.py` has haiku, sonnet
  and gemini backends; stages pick theirs in code. Idea: "thinking-heavy, token-light" stages on Sonnet (the
  re-source memory call that proposes sources, the plan, choose_pins, inbox-triage already), token-heavy ones stay on
  Haiku (the filter passes, aliases, search queries). Make the model a per-stage table, then A/B a handful of categories
  per change (recall, precision, sources verified, tokens) before switching anything: baseline before blame. First data point (2026-11-30): re-planning five thin drafts on Sonnet (`NULLION_PLAN_MODEL`) picked the same unhelpful Wikipedia categories as Haiku, because the plan prompt only offers what a word search of the local index finds; for the plan stage, better candidate sources (curated lists, category intersections) matter more than the model. Second (same day): the recall stage's memory call on Sonnet (`NULLION_MEMORY_MODEL`) listed enough well-formed answers for the LGBTQ+ and Hispanic/Latino pioneer drafts where Haiku failed twice each; knowledge-heavy, token-light calls are where Sonnet pays.
- **Odd prompts: question classes beyond rarity (WIP, unsettled, pinned 2026-11-30; long pole, not next up).**
  Rarity scoring breaks on one-answer questions ("What year was Turing born?"): right/wrong gives 0 or N frames and
  breaks the depth curve, so each new class needs a dial that yields a tier. Agreed so far: these appear **every other
  day as one of the 7 slots** (never an 8th prompt; 7 is kept), inline in the daily rather than krillion-style themed
  packs (which players rarely find), and **no popularity scoring** for them for now. The owner's starting point is a
  **closeness dial**: years by the size of the miss (shown on a **timeline** in the UI); identification questions
  (algorithm, data structure) by "logic distance" using the bank, so k-means for heapsort scores far below quicksort.
  Proposed, not agreed: (1) distance from a per-category **attribute table** (sorts: comparison-based, in-place, stable,
  worst-case O, family), drafted by the pipeline and owner-vetted, not embedding distance, so the feedback explains
  itself ("in-place ✓, stable ✗"); the bank gives valid guesses, aliases and matching but no distances today.
  (2) A **7-guess ladder**: closeness is per-guess feedback and the tier comes from the guess number (guess 1 = Bit
  Flip … guess 7 = Off-by-one, miss = 0); one UI shell with feedback per kind: timeline pins for years, ✓/✗ attribute
  grid for concept ID, a growing clue strip for sound/snippet/screenshot (beep codes, modem handshake, language from
  a snippet). The alternative is single-shot closeness (miss size sets the tier), which is faster but needs a per-question
  tier for exact answers. Open: ladder or single shot; the 30 s clock on a multi-guess prompt; whether odd prompts
  appear in Endless; what Bit Flip means per kind (its "one hand-picked answer" invariant doesn't apply); which
  categories have clean attributes first (sorts, data structures); and re-running the player-profile sim on
  alternating days before any layer thresholds are trusted. Precedents: Bandle/Heardle (clue ladder), Chronophoto,
  WhenTaken, Musiqal (year closeness), Pokedle/Loldle (attribute feedback), Globle (distance), Contexto/Semantle
  (embedding distance, rejected as opaque).
- **Hand-made props through Aseprite (pinned 2026-12-02, for a later session).** Props stay TypeScript where they are
  parametric (turning gears, lamps); hand-drawn and hand-animated props come from Aseprite. The plan:
  - The format is the indexed PNG plus the JSON (frames, animation tags) that Aseprite exports, never SVG: the
    game's look is integer pixels snapped to the layer palette.
  - Colours are palette roles (ink, base, light, shade, accent) that each layer's palette fills when the asset
    loads.
  - The asset feeds the same `ent()` entity as code art, so placement, the library builder and the Card Catalog
    can't tell where a drawing came from.
  - The prop's Card Catalog page could become its record (`art: code` or `art: assets/<id>.png`).
  - Build it with the first real hand-drawn prop as the pilot, not before: a pipeline with nothing in it is upkeep
    without benefit.
- **Player-uploaded props (someday, pinned 2026-12-02 as a watch-out, not a plan).** Keep the Aseprite format above
  upload-safe:
  - Accept only indexed PNG plus JSON, checked for size class and palette roles. Never SVG or any other format
    that can carry script.
  - Submissions arrive like missed-answer reports: through GitHub, never auto-accepted, and the owner approves
    each one.
  - Nothing gets built for this until the owner asks.
- **Props for Endless layers (owner, 2026-12-03; discussed, not built):**
  - **Pools per family,** following S6 (`docs/art-style.md`): a family's layers share one prop pool (the Kernel's
    machine room, Ring −1's hall of mirrors, Runtime's cavern; the deep silicon run is one pool of its own), and each
    layer adds its own signature props. A pool prop is one entity sighted in several layers, so the borrowed
    `prefix-donor` copies go away. Open: how much of a layer is its own and how much comes from the pool (a feel
    question for playtests). The 20-type minimum stays.
  - **The prop brief is a skill, not stored files:** it writes a layer's brief on demand from the layer's family,
    its existing props and the bank's topics (setting, what the place is for, prop ideas tied to real terms, size
    classes and palette roles, what the family pool already has, one signature prop with a story, code or Aseprite).
    The owner ticks ideas in `REVIEW-props.md`; the props themselves stay the record.
  - **Draft Card Catalog pages stay,** scatter props included, though the Endless edition's plan gives scatter props
    plates only.
- **Quick decisions (owner, 2026-12-03, through a one-page sheet; all as Claude recommended).**
  - *Outside answers* (the Wikipedia check) stay debug-only until the false accepts are fixed (4 of 18 wrong guesses
    got through the probe).
  - *Launch bank size:* the 150-category bar is met; the count no longer gates launch.
  - *Spoilers:* public answer lists in the repo are accepted; obfuscation can come later.
  - *Domain weighting:* `everyday-computing` is first-class (every day); the other four domains are regular. Wired
    the same day (`FIRST_CLASS` in `src/data/schedule.ts`).
  - *Answer-key casing:* lowercase except proper nouns and acronyms, for `(auto)` lines; confirmed lines go to the
    owner as a sheet. Supersedes "consider" in the casing pin above. Tool: `scripts/bank/casing.py` (2026-12-04;
    `docs/bank-names.md`, "Casing"); five categories done, the rest of the bank not yet.
  - *Duplicates:* the 60 pairs `scripts/bank-dupes.py` flagged that day are distinct answers
    (`scripts/bank-dupes-known.txt`).
  - *Merges closed with no change:* Magma stays an alias on GOST 28147-89; stack overflow stays apart from
    stack-based buffer overflow.
  - *Naming waits for the prop pools:* only Daily-layer entities are named for now.
  - *Link hosts (withdrawn the same day):* the sheet also approved 27 non-Wikipedia hosts for reference links. It
    changed nothing and never will: players have not seen `bank/links` since 2026-11-29 and the scorer reads only its
    Wikipedia URLs. `scripts/verify-links.py`, `design/links/` and the review desk's Link Hosts tab were deleted
    (run alone, the script rewrote `bank/links/` from old proposals and dropped 2,847 link lines). The pipeline's
    links stage owns `bank/links/`.
- **Machines, zones and layer names (owner, 2026-12-03; pinned from a brainstorm, nothing built).**
  - **Machines.** The Endless stack today is one machine, x86 Linux. Other machines (x86 Windows, PPC Linux, rarer
    ones like RSX-11) are to be unlockable (conditions undecided). The word is **machine**, labelled by target
    triple (`x86_64-linux-gnu`, `powerpc64le-linux`, `pdp11-rsx11m`); "theme" and "stack" already mean other things
    here (`bank/themes.md`, `stackTheme`, `StackMode`).
  - **A machine is a diff over fixed zones,** never a second full stack. The zones are the A–F comments in
    `ENDLESS_LAYERS` (above the application, runtime and libraries, userspace and kernel, drivers and firmware, the
    hidden rings, silicon and physics). Zones own the depth budget, so pacing, balance and sound beds key on zones
    and a machine divides a zone into whatever layers it has. Every machine shares the Internet at the top and the
    Landauer limit at the bottom.
  - **Endless only.** Daily keeps its ten x86 layers and one world per day for everyone.
  - **Don't build the variant mechanism until a second machine is being drawn** (a system with one member is upkeep
    without benefit). What already assumes x86 and will need a seam then: the crossing effects in `crossing-fx.ts` (syscall
    tear, VM-exit mirror, SMI freeze, ME 1-bit), the Card Catalog's drawer a layer, and `family`.
  - **No achievement keys on a layer id.** Achievements key on frames, tiers, hearts, zones and collection. The
    Card Catalog's per-layer chapters are exempt (they are collection). "The Full Stack" means reaching the bottom
    of any machine.
  - **The kernel is split along one request, not by subsystem diagram:** the layers a blocking disk read or write
    passes through, in the order it meets them. Later option: the run seed picks the path (file, network, page
    fault). The split is section A of `design/layers/review-2026-12-03.md`.
  - **Layer names:** one noun phrase a practitioner would say, three words at most, no `&` or `/`, sentence case;
    what falls off goes to the blurb or the boundary label. Ids don't change in a rename.

- **Level-shifted answers (owner, 2026-12-07: "I agree").** A player who names an answer through something related to
  it (the file format for its compression: PNG; the program for its algorithm: gzip; the problem for an algorithm:
  TSP; the distribution for its tools: Kali) gets: an **alias** when the guess maps to exactly one member (PNG and
  gzip → DEFLATE); otherwise a **redirect** that costs no guess ("TSP is a problem; name an algorithm for it"). The
  redirect is a new game feature, so a minor bump; designed separately, with the owner, before it is built. Recorded
  per category in the card's Levels section (`docs/category-card.md`).
