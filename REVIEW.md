# Owner review queue

Updated 2026-12-05 (0.10.0-alpha). Things only the owner can decide, most important first. Read and decide the sheets
in `npm run review` (http://127.0.0.1:4871: ticks, holds, objections and notes go straight into the sheet), or edit
them by hand. Tick or delete items as they're done; tell Claude which ones passed and it does the mechanical part (pinning, approving, moving files,
re-running the pipeline). Claude keeps this file current as part of every task (`docs/review-sheets.md`, "Keep the
queue current").

## Review sheets, most important first

1. **`REVIEW-womm.md`: Works on my machine re-picked krillion-style across all 222 approved categories (2026-12-08).**
   From krillion's real Too Clever picks (Jensen Huang, Human, Dr Pepper; `docs/research/krillion-internals.md` §7.4):
   a pick is what players type to be cute, always with a quip at the player, as many as are equally good (bogosort
   and sleep sort). 115 categories have picks, 12 of them several (128 picks: 30 keep today's with a quip, 13 promote
   a bank answer, 84 not in the bank: puns and gotchas such as HTML, Clippy, hash browns); 107 have none on purpose,
   31 of them dropping today's pick (listed at the end). Untick what isn't clever (drop one of several in the owner
   line), then tell Claude:
   it rewrites `WOMM_RULE`, applies the ticked picks and specs how non-member picks enter the bank.
2. **`REVIEW-picks.md`: 91 built drafts from rounds 2 and 4 (2026-12-06), 83 ticked to approve, 8 need you.** Each
   item is one draft with its pinned Bit Flip (Opus judge) and Works on my machine (none by default). Ticked = approve
   as it stands; a swap goes in the item's owner line (`owner: Bit Flip <contender>`). The 8 that need you: 7 whose
   pick record a plan redraft cleared (the bank's picks stand, no runners-up shown) and computer-pre-1960, whose bank
   pick differs from the pipeline's. A Sonnet membership check of all 91 Bit Flips: 77 yes, 12 borderline, 2 no;
   Claude checked the 2 (camping is in ruby-gem's scope as a Bit Flip; IANA lists 33434 for traceroute) and calls the
   borderlines fair (`design/bitflip/membership-drafts-2026-12-06.json`). Tell Claude when done: it applies swaps and
   flips the ticked ones to approved. **Not on it:** 15 drafts below the head-recall bar and 10 with plan or
   obvious-list failures (stopped drafts; Claude's question in the session).
3. **`REVIEW-categories.md`: round 4, 166 new category proposals (2026-12-05), 75 ticked, 25 held.** Aimed at the repeat
   target (a 100-day gap, about 700 approved), the everyday-computing lane (52 of the 100) and the platform peers the
   Linux/x86 trenches lack. Tick, then tell Claude: it builds the ticked ones. Round 2's 45 and the 77 unheld
   round-4 drafts are built or stopped (2026-12-06: their picks are sheet 1). **Prompt vet (2026-12-05):** 25 of the 100 ticked prompts read differently
   from their proposal and are **held (unticked)** until you decide their reword: each has a `vet:` line under its
   risks with the suggested prompt, and a `held` line; re-tick to build (Claude releases it from
   `scripts/bank/held.json`, which `build.py drafts` respects). `system-sound`, `tech-law` and
   `software-company` are the worst. The scope draft takes the vet's rulings either way.
4. **`REVIEW-prompts.md`: how players read the 222 approved prompts (2026-12-05).** A read-only pass
   (`scripts/bank/vet.py`): simulated players read each prompt cold, the game's matcher scored their guesses, each
   player saw the reveal, and Sonnet judged everything against the scope. Section 1 is the 40 highest-risk prompts,
   each with a recommended fix from Opus (32 rewords, 6 trims, 2 widens), topped by 3 your playtest misread
   (2026-12-07: malware family, Macintosh model, Intel microarchitecture; GitHub #6; malware family reworded 2026-12-21). The worst are guesses a sensible reading
   includes but the scope turns away: `microprocessor` rejects Ryzen and M1, `file-sharing` rejects Dropbox,
   `image-filter` rejects blur. Section 3 lists near-repeats and topic clusters (the clusters now space the schedule:
   `bank/clusters.md`, edit freely). Tick the fixes you accept; nothing is applied yet.
5. **`REVIEW-chips.md`: the scope as at most four in/out chips under every approved prompt (2026-12-14), 216
   ticked, 6 need you.** Your call in the Lavish `friendlier-prompt` session: the subtitle, the two-miss hint and the
   sources line become one row (✓ what counts, ✗ what doesn't, then a globe badge); the full scope sentence stays a
   tap away behind the book, and misses no longer open anything. Sonnet drafted each from the prompt, its shipped
   subtitle and its Accepts line (examples removed), told to write rules, never names; ranked by next play date. The
   6 that need you have a chip phrase the bank accepts ("✗ unit names" rules out Unit; "✓ country codes count" names
   the .codes TLD). Many drafts lean on "✓ dead ones count" style; reword freely as `owner: ✓ a · ✗ b`. **The 216
   ticked shipped on 2026-12-14** (your call: ship before reading); the 6 still show their subtitle. Untick, reword or
   fix one, then tell Claude: it runs `python3 -I scripts/bank/chips.py ship` (rewrites the file from your ticks).
   **Trimmed 2026-12-14 (your greenlight):** 70 categories' chips reworded or cut (silly, vague, or ruling out
   accepted answers: Bootstrap under "✗ CSS-only frameworks", Sway under "✗ compositors"); 9 now have none
   and show their subtitle if they have one. **Section 3 is new and needs you:** a Sonnet pass found 89 ✗ chips that still seem
   to rule out accepted answers ("✗ shell builtins" vs cd and echo, both Off-by-one). Tick to drop a chip.
6. **`REVIEW-subtitles.md`: a subtitle under every approved prompt, shown from the start (2026-12-07), 200 ticked, 22
   need you.** Your call: spending two guesses to unlock the hint is a toll, so the scope goes up front (GitHub #6,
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
7. **`REVIEW-notes.md`: 72 answer notes the game no longer shows (2026-12-07), all ticked to drop.** The reveal shows
   a bank note only on a Bit Flip or Works on my machine answer; these sit on other tiers, mostly old picks a re-pick
   moved down with their note (ZGC). Untick to keep one (`owner: womm` makes that answer the pick, `owner: keep`
   leaves it), then tell Claude: it drops the ticked notes and makes a note outside the picks a load-time error.

8. **`REVIEW-short-forms.md`: 53 one-word aliases that are dictionary words (2026-12-14), 9 recommended drops.**
   The short-forms pass added them to `(auto)` lines, and a player who types the plain word scores that answer
   ("tutor" scores the Tomy Tutor). Claude recommends dropping 9 (Tutor, Trial, Tach, Che, Chopper, Slingshot, Valley,
   Poly, Retire) and keeping 44 that are the names people use (Impala, Geode, Seam). Those reads are guessed, not
   sourced. A tick keeps and an untick drops; then tell Claude, and it drops them through bankedit.
9. **`REVIEW-achievements.md`: the mechanics of the real achievements list (2026-12-17), 34 items, 25 ticked.**
   Condition, tier (an estimate) and reward for each, names and descriptions blank for you. The first 7 need you: new
   saved data (hearts per round, run length: a minor bump), the Void's waking, and the secret ones' definitions. Tick,
   name what you like, then tell Claude: it builds the ticked ones into `src/game/` in place of the lorem ipsum.

## Three drafts just under the recall bar (2026-12-07)

Their Inboxes are triaged and re-source is done; each is 3–6 points short of the 80% head-recall bar, and some of the
"missing" well-known answers are doubtful members. Rule on the misses (a line each: add, or drop from the probe), or
lower nothing and leave them stopped. Probe files: `design/recall/<id>-probe.md`.

- **computer-film** (76%): The Girl with the Dragon Tattoo, Algorithm, Digimon Adventure, Maniac, Startup, Chuck,
  Dilbert, Digimon: The Movie, The Pirates of Silicon Valley, Lain. Chuck, Dilbert, Maniac and Lain are TV series:
  does the category take series?
- **fictional-hacker** (77%): Lex Murphy, Lawrence Waterhouse, James Halliday, Kenji Koiso, Michael Bolton.
- **vaporware** (74%): Perfect Dark, Metroid Prime 4, Vampire: The Masquerade – Bloodlines 2, Nintendo 64DD. Three of
  the four eventually shipped: does "vaporware" take long-delayed products that shipped?

Settled 2026-12-05: all six earlier sheets, with Claude's recommendations (owner: "settle all outstanding
reviews with the recommendations you've set, I agree on them"):

- Bit Flip membership (owner's yes, 2026-12-05): lock's priority inheritance was not a lock (now Malthusian
  lock); a Sonnet check of the 122 changed picks flagged 10, of which 3 were repinned (video-codec Sorenson Spark,
  fft-algorithm Danielson-Lanczos algorithm, procedural-noise-function curl noise) and 7 kept. Sheet:
  `design/bitflip/membership-review-2026-12-05.md`.
- Bit Flips: 221 categories, 122 picks changed to the ticked contender (each with the judge's story as its
  `note:`; the old pin went to Heisenbug as `(auto)`), 99 kept. Sheet: `design/bitflip/review-2026-12-02.md`.
- Picks of the 20 categories approved 2026-12-05: the pipeline's Works on my machine picks stand (their Bit Flips
  were on the Bit Flip sheet). Sheet: `design/womm/picks-round4-2026-12-05.md`.
- Tiers: 3DO and Neo Geo AES to Memory leak, confirmed. Sheet: `design/tiers/review-2026-12-02.md`.
- Inbox: 43 ticked plus 3 named (Abwehr Enigma, PQP, CRC-32K) promoted as `(auto)`, 12 rejects filed in
  `design/inbox-rejected/`, the rest left in the Inboxes. Sheet: `design/recall/inbox-review-2026-12-04.md`.
- Casing: 1,466 renames applied, 36 names keep their capitals (`scripts/bank/casing-keep.json`). Sheet:
  `design/casing/review-2026-12-05.md`.
- Layers: A1 (five kernel layers), B1 (Microcode) and the 22 renames built 2026-12-06. Sheet (with what was settled
  while building): `design/layers/review-2026-12-03.md`.

Archived (decided): round 3's category sheet at `design/discover/round-3-sheet-2026-12-02.md` (20 ticked, all built),
round 2's at `design/discover/round-2-sheet-2026-12-02.md`, round 2's picks at `design/womm/picks-round2-2026-11-30.md`.

## Why 8,464 Inbox lines are left (2026-12-09)

`design/inbox-left/2026-12-09.md` gives each Inbox line one reason, built from the records:

- **6,892 lines: Sonnet was unsure, and its reason wasn't recorded.**
- **562 lines: the precision guard failed the whole run.**
- **481 lines: their category is retired.**
- **317 lines: titles left for you to name.**
- **189 lines: the reviewer flagged them, with a reason.**

Most of these lines are real items from exhaustive lists, so the open question is whether they're in scope, not whether they exist. The rulings that would clear the most lines:

- penetration-testing-tool: should the whole BlackArch and Kali lists count (851 lines)?
- win32-api-function: should ntdll `Rtl*`/`Zw*` functions and their A/W twins count?
- serialization-format: should IANA media types count?
- game-of-life-pattern: should Life catalogue codes (`60P312`) count?
- The scope questions behind five categories whose precision check failed (LaTeX editors, podcast clients, circuit simulators, display marketing names, SciML symbols).

The doc also lists two cleanups a script could do once you say so: the 14 clashing lines, and the chess-engine version strings.

**2026-12-14 (GitHub #2, #3):** inbox-triage now sends Sonnet's unsure lines to Opus with a Wikipedia lookup, and a
failed precision sample reviews every line instead of failing the run; sweeps run it on what they add. That covers the
first two groups above. Nothing has run it yet over the approved bank: that run is the next pipeline step once the bank
is free, and the rulings above still decide the lines Opus is unsure of.

## 0. Open decisions from the bank work

**From the source-gap session (2026-12-21):**

- [ ] **`operating-system`: may its card accept distributions and releases?** The card says they are out (Ubuntu, Debian,
  Windows 11), while the bank accepts all three and hundreds more, and you made Debian an Off-by-one answer on
  2026-12-17. Recommended: yes, rewrite that Out line. The OS family tree import (about 980 names, #8) waits on it.
- [ ] **Run every discarded recall-probe name through triage?** About 2,850 names in 180 categories (#3). Tried on three
  categories: 36 names; of the 20 #3 examples still missing, 19 now play. Recommended: yes.
- [ ] **Add the first authority source, Microsoft's function reference, to `win32-api-function`?** 115 of 121 names the
  models gave are missing. Recommended: yes, first of the list in `design/recall/source-gap/README.md`.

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
- **Entry levels (settled 2026-12-05 on Claude's recommendations):** the suspect Haiku ratings were corrected:
  color-space and markup-language 1 to 2, complexity-class 2 to 3, quantum-algorithm 2 to 4, woman-in-computing 1
  to 2, aapi-computing-pioneer 4 to 3, timekeeping-bug 3 to 2, it-outage 2 to 1. The other ratings are still
  Haiku's; edit `bank/entry.md` freely, then `npm run bank:schedule`. Since 2026-12-06 they also set Endless's
  difficulty ramp (each stretch of the stack draws at or under a ceiling, `ENDLESS_POOL` in `src/core/modes.ts`), so
  a wrong rating now shows up in every Endless run, not only in a day's opener.
- **Re-score applied (2026-12-04): pin anything you disagree with.** `score.py --recency --apply` moved 859 `(auto)`
  lines in 145 approved categories (675 toward rarer, 184 toward commoner; 42 are recency lifts,
  `design/recency/summary.md`), after 339 borrowed Wikipedia articles stopped counting
  (`scripts/bank/not-this-article.json`, `design/links/not-own.md`). Five answers fell three tiers, from Null
  pointer exception to Heisenbug, when a parent's article stopped counting: HolyC (TempleOS), Jai (Jonathan Blow),
  Apex (Salesforce), `.pizza`, livepatch. Remove `(auto)` from a line at the tier you want and no script moves it.
  GitHub stars stay sufficient evidence on their own (owner; 301 tail lines rest on them).
- **Borrowed Stack Exchange tags taken away (2026-12-04): pin anything you disagree with.** 481 tags that were a
  namesake's or a differently named parent's (`design/links/not-own-tags.md`, `scripts/bank/not-this-tag.json`) no
  longer count, and the re-score moved 429 more `(auto)` lines in 92 categories, all toward rarer (Memory leak to
  Heisenbug 338). Six fell from Null pointer exception: Object Pascal ([delphi]) and Whitespace to Race condition;
  Jsonnet ([json.net]), Wolfram Language ([wolfram-mathematica]), FreeDOS ([dos]) and SunOS ([solaris]) to Memory
  leak. A parent's tag with the answer's own name still counts (owner; 280 tags, listed at the foot of the report:
  the Rust crate `numpy` on [numpy]'s Python questions is the weakest kind).
- **Hacker News people now count as evidence (2026-12-05): pin anything you disagree with.** 18 different
  people writing an answer's bare name in two years are some evidence, 99 strong (`docs/answer-bank.md`).
  `score.py --recency --apply` moved 595 `(auto)` lines in 123 categories, all toward commoner:
  495 Heisenbug to Race condition, 35 Heisenbug to Memory leak, 48 Race condition to
  Memory leak, and 17 into Null pointer exception. Most are in operating-system (80) and
  programming-language (48); the list by category is `design/scoring/mentions-dry-run.md`, less the 96 phrases
  the judge rejected.
  - **The 17 now in Null pointer exception** each have strong people evidence and a confirmed rise on top
    (two tiers above where articles alone put them): /e/, ARC-AGI, Apple M3 Ultra, CoMaps, Codeberg, Cursor, Debian Trixie, GPQA, MXFP4, Moltbook, NVFP4, Panther Lake, RTX PRO Blackwell, Registration Data Access Protocol, Server-side request forgery, StreetComplete, ratatui.
  - **Up two tiers, Heisenbug to Memory leak, with the most people:** Sam Altman and Peter Thiel
    (lgbtq-person-in-computing), Syncthing, Asahi Linux, KiCad, postmarketOS, bcachefs, SourceHut, RP2350,
    Organic Maps, Logseq, IRIX, ISDN.
  - **96 phrases do not count** (`design/links/not-own-phrases.md`): 74 namesakes or plain speech ("asml" is
    the lithography company, "my domain" is not .my, "msrp" is a retail price) and 22 that mostly mean a
    parent under another name ("git repo" for the subcommand repo, "sparql" for SPARQL 1.0). 14 parents
    still count because the phrase is the entry's name (RDNA, load shedding, Pi-KVM). The judge's doubtful
    calls err toward not counting: "dl/i" for Data Language Interface and "a/ux" for A/UX were rejected.
  - **It did not fix the categories that prompted it:** system-on-chip moved 15 of 445 tail lines,
    graphics-card 12 of 193. They still rest on the decision model.
- **The 20 categories approved 2026-12-05 are scored like the rest (2026-12-05): pin anything you disagree with.**
  `score.py --recency --apply` over all 222 approved categories moved 1,553 `(auto)` lines: 1,519 in the 20 new
  categories (16 had only the candidate scorer's first tiers) and 34 among the answers the settled sheets promoted or
  un-pinned. 1,125 went toward rarer, 728 of them Race condition to Heisenbug. 12 are recency lifts (Cursor, CoMaps,
  Komoot, Sonic Pi, Mixxx, Wero, Vipps, Bizum, Yoto, Steam Frame, Apple M5, Apple M3 Ultra); 402 Payment Required
  is no longer one, being http-status-code's Bit Flip now. 19 more borrowed articles and 47 more tags are on the
  block lists (`design/links/not-own-2026-12-05.md`, `not-own-tags-2026-12-05.md`; later the engine Hugo and JSONC).
  Re-measured the same day on the local copy of Hacker News, four lines moved, each within two mentions or
  people of a threshold: IDOR (bug) Heisenbug to Race condition, VXLAN (network-protocol) Race condition to
  Memory leak, MS-DOS Editor Memory leak to Null pointer exception, and Forgejo Actions back to Heisenbug (49
  people where the search service had counted 51; the bar is 50).
  - **Falls from Off-by-one:** Voodoo (graphics-card) and Reason (music-software) to Heisenbug; KiCad, Discman and
    IOI to Race condition; FreeCAD and DokuWiki to Memory leak. 44 more went to Null pointer exception.
  - **41 fell from Null pointer exception to Heisenbug**, among them Reaper, Sibelius, Finale, SHRDLU, Deep Thought,
    GeForce 3, Arc A770, Apple M1 Pro and Apple M2 Ultra. Two causes: readers just under the 1,500 bar (Reason
    1,407, Sibelius 1,384, SHRDLU 1,374), and no article found at all (Reaper, Voodoo, GeForce 3, Deep Thought).
  - **Where the scorer has little to go on:** no article is found for 94% of system-on-chip's answers (505 of 539:
    chips share a family article, and a shared article counts for none), 72% of character-encoding's and half of
    graphics-card's, tech-conference's, payment-system's and map-software's. Their tails are the decision model's
    familiarity and little else. The same-name rule also keeps the conferences FPGA and Middleware on the
    questions of [fpga] and [middleware], the weakest kind.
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
  `design/aliases/inbox-triage-proposals.md`: bounded stack → stack, Dyadic tree → binary tree, FOR TRANSIT → Fortran.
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

- **Setpieces (2026-12-02):** the reworks run in batches (`docs/art-style.md`, "Setpieces"); look at each batch in
  the browser as it lands. S5 is agreed and True Endless is exempt.
- **Field Manual gaps (2026-12-02):** 58 world things have no page. They are listed exactly in `KNOWN_UNPAGED`
  (`src/game/manual-registry.test.ts`): 26 Daily props, 1 copy of one of them, 29 True Endless props and both True
  Endless critters. Name them in the naming desk (`npm run naming`), then `python3 -I scripts/manual-from-desk.py`
  drafts their pages. The True Endless ones first need an inventory rebuild (`scripts/naming-inventory.mjs`).
  A new prop without a page now fails `npm test`.

## 3. Writing (whenever you want to start)

- `writing/VOICE.md`: yours to write: what the game sounds like.
- `writing/*.md`: 106 strings extracted verbatim, all `status: draft`. Rewrite any and mark it `status: owner`;
  agents never overwrite those. `npm run writing:report` shows draft vs owner counts.
- `writing/manual/`: 38 approved Field Manual pages (with recorded style debt) and 347 LLM drafts (debug builds
  only). Promote a draft by editing it and setting `status: approved`.

## Achievements (design settled 2026-12-03, building)

The look is built in the debug build: open the cursor icon (top left) → Achievements, on Real or Sample. Feel-check
the gold lock's rattle and the unlock drop, the pop-up, and the shelves on a phone. The list is placeholders (lorem
ipsum) until you write the real one; decisions are in `USER-PROFILE-PLAN.md`. **The mechanics are drafted
(2026-12-17): `REVIEW-achievements.md`**, 34 items (25 ticked), conditions, tiers and rewards, names blank for you;
its first 7 need you (new saved data or a definition). Five pins still wait on the real list:
revives, past runs as tape cartridges, "The Full Stack", the fast-dive button, and machine unlocks.

## 4. Feel checks in the browser (can't be judged from screenshots)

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
- UI-STYLE pass (`docs/ui-style.md` §12 lists the checks): the header book and its snapshot catch, Settings switches and volume bars,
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
