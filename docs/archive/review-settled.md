# Settled review items

Moved out of `REVIEW.md` on 2026-12-21, verbatim. Decided or applied; nothing here waits on the owner.

## Sheets settled 2026-12-05, and archived sheets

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

## Why 8,464 Inbox lines were left (2026-12-09), before the 2026-12-17 drain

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

## Entry levels and re-scores, applied 2026-12-04 and 2026-12-05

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
