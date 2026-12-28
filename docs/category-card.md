# Category cards and the alignment check (draft spec, 2026-12-08)

Owner, 2026-12-07: "what is truly beneath all of this is that we have no formal method of defining a category." This
doc proposes a small formal definition (the **card**), a pipeline stage that checks the card against the text the
player sees (**align**), a pass over the live bank, and the gates. Background research:
`docs/research/category-definition.md`. Index of the failures this answers: GitHub #12.

**Status, 2026-12-21.** Built: `align.py`, the four scripts that apply its findings (`align-gaps.py`, `align-forms.py`,
`align-misaligned.py`, `align-hybrids.py`), `## Rulings` and `subtitle:` lines on some scopes. Not built: the N/S
clauses, the boundary examples, align as a step before approval, and every gate below except the giveaway test.

## The principle: the text the player sees is the contract

Today the hidden scope is the contract and the prompt approximates it. A model writes the scope in an ontologist's
register (problem vs algorithm, format vs algorithm, mechanism vs protocol, brand vs codename), and every later
stage enforces lines the player never saw. Measured (2026-12-07): 346 names the pipeline itself rated as obvious
answers were later rejected on scope grounds, and 323 of them are rejected in play (Proof of Work, PNG, ZIP, Valgrind,
Kali Linux, Minimum spanning tree).

So the rule is: **an out-rule that a fair player can't infer from prompt + subtitle is a bug.** It is fixed by
saying it in the subtitle, or by widening the card. Silently enforcing it is not an option.

Not the goal: removing fuzziness. Borderline items stay borderline for people and models alike (research §3, §7).
The card's job is that a decision, once made, **stays made** and every stage reads it, and that we can **measure**
where a definition is weak.

## The card: `scripts/bank/scopes/<id>.md`, extended (kept small)

The scope spec already exists for every category (Sub-kinds / Main sources / In / Out / Examples). The card keeps
that file and adds four things. **Only the first three are mandatory**; the optional sections are written only
where the align check finds a gap. An illustration (not applied to the bank; the consensus-protocol lines echo the
spike below):

```md
# Scope: Name a consensus protocol
id: consensus-protocol · by: claude (draft: the owner may veto any line)
subtitle: A named protocol for agreeing on a value, including blockchain ones like proof of stake

## Clauses
- N1 a named method by which distributed parties agree on one value or log order
- N2 named as a protocol or algorithm in a paper, spec or the system that introduced it
- S1 the consensus mechanism of a major blockchain (proof of work, proof of stake, PBFT variants)

## Boundary
+ Raft [N1 N2]
+ Proof of Stake [S1]                   align 2026-12-08: both reader families named it; card widened
- Two-phase commit [N1]                 near-miss: atomic commit, not agreement on a value; subtitle must say so
- ZooKeeper [level: product]            alias of Zab? no: ZooKeeper is not only Zab (fails the one-member test)

## Rulings
- 2026-12-08 · S1 added: blockchain mechanisms count · by: align (cross-family) · owner may veto

## Levels            (optional: only when align finds level-shifted guesses)
| level   | example | policy |
| program | gzip    | alias of DEFLATE (maps to exactly one member) |
| format  | PNG     | alias of DEFLATE |
| problem | TSP     | redirect (no guess spent): "a problem; name an algorithm for it" |

## Readings          (optional: only when align finds a second reading players take)
```

What each part does:

- **`subtitle:`** the one player-facing line lives on the card, so the card and subtitle are always written and
  checked together. The game reads `bank/subtitles.json`, the source of truth since 2026-12-28
  (`ship-subtitles.py` adds a sheet's ticked ones), and shows it only when the category has no chips (`bank/chips.json`), so a card's line is a
  second copy until it takes over. The bank file's `>` line is checked against the card's clauses, so it can't drift (it has for
  proof-system).
- **Clauses** replace the prose paragraph + In + Out. Each is **N** (necessary: every member meets it) or **S**
  (sufficient: meeting it alone qualifies). A judge must name the clause that decided its verdict. That makes
  "cited OWASP and rejected anyway" a mechanical contradiction: an S clause held, so the answer is in, unless a
  ruling says otherwise. Existing Out lines become N-clause near-misses in Boundary, or Levels rows.
- **Boundary** examples, each tied to one clause: every N clause has a near-miss (`-`), every S clause a positive (`+`)
  that passes only through it. They run as tests (see Gates), so a ruling sticks.
- **Rulings**: the ledger. Every decision on an edge case, with its date, who made it (align, a judge, the owner) and
  its source. Every membership stage reads it. Owner rulings recorded today in GitHub issues (crypto: complexity
  conjectures are out) move here.
- **Levels** (optional) carry the metonymy policy decided 2026-12-07 (`docs/decisions.md`): a level-shifted guess is an
  alias when it maps to exactly one member; otherwise a redirect that costs no guess (not built yet), or a reject the
  subtitle covers.

Not proposed: OWL, ShEx or any logic encoding. The judges are LLMs reading text anyway (research §1 limits).

## The align stage (`scripts/bank/align.py`)

Built 2026-12-08 for Phase 0: `python3 -I scripts/bank/align.py <id>... | --all [--also probes.json]`, writing
`design/align/<date>/` (one JSON per category, `README.md` ranked). It takes the subtitle from `bank/subtitles.json` (or a draft sheet, `--subtitles`). Phase 0 read the probes from prompt-only readers, playtest misses, and the obvious names inbox-triage rejected; `align.py` itself only classifies: it edits nothing in
`bank/` and writes no Rulings. The routes in step 4 are applied by the scripts named in the status above. Measured on the six spike categories: 31 calls, 83k input and 41k output tokens, 44 s.

Run per category, before approval and after any card or subtitle change.

1. **Readers.** Two model families, given *only the prompt*, list 25 answers players would type; the same with
   prompt + subtitle. Add the category's real misses (`design/misses/`), its boundary examples, and level probes (for
   each sampled member: its program, format, problem, brand, platform).
2. **Matcher.** Every name goes through the game's own matcher (a node entry point like `bank:near`'s).
3. **Judges**, on every name the bank does not accept:
   - **J_text** (Haiku, prompt + subtitle only), twice;
   - **J_card** (Haiku, the card), twice, citing a clause;
   - **a second family on the player's view** (Jev, cheap and API-based; Gemini only for readers, see the cost section).
4. **Classify and route:**

| Class | Meaning | Route |
|---|---|---|
| **gap** | the card says in, the bank rejects it | Card-in twice plus a cross-family text-in: added as an `(auto)` tier line, scored by `score.py` like any harvest. A name form of an existing line (Halstead complexity vs Halstead complexity measures) goes to the alias pass instead. |
| **misaligned** | the player's text says in, the card says out | **Blocks the gate.** If readers named it unprompted, or a real player missed it, the default is to widen the card (a ruling by align). Otherwise a model rewrites the subtitle, and align runs again. |
| **excluded** | both say out | Fine, but the **exclusion cost** is reported: how many reader families named it unprompted, plus real misses. A high-cost exclusion (both families named it) gets the Levels test: an alias if it maps to one member, otherwise it must be in the subtitle. |
| **split** | a judge flips between its own calls, or the families disagree | A stronger judge decides with the card (Sonnet in `align.py`, then Opus in the applying scripts). The decision is written to Rulings, so no later stage decides it again. |

5. **Report** to `design/align/<date>/` (one JSON per category, one `README.md`), and one digest for the owner listing only the rulings align made, to
   veto blatant errors. The owner is not asked to judge items (owner, 2026-12-07: "I do not want my biases and reads
   to skew the game").

## The pass over the live bank

- **Phase 0, read-only, done 2026-12-08** (no bank edits): align's steps 1–3 over every approved category, on today's
  scope specs as a stand-in card. Output: per category the gap / misaligned / excluded / split counts and the
  exclusion cost. This ranks the bank by how badly each definition fits its prompt, and measures the whole problem
  before any rewrite.
- **Phase 1, when the bank is free:** convert scope specs to cards, worst-ranked first. Sonnet drafts the clauses and
  boundary examples from the spec, the vet notes and the 346 contradictions, and align then validates the draft.
  Owner rulings already made go in as Rulings.
- **Phase 2:** every membership stage reads the card: filter, triage, inbox-triage, the precision check, sweeps and
  the vet. Their prompts get the clauses, the rulings and the boundary examples. Each judge returns the clause that
  decided it. Tripwires go to the align digest, never to a silent reject:
  - a name the pipeline rated obvious and a later stage rejects on scope;
  - a rejection whose reason cites a source that lists the item;
  - an "unsure" rejection;
  - a name accepted in a sibling category this card plausibly covers.

## Gates (proposed; only the giveaway test exists)

| Gate | Where | Blocks |
|---|---|---|
| Card grammar: N/S clauses, a near-miss per N, a positive per S, a `subtitle:` | `npm test` (a data test, like `bank.test.ts`) | any commit with a malformed card |
| Boundary examples: every `+` accepted and every `-` rejected by the game's matcher | `npm test` | a bank edit that breaks a settled ruling |
| Subtitle has no giveaway: it names no answer deeper than Null pointer exception | `npm test` (built: `src/data/bank.test.ts`) | a subtitle that names an answer |
| Align: zero **misaligned**; card self-agreement ≥ 0.9 on the boundary set | `build.py` approve step | approving or re-approving a category |
| Stage consistency: a membership stage run on the boundary set contradicts none of it | align, after any change to a stage's prompt | merging a prompt change to that stage |

Live categories are not pulled while they fail. Phase 0 ranks them, and they are fixed in that order. New approvals
would pass the gate from the start.

## Spike (2026-12-08): six categories

Scratchpad: `/private/tmp/claude-501/s/380635049907/scratchpad/align/` (`readers.py`, `judges.py`, `judged.json`).
The categories were consensus-protocol, cryptographic-hardness-assumption, debugger, lossless-compression-algorithm,
software-metric and web-attack. The subtitles came from the subtitle drafts (`design/subtitles/review-2026-12-07.md`).

Readers: Haiku and Gemini (agy, `gemini-4-hydrogen-low`). They produced 241 names; the matcher turned away 101.

**Classes** (checked):

| Class | Count | Examples |
|---|---|---|
| gap | 5 | Halstead complexity (a name form: the line is "Halstead complexity measures"), change failure rate (a DORA metric the card names), bugs per KLOC, JPEG XL lossless (only in the Inbox), OllyDebugger |
| misaligned | 10 | Proof of Stake, PoS, Delegated PoS, Proof of Authority (the subtitle rules out only PoW and 2PC); lattice problems and collision resistance (crypto); cookie theft (web attack); node inspect (debugger); bug count (software metric) |
| excluded | 53 | gzip, PNG, Phishing, DDoS, MITM, strace, Ghidra, Visual Studio, P vs NP |
| split | 33 | Byzantine fault tolerance, Valgrind, Chrome DevTools, the IDE debuggers, latency, knapsack problem |

**High exclusion cost:** both reader families named Proof of Work, Two-Phase Commit, gzip, zip, Phishing, DDoS,
Brute force, Ransomware, Buffer overflow, strace, Ghidra and Chrome DevTools unprompted. Each is a first thought that
the category forbids. Under the Levels rule, gzip → DEFLATE would become an alias.

**Stability** (checked: the same judge on the same input, twice):
- J_text agreed with itself on 85 of 101 items (84%);
- J_card agreed with itself on 95 of 101 (94%).

So the written definition made the judge more consistent. That's one model and 101 items: a signal, not a result.

**Cross-family agreement** on the player's view: Haiku–Gemini 80%, Haiku–Jev 75%, Gemini–Jev 74%.

**Model diversity helps readers more than judges:**
- 44 of the rejected names came from Haiku alone, and 35 from Gemini alone.
- Each family found gaps and misalignments the other missed. Gemini alone found Halstead complexity, DPoS, PoA,
  collision resistance and cookie theft. Haiku alone found bugs per KLOC, JPEG XL lossless, lattice problems and
  OllyDebugger.
- Gemini also fuzzes the loose readings (memory usage, CPU usage, console.log, rubber duck), which is exactly what
  probes a subtitle's edges.

## Phase 0 results (2026-12-08, `design/align/2026-12-08/README.md`)

All 222 approved categories, 1,148 calls, 3.09M input and 1.31M output tokens. Gemini, batched six categories a call,
didn't move its weekly quota (67% before and after).

Totals: **391 gap, 132 misaligned, 1,099 excluded (161 of them named by both reader families unprompted), 1,037 split.**

- **Misaligned is mostly about level, as before.** The card is at one level and the player names another, while the
  subtitle is silent on it. Top categories: microprocessor 13, linux-kernel-thread 9, linux-boot-parameter 7,
  video-game-console-1990s 6. Examples:
  - **instance vs. family:** `kswapd0` for kswapd;
  - **value vs. key:** `console=ttyS0` for `console=`;
  - **SKU vs. model:** Intel Core i7-7700K;
  - **marketing name vs. chip:** Apple M1;
  - **a date rule:** "first released in any market", so the Genesis (Japan 1988) and Game Boy (1989) are not 1990s
    consoles.

  The one-member alias rule (`docs/decisions.md`) settles the first two outright.
- **Gaps are mostly real.** In a sample of 30 I read, about 14 were missing answers and about 8 were name forms of an
  existing line (OSPF routing, TCP Vegas spelled "Vegas TCP", MRU eviction). About 4 were junk:
  - the prompt's own noun ("Bootloader");
  - joined names ("Dennis Ritchie / Ken Thompson");
  - garbage ("Alan Turing gay").

  The missing answers included RTX 3090, Radeon 7900 XTX, PRTG, Mantine, CONFIG_SECCOMP, OKLCH and Skip Ellis.
- **Reader diversity holds at scale.** Of the 391 gaps, 200 came from Haiku alone, 109 from Gemini alone and 47 from
  both.
- **High-cost exclusions are the definition choices most at odds with natural reading.** Examples: Pentium
  (microprocessor: "a brand"), npm (build tool), Express (web server), IEEE 754 (floating-point format), Ed25519
  (elliptic curve), Prettier (static analysis tool).
- **Judge noise to filter before Phase 1:**
  - J_text sometimes accepts the prompt's own noun ("fuzzer" for "Name a fuzzer"). A deterministic rule should
    reject the category noun and joined names before any judge sees them.
  - Split (1,037) is the biggest class. Most of it is one J_text flip or borderline, so Phase 1 needs the
    stronger-judge pass before splits become rulings.

## Full run after the panel settled (2026-12-08, `design/align/2026-12-08-full/README.md`)

The same probes as Phase 0, judged by the settled `align.py` (the panel loop is in `design/align/panel.md`): 1,429
calls, 3.52M input and 1.29M output tokens.

| Class | Phase 0 | Full run |
|---|---|---|
| gap | 391 | 196 |
| form | n/a | 263 |
| misaligned | 132 | 164 |
| excluded (both readers named it) | 1,099 (161) | 1,384 (191) |
| split | 1,037 | 611 |
| junk | n/a | 41 |

- **The biggest finding is name forms.** 263 names players type are another wording of an answer the bank already has,
  where Phase 0 had called them missing answers. Examples: Therac for Therac-25, "the 2038 problem", "2-phase
  locking", `loglevel=7` for `loglevel`, Android 14 for Android, CONFIG_SECURITY_SELINUX for SELinux.
  - A read sample of 25 was about 23 right (Vive Cosmos → HTC Vive was wrong).
  - The top categories are linux-kernel-config-option 18, software-failure 17, it-outage 13 and graphics-card 13.
  - This is #5 at bank scale: it is the matcher and alias pass's job, not the definition's.
- **About half of misaligned is level** (81 of 164 cite a level word). Examples:
  - **invocation for program:** `ls -l`, `rm -rf`, `chmod 777`;
  - **variant for format:** ASTC 4x4, `VK_FORMAT_BC1_*`;
  - **SKU for chip:** Intel Core i7-7700K;
  - **instance for thread:** `kswapd0`;
  - **shape for method:** AABB and OBB for collision detection.

  The one-member alias rule settles the first four. The rest are scope choices the subtitle doesn't state, for
  example general search algorithms (BFS, DFS) in game AI.
- **Gaps are now mostly true missing answers.** Top categories: win32-api-function, language-feature and
  frontend-ui-library 7 each, timekeeping-bug and hispanic-latino-computing-pioneer 6.

## Phase 1, step 1: missing aliases (2026-12-08)

`scripts/bank/align-forms.py` turned the full run's 263 form rows into **181 aliases** across 79 categories (owner,
2026-12-08: "(1) yes"). Each was checked by Sonnet ("same entry, or a level-shifted form pointing only to it", the
metonymy rule) and by the alias pass's mechanical checks. 82 were dropped, each with its reason, in
`design/aliases/align-forms-2026-12-08-full.md`. Examples of drops:
- TSO: ambiguous between x86-TSO and SPARC TSO;
- "British Airways": the company had several incidents;
- "for loop" → Loop: a sibling;
- single common words such as Canary and Radix.

Done-check: the game's matcher accepts all 181 exactly. `bank:near` was rerun.

## Phase 1, step 3: exclusions test the property (owner, 2026-12-09: "yes")

Step 3 also rewrites every scope clause that excludes a sibling category by its label (26 approved scopes have a
not/excluding/except clause) so it tests the property instead. "Not static site generators" let the cms harvest skip
Publii, which its maker calls a desktop CMS and an offline website builder, because the bank holds it as a static site
generator (GitHub #9). The rewrite reads "generators that are not themselves a CMS or site builder", with Publii as an
in example beside Hugo as an out. align's two outside reader families decide the hybrids; the owner sees only the
veto digest.

## Cost and model choice (checked 2026-12-08)

| Call | Input tokens | Notes |
|---|---|---|
| Lean Claude (`llm.claude_text`), one-word reply | 1,828 | No CLAUDE.md, no tools: the lean flags work. Every scripted Claude call goes through `llm.py`, except `discover-authorities.py`, which builds its own command with the same lean flags plus WebSearch. |
| agy from an empty folder | 11,919 | agy's own agent prompt, before any of ours |
| agy from the repo (how `llm.py` ran it before the fix below) | 14,930 | +3,011: `AGENTS.md` is a symlink to `CLAUDE.md`, so every Gemini call also reads the project instructions |
| Jev (TypeSafe API) | n/a | $0.042 per million input tokens (`docs/bank-names.md`); no CLI wrapper at all |

- **Spike totals:** Haiku 137k input over 30 calls; Gemini 144k over 12 calls. Gemini's weekly quota went from 69% to
  67% for about 14 calls.
- **A full Phase 0 pass** (about 222 categories) at the spike's rate is about 5.1M Haiku input tokens and, with Gemini
  as reader only (two calls per category), about 30% of a week's Gemini quota (inferred from the 2% per 14 calls).
- **So:** Gemini as a reader (its fuzzing is the value), Jev as the cross-family judge (cheap, API), and Haiku for
  J_text and J_card. Batch several categories into one agy call to spread its 12k fixed overhead.
- **Fixed 2026-12-08 (`llm.agy_text`): `llm.py`'s agy path** (now 11,948 input tokens on a one-word reply):
  - run agy from an empty directory with files pasted inline, the way the Claude lean path already works;
  - this saves 3k tokens per call (20%);
  - it also stops a text-processing call from running with repo tools and `--dangerously-skip-permissions`.
- **Lead, not measured:** every lean Claude call writes its 1.8k-token prefix to a one-hour cache
  (`cache_creation.ephemeral_1h_input_tokens`). The single test call read nothing from that cache. Whether parallel
  calls reuse the cache, and what a cache write costs against the subscription allowance, is unchecked.
- **Not tested:** Gemini with Google Search grounding as a web fuzzer (the owner's observation that Google's search AI
  finds odd readings). agy has no flag for grounding, so this needs a check of what agy exposes before any spike.
