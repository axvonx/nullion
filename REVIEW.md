# Owner review queue

Updated 2026-12-28 (0.51.0-alpha). Only what is open and yours to decide, most important first. Open the sheets with
`npm run review` (http://127.0.0.1:4871) or edit them by hand, then tell Claude to apply them. Claude keeps this file
short: one line or two per item, and settled items leave it (`docs/review-sheets.md`). The long version as it stood
before the 2026-12-28 trim, with every "veto any line" log, is `docs/archive/review-queue-2026-12-28.md`.

## Review sheets, most important first

1. **`REVIEW-picks.md`: 10 finished drafts.** Each one you approve is a new playable category.
2. **`REVIEW-achievements.md`: 49 achievements, 39 ticked.** The first 6 need you; names can wait. The first release now takes
   the ticked Endless items too (2026-12-28). Say "build the ticked achievements" when the ticks are right.

## A server for player data, and beta (2026-12-28)

Six questions on `.lavish/player-data/index.html`; the facts are in `docs/research/player-data-server.md`. Claude's picks:

- **The crowd on the end card:** everyone's cursor on the layer where they stopped, out of four drafts.
- **Where it runs:** Cloudflare instead of Vercel, sending each finished day by default with an off switch.
- **Beta:** from the first shared number a player sees; scoring changes then wait for the next puzzle.
- **The rule in CLAUDE.md** against a backend before playtests: rewrite it, or plan only?

## Two drafts waiting on a pick

- **hardware-flaw needs its Bit Flip.** Recommended: the **Cyrix coma bug** (a 1997 loop any program could run froze Cyrix 6x86
  chips). Others: the Pentium F00F bug (the best story, but the most typed) and the CMD640 bug (an IDE controller that corrupted
  data). The stories are from memory; Claude checks the chosen one before writing it.
- **software-easter-egg can be approved** once you confirm its picks: Bit Flip The Book of Mozilla, Works on my machine Emacs M-x doctor.

## On your own phone

Everything below was checked at a phone's size on a computer only.

- **Smoothness:** does it still freeze while you read a question, and are falls smoother? Does the phone get warm over a full day's round?
- **Heisenbug on battery saver:** are its dives through several layers as smooth as the others now? In the debug build, Events, "How the last dive ran" puts numbers to it.
- **The house:** is it easy to hit, and does the pull that brings it down feel right?
- **The dive screen,** and **Endless's last screen:** smooth, and easy to read?
- **The Card Catalog:** are Go to, Sort and Show easy to hit?
- **Long dives:** a dive waits up to 14 s for the next room. If it still falls past layers, open /debug/, tap the ladybug and send the first line.
- **The Audio Driver, with headphones:** does the music come up from below and leave overhead?
- **Loading screen:** a private tab after finishing the intro once, then again with Skip loading; then close the tab in the middle of an Endless run and resume it.
- **The end card:** long prompts, the stack flying in, hide and show, tap targets.

## Feel checks on a computer

- **The re-encoded sounds** (2026-12-29, FLAC to AAC): with headphones, do the critters, props and ways down still sound right? Sharp hits would show it first.
- **First-run intro:** in a private window. Listen above all: its small sounds were levelled by measurement, not by ear.
- **Long dives:** about 0.2 s in each room between. Long enough? The longest take 10 s in the daily, 20 to 25 s in deep Endless, with no way to skip.
- **Endless:** do the first prompts feel easy enough, does each stretch's topic fit its layer, and is 55% home topics right? Also its pacing, the teleport card, the history bar past 14 rounds, and hearts.
- **The daily's nine ways down:** listen at their longer lengths; the clocks hold nearly half a second of silence before their last note.
- **The reveal's background flicker,** the cursor's lean toward the mouse, and the reached layer's glow.
- **Prompt desk** (debug build, 🐞): does it work the way you pictured?
- **Big screens** (1440p, 4K): badge flights and the reveal under zoom. The interface style checks are in `docs/ui-style.md` §11.
- **Prop pills:** flashing "???", the snapshot, gray seen names, "Already seen".

## Small decisions

- **Do Creative Commons licenses count under "Name a software license"?** CC BY, CC0 and 18 more score, while the chip says
  "✗ non-software licenses". Recommended: keep them and drop the chip. Or remove all but CC0, which is also used for software.
- **Three critters look different in the manual's stills and in the rooms:** the Bounce frog, the Step-and-repeat mushroom and the
  Callout turtle. Recommended: version 2 in the rooms and models, as you picked. Compare in `.lavish/fidelity/ideas/versions/`.
- **Five plain emoji words still pay 8 frames:** doctor, boat, truck, mailbox, scooter. Unicode counts those emoji as used less than most.
- **Some Card Catalog pages name deeper layers** that the sealed drawers keep secret (Lock Ness mentions SMRAM). Fine, or reword?
- **The Void's hole** (debug only) sits over the share button on a phone. It needs a place of its own before it ships.
- **`su` and `tp` → `.su` and `.tp`** (top-level-domain)? Two confirmed names only you can change; every other one has its dot.
- **malware-type's Bit Flip, Warhol worm:** already live, but it was the pipeline's own pick. Confirm or swap.
- **Aliases for confirmed answers:** 26 in `design/aliases/confirmed-guarded-2026-12-14.md`, 5 in `design/aliases/short-forms.md`
  and those in `design/aliases/inbox-triage-proposals.md`. Recommended: all but "49.7-day bug" (Windows 95 and 98 had it too)
  and FOR TRANSIT (its own program, from memory).
- **Three scopes that hold back the most Inbox lines:** should the whole BlackArch and Kali lists count as penetration testing
  tools, ntdll `Rtl*` and `Zw*` functions as Windows API functions, and IANA media types as serialization formats? A fourth, for a
  draft: Life catalogue codes (`60P312`) as Game of Life patterns.
- **Judging answers the bank lacks, live:** designed (`docs/research/live-answer-judging.md`), each part waiting on its own yes: the
  matcher fixes, an attack test of the model judge, sending the 47 missing answers it found to the Inboxes, and the junk filter's phrase check.

## Writing (whenever you want to start)

- `writing/VOICE.md` is yours to write: what the game sounds like.
- `writing/*.md` is all drafts. Rewrite any string and mark it `status: owner`; agents never overwrite those. Newest: "Check your
  spelling" (`console.md`), the house's three screen-reader labels (`house.md`), the intro (`intro.md`), the Card Catalog and "Takes after" (`cabinet.md`).
- `writing/catalog/`: 597 of 620 pages are in an agent's words (`npm run writing:report -- --pages`), the Audio Driver's included.
- The quips on Bit Flip and Works on my machine picks were written from memory; skim for anything wrong.

## Waiting, no answer needed

- `emoticon` is held until a category can match symbols (`design/symbol-matching.md`); its reword is approved.
- computer-film and vaporware sit just under the recall bar. Their scopes now settle what was asked (TV series count, and so do
  products that shipped years late), so Claude's next step is to measure them again.
- The slimmer art process (`design/process-draft/`) and the Void anthology (`design/void/anthology.md`) stay in planning.
- Later, on your word: looks per layer for the 26 creatures that live in four layers or more.
- As you play, keep copying Settings → Missed guesses into `design/misses/<date>.md`.
