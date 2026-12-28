# Owner review queue

Updated 2026-12-28 (0.43.0-alpha). Things only the owner can decide, most important first. Read and decide the sheets
in `npm run review` (http://127.0.0.1:4871: ticks, holds, objections and notes go straight into the sheet), or edit
them by hand. Tick or delete items as they're done; tell Claude which ones passed and it does the mechanical part (pinning, approving, moving files,
re-running the pipeline). Claude keeps this file current as part of every task (`docs/review-sheets.md`, "Keep the
queue current").

## Try the new critter names (branch `critter-names`, 2026-12-28)

The 220 new names settled so far and their texts are in the real drawers, on a branch; nothing is published. In `~/nullion-wt-names`: `npm run dev`, then 🐞 → World → "Card Catalog: unlock all", then open the
catalog. Good ones to open: Advert-eyes, NATasha, Leshy, Hahakigami; or type an old name, such as "billboard with eyes".

- **Publish it?** Asked again before anything goes online, as you wanted.
- **The page itself:** "also called …" under the name, the real term in the corner, the links with an arrow, and what was cut. A thing of one layer has no tab, so only
  its room says where it lives.
- **"Takes after" has no page for two:** Flapocalypse (Lorenz's talk) and Heisenbug stand without a link.
- **Two new names share their first word with old ones:** Hot Potato (Hot-plug gecko, Hot Key Hook, Hot-Plug Latch) and Two Generals (eight old "Two-…" names). Claude's pick: the old ones change when their turn comes.
- **New fixed words** are drafts: "also called …" and "Takes after" (`writing/cabinet.md`).

## Answers the game should take (2026-12-28)

- **"Check your spelling":** the words shown when a short guess is one typo away from a rare answer (`writing/console.md`). Claude's draft.
- **Five plain emoji words still pay 8 frames:** doctor, boat, truck, mailbox, scooter. Unicode counts those emoji as used less than most.

## The house, your way back up the stack (online since 0.48.0-alpha)

`docs/house.md`; published at your yes, 2026-12-28, with Endless's last screen as recorded. Yours to decide:

- **On your own phone:** checked at a phone's size on a computer only. Is it smooth, and is the little house easy to hit?
- **Folded at rest** (your ask, 2026-12-28): it comes down when you scroll up past the top of the card. Does a pull on your phone feel right?
  It is folded too in a room with the card hidden, which is Claude's reading.
- **The three labels for screen readers** are drafts: `writing/house.md`.
- **Quick jump** (`pins/quick-jump.md`) is still to be built; Claude's pick is that it uses this house.

## The new dive screen (online since 0.46.0-alpha)

Your third round of `.lavish/dive-ui/index.html`, in the game itself: keys on one plate, the live stack with its pictures, and the rope (without its black boxes and rarer list since 0.48.3-alpha). Yours to decide:

- **On your own phone:** checked at phone sizes on a computer only.

## Endless's last screen (online since 0.41.0-alpha)

The tilted disc with "Goodbye, world!", as you picked it. Yours to decide:

- **On your own phone:** checked at a phone's size on a computer only. Is it smooth, and are the words easy to read?
- **The Void's hole** (debug only) now floats at the top right of this screen, over the share button on a phone. It needs a place of its own before it ships.

## The new Field Manual (online since 0.38.0-alpha)

You tried it on your phone and had it published (2026-12-25). Left for you, none of it urgent:

- **Its words** are drafts: `writing/cabinet.md`, and `notices.manual.dropped-many` in `writing/notices.md`.
- **Some pages name deeper layers** in their description, which the sealed drawers otherwise keep secret (Lock Ness mentions SMRAM). Fine, or reword?

## The Card Catalog (online since 0.47.0-alpha)

The 3D wall of drawers in place of the flat Field Manual, published at your word (2026-12-28). Left for you, none of it urgent:

- **On your own phone:** tried at a phone's size on a computer only. Is it smooth, and are Go to, Sort and Show easy to hit?
- **Its new words** are drafts, in `writing/cabinet.md` (`cabinet.wall`, `order`, `which`, `date`, `label`, `page`, `drawer.stuck`, `guide`, `bar`).
- **Looks per layer for the 26 creatures** that live in four layers or more: you said later.

## The Void and the art process (2026-12-26)

- **The slimmer art process, and an episode process:** drafts in `design/process-draft/` (start with its `README.md`). Nothing live has changed. Not yet (owner, 2026-12-28: "I still want to stay in sketching/planning"); no answer needed until you're ready.
- **The Void as an anthology:** working notes in `design/void/anthology.md`, for you to correct; since 2026-12-28 with bite-sized mysteries and six case sketches. Preliminary; nothing is being built.

## Long dives (online since 0.39.0-alpha)

Every layer a dive passes plays its own way down, at your word (2026-12-26). To feel out on nullion.io:

- **The time in the rooms between** is what a dive into the next room gives them, about 0.2 s. Long enough, or should they linger?
- **How long the longest are:** 10 s in the daily, 20 to 25 s for a Bit Flip in the deep of Endless. There is no way to skip one.
- **On your phone** (since 0.39.1-alpha): a dive waits in a layer for the next room, up to 8 seconds, and up to 14 from 0.42.1 on. If it still falls past layers, open /debug/, tap the ladybug, and send the first line: it says how many rooms stand and how many the phone took away.

## The Audio Driver (settled 2026-12-26, playing your track)

Settled: the music drops back while the player types, its loudness, silence at rest outside its room, about one day in sixteen, and the
white flash on the beat (off under reduced motion). Left for you, none of it urgent:

- **Its Field Manual words** are a placeholder of Claude's: `writing/manual/drivers/audio-driver-drivers.md`.
- **On your own phone, with headphones:** checked by measurement on a computer only, never on a real phone. Does the music come up from below
  and leave overhead there too?

## Waiting since 2026-12-25

1. **Endless in 3D** is online since 0.33.0-alpha, with the way you picked into every room; the 24 new ways use the usual fall's sounds until theirs are made (item 4). Phones: the blank lower quarter and the "not an upright picture" crash are fixed, checked on emulated phones and tablets only. If anything odd is left on your own phone, the model, browser and message are what's needed.
2. **Achievements:** the look (G2, your brightness) and an Error rarity, for the perfect day only, are settled. Still yours: the names and ticks on `REVIEW-achievements.md`, which has 16 new ideas since 2026-12-25.
3. **The words** of the new Field Manual pages (now Endless's too) are an agent's, for you to rewrite: `npm run writing:report -- --pages`.
4. **Sounds for the 3D rooms.** The daily's nine ways down are online since 0.32.0-alpha, refitted to the longer falls; give them a listen at those lengths (the clocks hold nearly half a second of silence before their last note). The **Application room**'s 19 critter and prop sounds and 3D sound marks are online since 0.35.0-alpha: the room is "Right" and the volume on your phone approved (owner, 2026-12-25). **Every other room of the daily but Ring −2** (173 sounds), all 24 of Endless's rooms (208) with six walkers other rooms lend out, your own settings for how often and how many at once, and **the last 14 ways of Endless** are approved (owner, 2026-12-26) and online since 0.42.0-alpha. Ring −2 stays silent (owner, 2026-12-26). Later: the vault door, rings and furnace as set pieces.
5. **Three critters are one drawing in the Field Manual's stills and another in the rooms:** the Bounce frog (Drivers), the Step-and-repeat mushroom (Silicon lattice) and the Callout turtle (SMRAM). The stills show version 2, the rooms and the manual's new models version 3. Version 2 is what your settled picks record: "keep", `v2`, for all three (`design/fidelity/ideas/reviews/picks.json`; `design/fidelity/README.md`, "the owner settled 243 picks", 2026-12-24). It was also the version the reviewers had put first. The rooms got version 3 because the list they are built from took the newest drawing (`design/fidelity/props3t/critters/manifest.py`). Recommended: **version 2 in the rooms and models**, as picked; or keep version 3 and make three new stills. Until then the picture changes to the other drawing when a model takes its place. See both: `.lavish/fidelity/ideas/versions/<frog-drivers, mushroom-litho or tortoise-smram>/v2.webp` and `v3.webp`.

## Review sheets, most important first

1. **`REVIEW-picks.md`: 10 built drafts that need you (2026-12-25).** Two were reworded after simulated players misread them
   (`product-codename`, `collaboration-tool`): confirm their picks. The other 8 are left from the last sheet: a plan redraft cleared the
   pick record of 7, and computer-pre-1960's bank pick differs from the pipeline's. Tick to approve; a swap goes in the item's owner
   line (`owner: Bit Flip <contender>`). The 23 ticked ones are approved (`design/womm/picks-approved-2026-12-25.md`), and the 17
   quips with a wrong fact are reworded (`design/quips/fact-check-2026-12-25.md`).
2. **`REVIEW-categories.md`: round 4, 166 new category proposals (2026-12-05), 99 ticked, 1 held.** Aimed at the repeat
   target (a 100-day gap, about 700 approved), the everyday-computing lane (52 of the 100) and the platform peers the
   Linux/x86 trenches lack. Tick, then tell Claude: it builds the ticked ones. Round 2's 45 and the 77 unheld
   round-4 drafts are built or stopped (2026-12-06: their picks are sheet 1). **Prompt vet (2026-12-05):** 25 of the 100 ticked prompts read differently
   from their proposal and were held. **All decided (owner, 2026-12-24):** 24 are released with a reword, all built
   (`tech-law`, `software-company` and `system-sound` with shorter wordings than the vet's). Only `emoticon` stays held,
   its reword approved, until a category can match symbols (`design/symbol-matching.md`).
3. **`REVIEW-prompts.md`: how players read the 222 approved prompts (2026-12-05).** A read-only pass
   (`scripts/bank/vet.py`): simulated players read each prompt cold, the game's matcher scored their guesses, each
   player saw the reveal, and Sonnet judged everything against the scope. Section 1 is the 40 highest-risk prompts,
   each with a recommended fix from Opus (32 rewords, 6 trims, 2 widens), topped by 3 your playtest misread
   (2026-12-07: malware family, Macintosh model, Intel microarchitecture; GitHub #6; malware family reworded 2026-12-21). The worst are guesses a sensible reading
   includes but the scope turns away: `microprocessor` rejects Ryzen and M1, `file-sharing` rejects Dropbox,
   `image-filter` rejects blur. Section 3 lists near-repeats and topic clusters (the clusters now space the schedule:
   `bank/clusters.md`, edit freely). Tick the fixes you accept; nothing is applied yet.
4. **`REVIEW-chips.md`: the scope as at most four in/out chips under every approved prompt (2026-12-14), 207
   ticked.** Your call in the Lavish `friendlier-prompt` session: the subtitle, the two-miss hint and the
   sources line become one row (✓ what counts, ✗ what doesn't, then a globe badge); the full scope sentence stays a
   tap away behind the book, and misses no longer open anything. Sonnet drafted each from the prompt, its shipped
   subtitle and its Accepts line (examples removed), told to write rules, never names; ranked by next play date. The
   6 that need you have a chip phrase the bank accepts ("✗ unit names" rules out Unit; "✓ country codes count" names
   the .codes TLD). Many drafts lean on "✓ dead ones count" style; reword freely as `owner: ✓ a · ✗ b`. **The 216
   ticked shipped on 2026-12-14** (your call: ship before reading); the 6 still show their subtitle. Untick, reword or
   fix one, then tell Claude: it runs `python3 -I scripts/bank/chips.py ship` (rewrites the file from your ticks).
   **Trimmed 2026-12-14 (your greenlight):** 70 categories' chips reworded or cut (silly, vague, or ruling out
   accepted answers: Bootstrap under "✗ CSS-only frameworks", Sway under "✗ compositors"); 9 now have none
   and show their subtitle if they have one. **`REVIEW-chip-clashes.md` needs you:** a Sonnet pass found 89 ✗ chips that still seem
   to rule out accepted answers ("✗ shell builtins" vs cd and echo, both Off-by-one). Tick to drop a chip.
5. **`REVIEW-subtitles.md`: a subtitle under every approved prompt, shown from the start (2026-12-07), 157 ticked,
   all shipped but the retired `refactoring`; 65 open.** Your call: spending two guesses to unlock the hint is a toll, so the scope goes up front (GitHub #6,
   #12 through-line 6). Sonnet drafted them from each scope, the vet's turned-away guesses and your playtest misses,
   with a sample of accepted answers it may not name or contradict. 8 prompts got none (judged clear). The 22 that
   need you contain a phrase the game's matcher accepts. Most of those are contradictions, not giveaways: "not
   PowerShell" while PowerShell is a Unix shell answer, "not Base64", "not network filesystems" while NFS is
   accepted. Read it beside sheet 3: where you take a reword, say whether the subtitle still applies. Tick, then tell
   Claude: it moves the ticked ones into the game (a player-visible change, so a version line). **2026-12-14:** align's
   step 3 rewrote 34 of them so the card's out-rules show (each item says what it replaced); they are unticked for
   you, and 7 name an accepted answer. **Shipped 2026-12-14 (owner: "(1) agreed"):** the 157 ticked ones are in the
   game (`bank/subtitles.json`). Tick more, then tell Claude to rerun `scripts/bank/ship-subtitles.py`; it rewrites
   the file from your ticks, so unticking one removes it.
6. **`REVIEW-notes.md`: 72 answer notes the game no longer shows (2026-12-07), all ticked to drop.** The reveal shows
   a bank note only on a Bit Flip or Works on my machine answer; these sit on other tiers, mostly old picks a re-pick
   moved down with their note (ZGC). Untick to keep one (`owner: womm` makes that answer the pick, `owner: keep`
   leaves it), then tell Claude: it drops the ticked notes and makes a note outside the picks a load-time error.

7. **`REVIEW-short-forms.md`: 53 one-word aliases that are dictionary words (2026-12-14), 9 recommended drops.**
   The short-forms pass added them to `(auto)` lines, and a player who types the plain word scores that answer
   ("tutor" scores the Tomy Tutor). Claude recommends dropping 9 (Tutor, Trial, Tach, Che, Chopper, Slingshot, Valley,
   Poly, Retire) and keeping 44 that are the names people use (Impala, Geode, Seam). Those reads are guessed, not
   sourced. A tick keeps and an untick drops; then tell Claude, and it drops them through bankedit.
8. **`REVIEW-achievements.md`: the mechanics of the real achievements list (2026-12-17, revised 2026-12-25), 49 items, 39 ticked.**
   Condition, tier (an estimate) and reward for each, names and descriptions blank for you. The first 6 need you: new
   saved data (hearts per round, run length: a minor bump), the Void's waking, the hat. Then the new "how you played"
   ideas. The first release is the daily and Field Manual ones; Endless ones wait until it reopens. Tick,
   name what you like, then tell Claude: it builds the ticked ones into `src/game/` in place of the lorem ipsum.

## Two drafts just under the recall bar (2026-12-07)

Their Inboxes are triaged and re-source is done; both are short of the 80% head-recall bar, and some of the
"missing" well-known answers are doubtful members. Rule on the misses (a line each: add, or drop from the probe), or
lower nothing and leave them stopped. Probe files: `design/recall/<id>-probe.md`.

- **computer-film** (76%): The Girl with the Dragon Tattoo, Algorithm, Digimon Adventure, Maniac, Startup, Chuck,
  Dilbert, Digimon: The Movie, The Pirates of Silicon Valley, Lain. Chuck, Dilbert, Maniac and Lain are TV series:
  does the category take series?
- **vaporware** (74%): Perfect Dark, Metroid Prime 4, Vampire: The Masquerade – Bloodlines 2, Nintendo 64DD. Three of
  the four eventually shipped: does "vaporware" take long-delayed products that shipped?

Settled and applied items are in `docs/archive/review-settled.md`.

## Scope rulings that would clear the most Inbox lines

The 2026-12-17 triage run cut the approved bank's Inboxes to 1,831 lines (2,540 accepted as `(auto)`, 386 aliased, 1,970
rejected). These rulings, open since 2026-12-09, decide what the judges stay unsure of:

- penetration-testing-tool: should the whole BlackArch and Kali lists count?
- win32-api-function: should ntdll `Rtl*`/`Zw*` functions and their A/W twins count?
- serialization-format: should IANA media types count?
- game-of-life-pattern: should Life catalogue codes (`60P312`) count?
- The scope edges of the categories under "Six categories' Inbox finds" below.

## 0. Open decisions from the bank work

- **The seven scopes written in the Opus 5.6 sweep: veto any line.** In force since your yes (2026-12-24), in
  `scripts/bank/scopes/`: language-feature, design-pattern, video-codec, color-space, web-framework, bus-standard,
  x86-instruction. Older answers they ruled out or merged: `design/accepted-audit/2026-12-22-draft-scopes/HELD.md` (MIPI
  went back in: the line also names MIPI CSI and DSI, which are buses).
- **Aliases for confirmed lines (2026-12-14): add the ones you agree with by hand.** The alias pass over the approved
  categories proposed 66 aliases for confirmed lines; scripts may only propose there. The game's matcher and the
  Sonnet guard (Wikipedia evidence) kept 26: Mac XL → Macintosh XL (apple-macintosh-model); Mozilla Tinderbox →
  Tinderbox (ci-service); inverted file → inverted index (data-structure); CFG → control flow graph (data-structure);
  HLL → HyperLogLog (data-structure); IDT → interrupt descriptor table (data-structure); vtbl → virtual table
  (data-structure); EPT → extended page table (data-structure); MDL → memory descriptor list (data-structure); LCT →
  link-cut tree (data-structure); ETT → Euler tour tree (data-structure); BTT → block translation table
  (data-structure); IDS → Integrated Data Store (database); 80-bit extended → x87 extended (floating-point-format);
  anticipatory I/O scheduler → anticipatory scheduling (linux-kernel-config-option); PMEM → persistent memory
  (memory-technology); GBZ80 → LR35902 (microprocessor); FBSD → FreeBSD (operating-system); cabal-install → Cabal
  (package-manager); MCA DiscoVision → DiscoVision (removable-storage); physically based shading → physically based
  rendering (shading-technique); theglobe → theglobe.com (social-network); Shell's method → shell sort
  (sorting-algorithm); 49.7-day bug → Windows NT 49.7-day rollover (timekeeping-bug); Panasonic 3DO → 3DO
  (video-game-console-1990s); JavaScript hijacking → JSON hijacking (web-attack). Watch one: "49.7-day bug" → Windows
  NT 49.7-day rollover, which the guard notes Windows 95/98 shared. Each with its reason, and the 36 refused and 4
  dropped, in `design/aliases/confirmed-guarded-2026-12-14.md`.
- **web-attack's prompt injection (2026-12-14): veto the ruling if wrong.** align had it split (Sonnet: borderline
  twice), so Opus decided from the card, by align's route for a split: **out**, under the Out line "Generic attacks
  that are not web-specific": it targets an LLM's instructions in any channel, not websites or HTTP (OWASP lists it
  in the LLM Top 10). The card's Rulings line records it; a playtester typed it, and subtitle 48 doesn't say so.
- **top-level-domain's two confirmed undotted names (2026-12-14): `su` → `.su`, `tp` → `.tp`?** The page reader
  had stripped leading dots, so 656 `(auto)` names and 7 Inbox lines are re-dotted (`.com`, `.io`). These two are
  confirmed lines, and only you can rename them. Matching is the same either way: the game's key drops the dot. The
  name shows on the reveal, and typing the other spelling asks for a correction. Say yes, and Claude renames both.
  Left as they are: 58 names written as brands (Audi, Abu Dhabi, AAA), 5 capitalised Inbox lines (Microsoft, NEC,
  AlSaudiah) and Inbox `volvo` (it clashes with the tiered `.volvo`, one of the 14 clash lines).
- **malware-type's picks (approved 2026-12-21, so Botnet and trojan have a home): confirm or swap.** Its Bit Flip
  (Warhol worm) is the pipeline's preliminary pick and it has no Works on my machine (contenders in
  `bank/reports/malware-type.md`; `REVIEW-categories.md` item 9 proposed rabbit). Claude wrote the Warhol worm quip from
  memory and hasn't checked it.
- **software-easter-egg can be approved (2026-12-14) once you confirm its picks.** Its Inbox triage and rerun took head
  recall from 62% to 88% (bar 80%), and the run is complete. Its Bit Flip (The Book of Mozilla) and Works on my
  machine (Emacs M-x doctor) are the pipeline's preliminary picks (reasons and contenders are in
  `bank/reports/software-easter-egg.md`). Confirm or swap them, and Claude approves it.
- **hardware-flaw's Bit Flip (2026-12-14): pick one.** The draft (`bank/hardware-security-history/hardware-flaw.md`,
  11 answers plus 3 in the Inbox) can't advance without exactly one Bit Flip, and its rerun stopped there. The three
  candidates come from the filter's shortlist (`bank/reports/hardware-flaw.md`). Claude wrote the stories from memory and
  hasn't checked them, so verify before the pick's `note:` is written:
  - **Cyrix coma bug** (recommended; in the Inbox now): in 1997 a short loop any unprivileged program could run froze Cyrix
    6x86 CPUs until a reset. It's the F00F story on a chip far fewer people remember.
  - **Pentium F00F bug** (Race condition now): four bytes, `F0 0F C7 C8`, hung any Pentium from user mode, and operating
    systems patched around it by making the interrupt table read-only. It's the best story, but it's the most typed of the three.
  - **CMD640 bug** (in the Inbox now): an IDE controller on many mid-1990s boards that silently corrupted data when both
    channels were busy. Linux carried a workaround driver for it for years.
  Tick one, or name another answer. Claude then moves it to Bit Flip with your pick's story as its `note:` (an
  owner edit) and reruns the draft from recall.

- **align's misaligned rows, Phase 1 step 3 (2026-12-09): veto any ruling.** `design/align/misaligned-2026-12-08-full.md`
  routes the 164 names players would count that the card kept out (two Sonnet calls each; only agreed rows changed
  anything): 62 aliases (`ls -l` → ls, `kswapd0` → kswapd, i7-7700K → Kaby Lake), 22 widened into new answers (Game
  Boy and Genesis by your 1990s ruling, Typo, Replay attack, /dev/stdin), 33 out with the rule now in a new subtitle (23
  categories; on the cards' `subtitle:` lines, not shipped until the subtitles sheet takes them), 14 redirects
  (series and families such as PowerBook, ARM11), 26 the calls disagreed on (unchanged). Strike a line or tell
  Claude a name. Recheck: 87 of the 164 are now accepted and 45 are out by the player's own text; 43 misaligned
  remain (`design/align/2026-12-09-step3/README.md`). **Round 2 (2026-12-14)** on those 43, with Opus deciding where
  the two Sonnet calls split and subtitles keeping their examples: `design/align/misaligned-2026-12-09-step3.md` (4
  aliases, 10 widened such as Apple M1, LIFO, CrowdStrike (also an it-outage answer); 17 subtitle rules; 9 redirects such as Pentium and OSS-Fuzz).
  6 misaligned remain (`design/align/2026-12-14-round2/README.md`): goto fail, lattice problems, Ogre3D, Alchemist,
  /dev/shm, acpi_thermal_pm. The hardness-assumption subtitle was reworded by hand (its colon read P≠NP as an example).
- **align's gaps, Phase 1 step 2 (2026-12-09): veto any ruling.** `design/align/gaps-2026-12-08-full.md` lists all
  196 names the definition said were in but the game rejected, with Sonnet's ruling on each: 77 new `(auto)` answers
  (tiered by score.py), 58 aliases (17 of them short forms such as IE, XP, jj), 61 dropped with a reason. Sonnet
  changed its mind on about 8 names between two runs (Frank Greene and SD card slot out; Carlos Guestrin and Ellen
  Ullman in), so the borderline rulings are worth a glance. Strike a line in the report or tell Claude a name: it
  removes or restores it.
- **Hybrids, GitHub #9 (2026-12-14): veto any ruling or rewritten Out line.** 12 sibling exclusions turned away 284
  names that are members by the category's own property; `design/align/misaligned-2026-12-14-hybrids.md` rules each
  (two Sonnet calls, Opus on a split): 230 new `(auto)` answers (62 SoCs into microprocessor such as Apple M4 and AWS
  Graviton; Lektor and Publii into cms; outages caused by a software flaw into software-failure), 41 aliases (13 versions of
  Windows CE, Mobile, Phone and RT, such as Windows CE 4.2), 12 kept out (Hugo-style generators in cms, Xdebug, Fail Whale, 8051,
  StrongARM). Each card's Out line now tests the property, not the label (`…-hybrids-outlines.md`, old text kept in a
  Rulings line; two fixed by hand). A fresh Sonnet reading only the cards rules all 284 as ruled
  (`…-hybrids-check.md`). Five subtitles changed (4 you had ticked): unticked on `REVIEW-subtitles.md`. system-on-chip:
  Opus decided 25 of its 39 and took in microcontroller families (PIC, AVR, MSP430), as the card's own In line lets
  families in (Snapdragon, STM32); the subtitle's "family (XScale)" became "a CPU core (XScale)" instead (owner,
  2026-12-14; rerun 0 misaligned, `design/align/2026-12-14-soc-subtitle/`). Ports (`design/align/gaps-2026-12-14-ports.md`): 30 protocols that only
  well-known-port had become network-protocol answers (XNS, AppleTalk, SUPDUP), 20 service names became aliases (SMTP
  submission → SMTP), 12 dropped. Align recheck (`design/align/2026-12-14-hybrids-recheck/`): 0 misaligned in 10 of the 12; software-failure
  0 after its subtitle was redone to keep attacks out; mobile-operating-system's skins (MIUI, EMUI) turned misaligned
  though neither its subtitle nor its skins line changed (excluded on master's cards). Strike a line or tell Claude a name.
- **Six categories' Inbox finds wait on a scope edge (2026-12-07).** Inbox triage after the full routing pass
  (`docs/research/proactive-coverage.md` §5) accepted nothing in these, because its spot-check judged too many
  accepted lines out of scope. Say where each edge is and the lines go in (or out) on the next triage:
  - **text-editor** (3/10): are LaTeX editors text editors? Gummi, Texmaker, Kile, Enter TeX; also editor
    components (Ace, Skywriter).
  - **media-player** (6/10): podcast apps (AntennaPod), Flash players (Gnash), TV-tuner viewers (Xawtv), codec
    packs (QuickTime Alternative), streaming front-ends (Style Jukebox).
  - **cad-software** (8/10, then 6/10): circuit simulators (Qucs-S, TINA-TI), garment design (CLO3D), procedural
    cities (CityEngine), beginner voxel modelling (3D Slash).
  - **ode-solver** (7/10): library solver symbols (GIRK416) and family members (Kutta method, Runge's method),
    molecular-dynamics integrators (RESPA).
  - **display-technology** (8/10): products and layouts, not technologies (Quattron, LCD rear-projection, 9-segment).
  - **game-engine** (8/10 twice): engine versions (IW 7.0), fantasy computers (Mini Micro), retro libraries (Pyxel).
- **memory-technology's narrowed scope (drafted 2026-12-06, on your yes): veto any line.**
  `scripts/bank/scopes/memory-technology.md` narrows the prompt to memory technologies: storage media and products
  (tape and disc formats, memory cards, drives) are out and belong to removable-storage, except the household names
  already played (hard disk, SSD, tape, floppy, CD, DVD, SD card, USB stick, CompactFlash). The universe pass's 53 new
  Inbox answers were judged under it (`design/coverage/memory-technology/finds.md`); the storage products it turned
  away are in `judged-accepts-line.json`. Also in the Inbox: 32 linux-tracing-tool finds. Both wait to be promoted.
- **Re-scores and entry levels already applied (2026-12-04, 2026-12-05):** nothing to decide. To overrule one, remove
  `(auto)` from the line at the tier you want, or edit `bank/entry.md` and run `npm run bank:schedule`. What moved and
  why: `docs/archive/review-settled.md`.
- **Notes to vet:** every Bit Flip and Works on my machine pick has a `note:` whisper, written from model memory; a
  skim for anything wrong is worth it (the Bit Flip review rewrites the ones you change).
- Keep copying Settings → Missed guesses into `design/misses/<date>.md` as you play; `scripts/bank/misses.py` triages it.

## 1. Naming desk: 221 new entities

`npm run naming` → http://127.0.0.1:4870, status filter **"new in the art pass"**. Each has Gemini's
proposed name as a write-in. **Name Daily-layer entities only for now (decided 2026-12-03):** the prop pools
(`docs/decisions.md`, "Props for Endless layers") remove the borrowed copies. Of the desk's 632 entries without an
owner name, 201 are borrowed copies, 252 are Endless-only props and 179 appear in a Daily layer (counted from
`design/naming/inventory.json` and `decisions.json`; a wider set than the 221 the filter shows). Named entities get draft Field Manual pages from `python3 -I scripts/manual-from-desk.py`.

## 2. Smaller decisions

- **Three aliases for confirmed lines (2026-12-17 Inbox drain):** a judge said each Inbox line is another name of a
  confirmed answer, and scripts never edit a confirmed line, so they wait for you in
  `design/aliases/inbox-triage-proposals.md` (56 more from the 2026-12-22 sweep): bounded stack → stack, Dyadic tree → binary tree, FOR TRANSIT → Fortran.
  Claude's read: the first two are fine; FOR TRANSIT was IBM 650's own Fortran translator (from memory), a separate
  answer rather than another name. Add the ones you agree with by hand.

- **Five short forms for confirmed lines (2026-12-09):** the short-forms pass (`scripts/bank/short-forms.py`) added
  714 one-word aliases to (auto) lines; it never edits a confirmed line, so these five wait for you. Sonnet said yes
  to each: SE/30 → Macintosh SE/30, Genaille → Genaille–Lucas rulers, tanh–sinh → tanh–sinh quadrature, WELL → The
  WELL, Susning → Susning.nu. Add the ones you agree with by hand; the reasons are in `design/aliases/short-forms.md`.

- **Live answer judging (2026-12-05), four proposals left open:** the design is decided
  (`docs/research/live-answer-judging.md`). Still yours to start, each on its own yes: (a) the matcher fixes. Today
  316 of 1,321 first names land on a real answer somewhere by typo correction, 70% of them at Race condition or
  deeper, and "deadlock" scores as shared lock. (b) An attack test of the model judge (prompt injection, padding,
  planted repos). (c) Sending the 47 real answers the probe found missing to their Inboxes through `misses.py`.
  (d) Whether the junk barrier keeps the phrase check: it keeps 94% of "word + category noun" fakes and 71% of
  invented names off the model, but sends 8 to 12% of real answers to the nightly batch instead of the live judge
  (`design/junk-probe/2026-12-05.md`).

- **Setpieces (2026-12-02):** all four rework batches landed 2026-12-02 (`docs/art-style.md`, "Setpieces"); look at them in
  the browser. S5 is agreed and True Endless is exempt.
- **Field Manual gaps (2026-12-02):** the world things that have no page are listed exactly in `KNOWN_UNPAGED`
  (`src/game/manual-registry.test.ts`), including the 2026-12-06 kernel layers' props. Name them in the naming desk (`npm run naming`), then `python3 -I scripts/manual-from-desk.py`
  drafts their pages. The True Endless ones first need an inventory rebuild (`scripts/naming-inventory.mjs`).
  A new prop without a page now fails `npm test`.

## 3. Writing (whenever you want to start)

- `writing/VOICE.md`: yours to write: what the game sounds like.
- `writing/*.md`: 376 strings (2026-12-21), all `status: draft`. Rewrite any and mark it `status: owner`;
  agents never overwrite those. `npm run writing:report` shows draft vs owner counts.
- `writing/manual/`: 38 approved Field Manual pages (with recorded style debt), 360 `preliminary` ones (2026-12-25: they
  ship, in an agent's words, for the 3D rooms' critters and props) and 266 LLM drafts (debug builds only). Rewrite any
  and set `status: approved`; nothing overwrites a page that exists. `npm run writing:report -- --pages` lists the
  preliminary ones by folder, with what their writers were unsure of (5 pages).

## Achievements (design settled 2026-12-03, building)

The look is built in the debug build: open the cursor icon (top left) → Achievements, on Real or Sample. Feel-check
the gold lock's rattle and the unlock drop, the pop-up, and the shelves on a phone. The list is placeholders (lorem
ipsum) until you write the real one; decisions are in `USER-PROFILE-PLAN.md`. **The mechanics are drafted
(2026-12-17): `REVIEW-achievements.md`**, 49 items (39 ticked), conditions, tiers and rewards, names blank for you;
its first 6 need you (new saved data or a definition). Five pins still wait on the real list:
revives, past runs as tape cartridges, "The Full Stack", the fast-dive button, and machine unlocks.

## 4. Feel checks in the browser (can't be judged from screenshots)

- Loading screen (2026-12-25): open the game on your phone in a private tab after finishing the intro once, wait it out, then
  again with Skip loading; then enter Endless, close the tab mid-run, and resume it. It has only been seen in a slowed desktop browser. `docs/loading.md`.
  (That the drawing lies on the finished room: looked at on a test build and approved, 2026-12-28.)
- First-run intro (2026-12-23): play it in a private window, or 🐞 → Run → First-run intro. Listen above all: its
  small sounds were raised to sit with the game's by measurement, not by ear. Then the fall into Libraries, the light
  opening after Ready, and a phone. Its words are drafts in `writing/intro.md`. How to change any of it: `docs/intro.md`.
- Prompt desk (2026-12-07, debug build): open the 🐞, press the wide **Prompt desk** button at its foot. Search or
  Random, type answers with no clock; each says its tier and frames, or, when rejected, whether it sits in an Inbox,
  in another category, or nowhere. Copy log hands the desk's misses to Claude, like play's export. Does it work the
  way you pictured, and is anything missing?
- Endless's depth draw (2026-12-06): play a run or two. Do the first prompts feel easy enough, does each stretch's
  topic read as the stack's (everyday computing at the surface, OS internals in the kernel), and is 55% home too
  much or too little (`ENDLESS_POOL.homeShare`)?
- The reveal's background flicker (black region still, world refreshed at most every 250 ms). Enough, or calmer?
- The end card on a phone: long prompts, the stack flying in, hide/show, tap targets.
- The cursor's lean toward the mouse (up to 3 px), and the reached layer's glow and pointers.
- Endless: pacing (`ENDLESS_FRAME_CURVE`, two numbers), the teleport card (the empty console shows under it), the
  button's glow and pixel pops, the history bar past 14 rounds, hearts, badges flying into the stack.
- Big screens (1440p, 4K): the UI zoom (`src/ui/ui-scale.ts`), and the badge flights and reveal under zoom (only the
  end card was checked).
- Prop pills: flashing "???", the snapshot, gray seen names, "Already seen".
- UI-STYLE pass (`docs/ui-style.md` §11 lists the checks): the header book and its snapshot catch, Settings switches and volume bars,
  How to play modal, key clicks and the rare glitch, the Endless pager and pixel hearts; at 1280×800, 2560×1440 and phones.

- Field Manual volumes (2026-12-14): open the book. First time it shows the shelf (I Daily, II Endless, III blank);
  the green Shelf bookmark zooms back out. In play it opens at the chapter of the layer you're at. Check the spines
  and shelf, Volume II's contents (Daily chapters read "see Vol. I"), the I · II · III mark under HABITAT, and the
  three-row habitat strip on Volume II pages. Calls I made that you may veto: Volume II starts with title + contents
  (no intro), the index is per volume, the shelf note says "pick a volume.", and III lights grey (not a link) where an
  entry is seen in True Endless.

## Reference: what links out on hover (end card and title)

| Where | Links to |
|---|---|
| "stack frames" in the end card's summary line | Call stack (Wikipedia) |
| Each layer badge in the end card's stack (bitmaps, so the link carries the name for hover and screen readers) | that layer's article (`wiki` in `src/layers/<id>.ts`, all checked to exist) |
| Tier names: backtrace hover line, answer-sheet group heads, all-time stats rows, title "How to play" tier guide | Off-by-one error, Null pointer, Memory leak, Race condition, Heisenbug, Soft error (Bit Flip) |
| Answers in the answer sheet, and the row's ↗ | a web search for the answer (engine chosen in Settings); `bank/links/` is scoring evidence only since 2026-11-29 |

Left unlinked on purpose (accepted by the owner 2026-11-27):

- **"Works on my machine"**: no article exists.
- **The reveal** (tier name, answer, "+N stack frames"): it sits over play and takes no pointer input, so a link
  there would invite accidental clicks mid-round.
- **The right-hand stack during play**: it already has plain-English tooltips, and it's part of the playfield.
- **The header's "N stack frames" chip and the round slots**: live play UI; the slots already expand on hover.
- **The share text**: plain text by design.
