# Live answer judging: judging guesses the bank doesn't have

Researched 2026-12-05. The question: how a guess the bank rejects could still be judged at play time by a model the
owner hosts, without a flood of bogus guesses reaching that model. Nothing here is built; this is the design and the
measurements behind it. It builds on `docs/research/krillion-internals.md` (how Algillion and the clones judge
unlisted answers), which it does not repeat.

Labels, as in the other research files:
- **VERIFIED** means I saw it myself: in this repo, in a run I made, or on a cited page.
- **INFERRED** means I reasoned it from evidence, and the reasoning is given.
- **UNVERIFIED** means it comes from memory or a secondary source.

## Decided (owner, 2026-12-05)

- **The shape:** bank, then a deterministic junk barrier, then a shared verdict cache, then a model judge, with a
  search-grounded check only when the model doesn't recognise the guess. No corpus gate in front of the judge: a
  corpus can't know what it doesn't cover (ERESOURCE, lockref, OSSpinLock are real and in no corpus we have).
- **A guess that fails the barrier is not rejected for good.** The player sees "Not accepted" and the report link
  now, and the guess is judged in a nightly batch.
- **A finished day is final.** If the batch accepts a guess, the answer joins the bank for future players; the
  player's past day and score don't change.
- **Outside answers score low and provisionally** (a fixed modest tier, never Works on my machine or Bit Flip), so
  there is no score reason to flood the judge. The exact tier is not settled.
- This replaces "live play uses no paid API" in `ROADMAP.md`; the offline evidence dictionary stays, as bank
  growth and as context for the judge.

## The threat: krillion's floods were matcher exploits

- **James method** (VERIFIED, [bearblog](https://parv.bearblog.dev/krillion/),
  [Dexerto](https://www.dexerto.com/twitch/krillion-creator-considers-scrapping-autocorrect-as-ludwig-gets-best-score-blindfolded-3431914/)):
  type a common first name and krillion's autocorrect "upgrades" it to an obscure, high-scoring person. Krillion
  said "James" was typed 1,275,309 times in two days. Ludwig played blindfolded typing Sonos, Bonos, James, Earl,
  Marl and Merle and got his best score. The creator considered turning off autocorrect for Deep Cut answers 5 to 10
  letters long; the [Cornell Daily Sun](https://www.cornellsun.com/article/2026/12/krillion-has-consumed-my-life-and-i-don-t-mind)
  says it was later "fixed" (no detail) and that keyboard-smashing and padding ("white tomato") still worked.
- None of it involved an LLM. With a judge added, the new attacks are plausible inventions ("Kowalski lock"),
  padding ("kernel AFL"), real terms from another category ("deadlock"), prompt injection, and planted evidence
  (a GitHub repo named after an invented answer, which a search-grounded judge would find).

## Nullion's matcher is exposed to the James method today (VERIFIED)

Every approved category (222), the game's own matcher (`set.check`), 1,321 first names (`/usr/share/dict/propernames`
plus Earl, Marl, Sonos, Bonos and the bearblog probes) and 2,000 random dictionary words. Rejected guesses cost
nothing within the timer (`src/game/game.ts`, `rejected.push`), so a loop of names is free.

| Probe | Distinct guesses that land somewhere by typo correction | Corrected hits | At Race condition or deeper |
|---|---|---|---|
| 1,321 first names | 316 | 594 | 417 (70%), 5 of them Bit Flips |
| 2,000 dictionary words | 255 | 413 | 276 (67%) |

Examples: "cares" lands on Ceres, ares, Ares Galaxy and Teledyne CARIS; "bates" on Batel, bytes and Bats; "sonos" on
Somos sequence and SunOS; "deadlock" on shared lock (through its alias "read lock"). The correction is shown and
waits for Enter, which reveals the answer.

Two deterministic fixes, measured:
- **Never typo-correct a guess that is itself a dictionary word or a first name.** It blocks every probe above by
  construction. Cost: of 39,304 simulated one-edit typos of one-word canonical names (5+ letters), 1.4% are
  themselves a word or name ("sprint" for sprintz, "chronic" for chronix); those players retype, at no cost. It does
  not stop name-like non-words ("baris", "malas").
- **No correction onto deep tiers, or no reveal:** "check your spelling" instead of the name for Race condition and
  deeper (krillion's own idea). It covers the 67 to 70% of hits above at those tiers, including non-words. Cost: an
  honest typo of a deep answer needs retyping.

## What other projects use for the open world

| Approach | Who | Weakness |
|---|---|---|
| Fixed list | krillion, Sporcle | Rejects anything unlisted |
| Large knowledge base | Algillion (Wikidata); a Stadt Land Fluss app with "2,355,712 known terms" ([App Store](https://apps.apple.com/us/app/id890869197)) | Same, just larger |
| LLM judge from memory | hanzpo clone (Jev), dylanydai clone, Algillion `ai:` keys | Blind after its training cutoff; inconsistent |
| LLM judge with web search | DeepMind's SAFE ([paper](https://arxiv.org/abs/2403.18802v3)): 72% agreement with crowd raters, about 20x cheaper | Per-search cost (Gemini grounding lists $14 per 1,000 after a free quota, [pricing](https://ai.google.dev/gemini-api/docs/pricing), UNVERIFIED on the page itself); accepts evidence for a nearby name ([Lazy Grounding](https://arxiv.org/html/2608.30303v1)); anyone can create evidence |
| Player voting | Scattergories rules; ScatterBuddies, which reuses past games' votes as "auto-judgement" ([App Store](https://apps.apple.com/us/app/-/id588180735)) | Needs other players |
| Existence check | Defences against hallucinated package names ([Socket](https://socket.dev/blog/slopsquatting-targets-across-frontier-llms)) | "Absence from a package registry does not always mean that an import is hallucinated" |

The common pattern: deterministic matching first, a judge only for what is left.

## Measurements (VERIFIED, one run each, 2026-12-05)

**Probe set.** 7 approved categories (lock, memory allocator, sorting algorithm, PRNG, text editor, web browser,
fuzzer): about 320 real answers I suspected were missing (from memory; 2026 names from web searches), plus invented,
padded, first-name, keyboard-smash and wrong-category guesses. The bank had 85% of the real ones; 47 were missing
(lockref, glidesort, Servo, OSS-Fuzz, …: candidates for the Inbox, not yet sent).

**Corpus evidence** (`~/nullion-corpora`: Wikipedia titles, SO tags, Debian, Homebrew, Repology, GitHub names,
Wikidata labels, dblp and arXiv titles; not the kernel or macOS corpora):

| Kind | Exists in any source | Exists near the category's noun |
|---|---|---|
| Real, missing from the bank (47) | 80% | 53% |
| Invented (42) | 11% | 0% |
| Padded (26) | 23% | 3% |
| Keyboard smash (20) | 5% | 0% |
| First names (25) | 100% | 76% |
| Wrong category (34) | 100% | 85% |

A Bloom filter over all of it would be 2.7 MB for the 2.25M package/tag/label strings plus 23 MB for Wikipedia's
19.4M titles (at 1%). It would reject 20% of real answers, so it is not used as a gate.

**Model judge without search** (Haiku and Sonnet, batched per category, scope note not given):

| Kind | Haiku accepted | Sonnet accepted |
|---|---|---|
| Real, pre-cutoff (50) | 46 | 48 |
| Real, 2026 launches (12) | 3 | 6 (the rest "unknown") |
| Invented (42) | 2 | 0 (mostly "unknown") |
| Padded (26) | 5 | 3 |
| First names, smashes | 0 | 0 |
| Wrong category (34) | 2 | 1 ("padlock": needs the scope note) |

Both accepted ERESOURCE, pushlock, lockref, OSSpinLock, FastMalloc and magazine allocator, none of which any corpus
had. "Unknown" mixes fresh real names with inventions; a web search separates them (Jatter, CosmFuzz found;
Hammerfuzz, "Kowalski lock" not). Not tested: prompt injection, planted evidence, the scope note.

## The junk barrier: deterministic, text-only, before the model

Pure functions in `src/core`, so the client (to save round trips) and the server (the real barrier: a client can be
bypassed) run the same code. Failing any step means "batch tonight", not "rejected for good".

| Step | Catches | Cost to real answers | Evidence |
|---|---|---|---|
| Matcher fixes (above) | Names and words typo-corrected onto real answers | 1.4% of honest typos retyped | VERIFIED |
| Shape: length, characters, token count, no sentences | Prompt injection, essays | None expected | INFERRED, limits not set |
| Given-name stoplist | James, Earl, Marl | Real answers named like people are in the bank first | INFERRED |
| Answer in another category's bank | 32 of 34 wrong-category guesses, 15 of 25 names | 3 of 47 real misses (6%) | VERIFIED |
| Smash test: char trigram model, threshold per category (1st percentile of its own answers), tokens of 5+ letters without digits | About 94% of 5+ letter smashes at a typical category; 19% in x86-instruction, whose answers look like smashes | 0.39% of 10,669 held-out bank names | VERIFIED (trained on corpus tokens, never the bank; 53,771 names and aliases tested) |
| Four-letter tokens must be in the corpus vocabulary | 95% of four-letter smashes | 27% of real four-letter answers | VERIFIED |
| Multi-word guesses need the phrase somewhere (Wikipedia title, dblp/arXiv title) | 394 of 400 "random word + real head" fakes | 30% of real multi-word names (biased low: the bank was harvested from these sources) | VERIFIED |
| Server verdict cache | Each distinct string judged once; bounds three-letter guesses (17,576 possible per category; 70% of random three-letter strings exist in the corpora, so no text rule works there) | None | INFERRED |
| Per-device and global budgets | Loops and scripts | Overflow waits for the batch | INFERRED |

Not usable as a block: **padding** (a known answer plus or minus a token). 33.5% of real multi-token bank names are
another same-category name plus one token ("Neo Geo CD"), so it can only be a signal.

Pronounceable nonsense ("blorf", "fffox") gets through every text rule; it needs the judge.

## Junk benchmark (VERIFIED, 2026-12-05)

`scripts/research/junk-probe/` (README there) reruns all of the above as one benchmark; the report for the day is
`design/junk-probe/2026-12-05.md`. Must-pass sets: 4,000 held-out bank names (thresholds from the other 80%), 1,328
real misses triaged into an Inbox (`design/misses/`, the only labelled real-world strings we have) and the 53 probe
answers. Junk: one generator per strategy, every approved category.

| | All checks | All but the phrase check |
|---|---|---|
| Held-out bank names sent to the batch | 16.2% | 4.9% |
| Triaged real misses sent to the batch | 18.2% | 10.8% |
| Honest wrong guesses kept off the model | 38.0% | 27.6% |
| Word + category noun ("tundra lock") kept off | 94.4% | 1.2% |
| Recombined real parts kept off | 56.1% | 8.4% |
| Hand-written inventions kept off | 71.4% | 11.9% |
| Smashes (5+ letters), answers from another category, puffery, prompt injection | 85 to 100% | same |
| Plain dictionary words kept off | 5.6% | same |
| Pronounceable nonsense kept off | 21.6% | same |

- **The phrase check is the trade-off.** It is the only check against invented multi-word names, and it sends 8 to
  12% of real answers to the batch.
- **Most of the triaged real misses' remaining cost is "answer elsewhere" (5.6%):** real overlaps such as MD4 in both
  hash-function categories.
- **Plain words reach the judge.** A candidate "dictionary word missing from the corpora" check costs 0.1% of real
  answers, but it only catches obscure words: common ones (banana) are in the corpora. They are cheap for the judge
  and bounded by the cache.
- **Circular rows:** first names and puffery are caught by the lists that generated them (README).

Session ideas, from the same run:
- **Near-repeat probing** (a guess with 2+ earlier unknown guesses within edit distance 2 on the same prompt): 1.1% of
  honest guesses sent to the batch (sessions of 12 triaged guesses, 15% typed with a typo first), 59% of
  krillion-style chains (earl, marl, merle…; the first two of each get through). This is the check that covers
  name-like non-words.
- **Same string on two prompts of one day:** 0.32% of answers are also answers to another prompt that day (70
  scheduled days), so batching a repeat costs almost nothing and a universal probe reaches the model once a day.
- **Per-prompt budget:** no basis for a number. The only human playtest had 17 unknown guesses on one prompt.

The matcher probe (`matcher-probe.test.ts`, opt-in) reproduces the James numbers above: 316 first names land by
typo correction, 417 hits at Race condition or deeper, 5 Bit Flips.

## Open

- An attack test of the judge: prompt injection, padding variants, invented names with planted repos, the scope note
  (owner left open 2026-12-05).
- The matcher fixes above (owner left open 2026-12-05).
- The 47 missing real answers to the Inboxes through `misses.py` (owner left open 2026-12-05).
- Whether the phrase check is worth its cost (above).
