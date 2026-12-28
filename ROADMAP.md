# nullion roadmap

Last updated 2026-12-21. This file is the single place for what's next. Locked decisions live in `CLAUDE.md`. The Endless stack design lives in `docs/archive/endless-plan.md`.

## Where things stand

- **Milestone 1, question and answer generation: met.** Counts are in `bank/index.md`; the 150-category bar no longer gates
  launch (owner, 2026-12-03). The plan it followed is in `docs/archive/roadmap-milestone-1.md`.
- **What is open is the bank's quality:** picks, prompts, scopes and aliases on the review sheets (`REVIEW.md`), and the
  sources the harvest can't reach (`design/recall/source-gap/README.md`).
- **GUI, world and code are ahead of content.** Endless is released (offered on the end card after the daily); what
  lies past it, the Nulland Void (`docs/void.md`), is designed; True Endless, its old debug-only stand-in, is gone.
- **Guesses outside the bank:** live judging is designed, not built (`docs/research/live-answer-judging.md`). The Wikipedia
  check stays debug-only (`src/game/outside-check.ts`).
- **Field Manual (the Card Catalog): built.** 620 pages, one for each critter and prop of the 3D rooms; 23 approved, the rest in an agent's words.
- **Achievements:** the look is built in the debug build; the real list waits on `REVIEW-achievements.md`.

What holds from milestone 1 whenever the bank grows:

1. **Recall of the deep tail** is the premise: a missing deep answer is worse than a slightly mis-tiered one.
2. **The top tier must not be stingy:** an answer most players give first scores shallow.
3. **Low curation per category:** the owner's time is the scarce resource, and automatic work is flagged, never silent.

## Milestone 2: launch

- **Long-tail answers, judged offline first, then live behind a junk barrier (proposed 2026-11-26, live part decided 2026-12-05):**
  - **The evidence dictionary.** Mining already produces every phrase and identifier in the source trees that ends in a category's head noun. That's thousands of noisy strings per category. We keep all of them, not just the survivors.
  - **Judge the dictionary offline.**
    - Batch Haiku judges each mined string against the membership rule, with its source snippet as evidence. Strings go about 50 to a request, so the whole bank costs a few dollars, once.
    - Accepted strings go into the bank. Low-confidence ones go to the Inbox.
    - This makes the precomputed bank as large as the evidence allows.
  - **Live judging (decided 2026-12-05, replaces "live play uses no paid API"; design and measurements in `docs/research/live-answer-judging.md`).** A guess is checked in this order:
    1. against the bank (free);
    2. a deterministic junk barrier in `src/core`, run on client and server (shape, names, other categories' answers, smash test, phrase evidence). Failing it means "Not accepted" plus the report link now, and judging in a nightly batch;
    3. a shared verdict cache, then the owner-hosted model judge, with a web search only when the model doesn't recognise the guess.

    No corpus gate: real answers like ERESOURCE are in no corpus. Outside answers score a modest provisional tier; a finished day is final, so a batch acceptance only adds the answer to the bank.
  - **Learning loop without an LLM:**
    - A tiny Worker plus KV counts normalised rejected guesses per prompt. That's a counter, not a judge.
    - Strings that many players type rise to the top of a review queue, alongside GitHub reports.
    - A human accepts them, with a citation, into the bank.
  - **Measuring recall.**
    - Hold out reference lists (Wikipedia lists, textbook indexes) and check what share the pipeline found without them.
    - Playtest misses are the other measure, as the lock gaps showed.
- **Production Endless entry: done 2026-11-27** (Enter endless on the end card after the daily, not a title-screen switch; a personal best in localStorage; a tally share).
- **Build hygiene:**
  - Done: Pages deploys `npm run build`, with the debug build under `/debug/`; the dist grep for debug strings is a CI check, mirrored on the sources by `src/debug-leak.test.ts`.

## Player data (planned 2026-11-26)

- **Today:**
  - The day in progress (`nullion.daily.<puzzle>`), one compact record per finished day for stats, and prefs, all in localStorage.
  - Debug builds use a `nullion.debug.` prefix.
  - Krillion stores the same things locally, plus a server-side player ID and a Google-linked account for sync. It has no file export.
- **JSON export and import, next:**
  - A versioned file holding finished day records, stats and prefs. The in-progress day is left out.
  - Day records are immutable and keyed by puzzle, so importing is a union merge: no conflicts, and nothing like version control is needed. Streaks and averages are recomputed. If the same day was played on two devices, keep the earliest completion.
  - Old versions upgrade forward. A file from a newer version is refused loudly.
  - Transport: download or upload a file, copy and paste text, and later a QR code.
- **Safari storage eviction:** iOS Safari deletes script-written storage after 7 days without a visit. `navigator.storage.persist()` is requested when a day is finished (2026-12-03; whether Safari honours it against the 7-day rule is unverified). Still to do: prompt an export after long streaks.
- **History is stored as played** (tier and frames per answer), so re-tiering or retiring a category never rewrites past days.
- **Stats are self-reported.** That's fine until leaderboards exist; those need server-issued signed receipts per answer, as krillion does.
- **Shared state needs a small API next to the static site,** not a hosting move:
  - cross-player averages and percentiles;
  - the counter of rejected guesses;
  - leaderboards;
  - sync.

  A Cloudflare Worker with KV or D1 fits.
- **GitHub login** needs that Worker, because the login code must be exchanged for a token server-side, with a client secret. Options:
  - opt-in sync to the player's own private Gist (it needs the `gist` scope);
  - our own accounts, with GitHub as the login.

  Export comes first, then Gist sync, then accounts once leaderboards exist.

## Milestone 3: after launch

- **Other players' answers:** a dropdown per backtrace row, which needs a backend for answer counts. Pinned in `docs/decisions.md`.
- **Custom recorded sound:** un-ignore `sounds/` when real assets arrive.
- **The Field Manual's Endless volume (owner, 2026-12-03).** Volume II shipped 2026-12-14 (`docs/field-manual.md`,
  "Volumes"), ahead of this list's order: its pages are the current approved ones. Still to come: the species sprite
  pass and the written pages, after the per-family prop pools, which decide which props get pages.

## GUI loose ends (small, carried over from the Antigravity session)

- **Done:** alternate critters now have their own motion sets (`critters.alt` in each layer's module, `src/layers/`). For example, butterflies only fly, padlocks hop between props and rest, and drones hover.
- **Decided:** the world is the same for everyone on a given day, so the per-visit scatter is reverted. The share text shows tier glyphs only, with no frame scores.
- **Decided 2026-11-27:** Heisenbug keeps its held tint (no one-way inversion; that stays Bit Flip's). The settings-popover overlap is moot: the entrance card was retired.
