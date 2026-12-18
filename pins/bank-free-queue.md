---
kind: work
pinned: 2026-12-07
reviewed: 2026-12-17
size: session
wake: when: the other session's bank work (pre-web-online-service, Inbox triage) is committed and no bank run is active
---
# Bank edits decided in playtest, waiting for the bank to be free

> owner, 2026-12-07: "(1) wait" (retire refactoring) · "(3) yes, then, and state so directly in the prompt" · "(4) reword, yes, (5) yes, (6) yes" · "(2) yes" (#3 first)

Decided from the blind-spot issues (index: GitHub #12). Each is a `bank/` edit or run, held because another session was
modifying the bank. In order:

0. **Category cards and the align stage first** (owner, 2026-12-08: "(3) yes"; `docs/category-card.md`). Phase 0
   (read-only align over every approved category) can run before the bank is free; Phases 1–2 (cards, stages reading
   them) wait for it. Items 3, 4 and 6 below then land as card Rulings, and #3's routing (item 1) is align's `gap`
   route plus the tripwires. Done 2026-12-08: `align.py` (Phase 0 run) and the lean agy path.
1. **Fix #3** (found answers never reach play): the first pipeline item once the bank is free. Start with the
   precision check: a failed sample flags its own lines instead of blocking the whole category's Inbox
   (display-technology, cad-software, media-player, text-editor, ode-solver, game-engine were blocked in 8f00d00e).
   Pipeline edits go in a worktree. **Code done 2026-12-14** (`f64a9609`); what is left is the run itself,
   `inbox-triage.py --approved` over the approved bank (it is also pin sibling-pass's wake).
   **Run done 2026-12-17:** 207 approved categories, 2,540 accepted as (auto), 386 aliased, 1,970 rejected to
   `design/inbox-rejected/`, 1,831 left; three aliases for confirmed lines wait in REVIEW.md. Sibling-pass's wake is met.
2. **Retire `refactoring`** (status line), and check that retired categories really stop being served
   (map-projection was seen in play while retired; noted on #6). **Done 2026-12-17** (`f7156ca6`): the pool is
   approved-only, and map-projection's sighting came from a saved run, which keeps its own prompts.
3. **`cryptographic-hardness-assumption`:** complexity conjectures (ETH, UGC, P ≠ NP) stay out, and the prompt says
   so directly. Re-check planted clique against that rule (#6). **Done 2026-12-17** (`d0a405ae`): a ✗ chip
   "conjectures like P≠NP or ETH" says it; planted clique stays.

4. **`software-metric`:** reword to "Name a code metric (like cyclomatic complexity)" (#6). **Dropped 2026-12-17**
   (owner: keep "Name a software metric"): the bank's process metrics (DORA, MTTR, velocity, lead time) don't fit
   "code metric", and the chips already turn away the performance reading.

5. **`operating-system`:** add Eylenburg's OS family tree as a source (CC BY-SA 4.0, credit it in
   `bank/sources/operating-system.json`); its 983 rejected names go through ordinary triage (#8).
6. **`system-on-chip`:** widen to the historical sense (a whole system on one die), so the Intel 5810 (CHM's first
   SoC) counts; it's a Bit Flip candidate for the owner (#8). **Done 2026-12-17** (`606bfddc`): Heisenbug, the PSP
   chip stays the Bit Flip.

7. **Run `npm run bank:near` wherever the pipeline approves a category** (build.py's approve step), so a newly
   approved category gets its known-name refusals (GitHub #10, 2aaaabed). Until then, rerun it by hand after
   approvals; a category without a list just has no refusals. **Done 2026-12-17** (`8144c9c5`): there is no
   approve step (approval is a hand edit), so `npm test` fails when an approved category has no `bank/near.json` entry.

8. **`video-game-console-1990s`:** a console counts if it launched in some major market during the 1990s (owner,
   2026-12-08: "(2) yes"), so the Genesis/Mega Drive (Europe 1990) and Game Boy (Europe 1990) count. Write it as a
   ruling in the card and say it in the subtitle (align Phase 0 had them misaligned). **Card done 2026-12-09**
   (Rulings, and `subtitle:` "A console launched in a major market in the 1990s, …"; Game Boy and Genesis are now
   answers); the subtitle ships when the subtitles sheet takes the cards' lines. Items 3 and 6 are card Rulings too
   (2026-12-09); their prompt reword and the Intel 5810 still wait.

9. **`xr-headset`: add OQPNVG** (owner, 2026-12-11: "yes"; Palmer Luckey's 2022 NerveGear tribute, a Quest Pro
   with explosive charges, press-only). The card ruling is written (2026-12-11). Through bankedit, at the tier the
   owner picks (`REVIEW.md`, Smaller decisions: Works on my machine or Bit Flip in place of Sega VR) (#8). **Done
   2026-12-17** (`5b088010`): Bit Flip, Sega VR to Heisenbug.

10. **`operating-system`: two alias bugs that merge distinct systems** (owner, 2026-12-14: "(3) yes"; #10). Line
   `Haiku | beos` makes BeOS an alias of Haiku, so "BeeOS" is corrected to Haiku; BeOS gets its own line or joins
   `BeOS R5`, not Haiku. Line `BRLix | Famelix | Famelix GNU/Linux | Serbian GNU/Linux` folds other distros into
   BRLix, so "Debian GNU/Linux" is corrected to BRLix (2 edits from "Serbian GNU/Linux"). Check each alias against
   its source before splitting (whether Famelix and Serbian GNU/Linux are distinct was not checked). Then rerun
   `npm run bank:near`. **Done 2026-12-17** (`2eda43c7`): BeOS is an alias of BeOS R5; Famelix is BRLix's other
   name (Wikidata Q4817963), Serbian GNU/Linux (Q134727472) went to the Inbox.

11. **`process-vm`: a bare language name counts as its VM** (owner, 2026-12-14: "(1) yes"; GitHub #5). The matcher
   (`fix/matcher`, merged) accepts "java" → JVM, "ruby" → YARV, "erlang" → BEAM through the entries' "<language>
   virtual machine" aliases, while the card says "not … languages". Add a Ruling to `scripts/bank/scopes/process-vm.md`
   saying a language's name means its reference VM, and reword the Out line to "languages as such (a spec or a
   grammar)"; then "Python VM" needs `Python VM | Python virtual machine` as aliases of CPython through bankedit.
   **Done 2026-12-17** (`b16ee98a`).

`proof-system` needs no item: its reword is `REVIEW-prompts.md` item 5, waiting for the owner's tick.
