# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: programming contest, online judge, competitive programming, programming competition.

## programming-contest

33 candidates; 17 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Codeforces | 0 | 2 | 38 | 0.80 | npe | counts | off-by-one | — |
| International Collegiate Programming Contest | 0 | 3 | 7 | 0.80 | off-by-one | judge | off-by-one | — |
| Multi-Agent Programming Contest | 0 | 53 | 11 | 0.80 | bitflip | pin | heisenbug | — |
| ICFP Programming Contest | 0 | 2 | 0 | 0.40 | race | judge | race | — |
| LeetCode | 0 | 0 | 7 | 0.40 | off-by-one | judge | off-by-one | — |
| International Olympiad in Informatics | 0 | 0 | 6 | 0.37 | off-by-one | judge | off-by-one | — |
| Google Code Jam | 0 | 0 | 3 | 0.27 | npe | judge | npe | — |
| UVa Online Judge | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| HackerRank | 0 | 0 | 2 | 0.21 | off-by-one | judge | off-by-one | — |
| Halite AI Programming Competition | 0 | 0 | 1 | 0.13 | race | judge | race | — |
| Hash Code | 0 | 0 | 1 | 0.13 | leak | judge | leak | — |
| IEEEXtreme | 0 | 0 | 1 | 0.13 | race | judge | race | — |
| International Obfuscated C Code Contest | 0 | 0 | 1 | 0.13 | womm | pin | leak | — |
| SPOJ | 0 | 0 | 1 | 0.13 | npe | judge | npe | — |
| Topcoder | 0 | 0 | 1 | 0.13 | npe | judge | npe | — |
| Core War | 0 | 0 | 1 | 0.13 | race | judge | race | — |
| Advent of Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CodeChef ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Codewars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CodinGame ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HackerEarth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IEEEmadC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaggle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Meta Hacker Cup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Obfuscated Perl Contest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PC² ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Project Euler ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Russian AI Cup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TechGig ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Topcoder Open ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Underhanded C Contest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zero Robotics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Java 4K Game Programming Contest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## Pipeline report

Generated 2026-12-02 23:51 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 11/18 well-known probe answers playable (61%, bar 75% for claude-sonnet-5-5); all depths 29/95 (31%); 49 Inbox-only, 17 added to the Inbox; misses: EGOI, Bubble Cup, Challenge24, Deadline24, Kick Start, Imagine Cup, Yandex Algorithm, Russian Code Cup, Kattis, Timus, DM**

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Multi-Agent Programming Contest; International Obfuscated C Code Contest): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 32, pass B kept 32 of 156 harvested lines |
| obvious coverage | PASS | 14/14 obvious answers accepted |
| head recall | FAIL | head 11/18 well-known probe answers playable (61%, bar 75% for claude-sonnet-5-5); all depths 29/95 (31%); 49 Inbox-only, 17 added to the Inbox; misses: EGOI, Bubble Cup, Challenge24, Deadline24, Kick Start, Imagine Cup, Yandex Algorithm, Russian Code Cup, Kattis, Timus, DMOJ, e-olymp ... (design/recall/programming-contest-probe.md): below 75%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 33 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 6 | 6 |
| Race condition | 7 | 7 |
| Heisenbug | 6 | 6 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 94.

Source gaps (report only, adopting a source is the owner's call): 68 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/programming-contest.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Multi-Agent Programming Contest**: A real academic contest running since 2005 where agent teams compete in a shared simulated scenario, and almost nobody outside agent-systems research would type it.
- **Works on my machine: International Obfuscated C Code Contest** (joke): Hackers bring up the IOCCC as the in-joke contest, famous for unreadable winning entries like flight simulators drawn in code shape, so typing it shows in-crowd humour rather than a sincere answer.

Contenders:

- Bit Flip: Zero Robotics: A real MIT-run contest where student code flies SPHERES satellites on the ISS, exotic but verifiable.
- Bit Flip: Obfuscated Perl Contest: A real contest run by The Perl Journal in the late 1990s and 2000s, now largely forgotten, so almost no one would type it.
- Bit Flip: IEEEmadC: A real IEEE student programming contest, a very obscure sibling of IEEEXtreme.
- Works on my machine: Core War: Redcode programs battle in shared memory, a deep cut from A.K. Dewdney's Scientific American column that old-school hackers cite to show lineage, but it is borderline as a contest.
- Works on my machine: Underhanded C Contest: The contest for writing innocent-looking malicious C is a beloved in-joke, but it is less universally known than the IOCCC.
- Works on my machine: ICFP Programming Contest: The annual 72-hour contest is lore among functional programmers, and typing it signals insider status, but it is niche for a wider crowd.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## programming-contest
_Name a programming contest or online judge (not a national or regional olympiad)_

Works on my machine:
- [ ] Core War
- [ ] Project Euler
- [ ] ICFP Programming Contest
- [ ] International Obfuscated C Code Contest
- [ ] Topcoder
- [ ] other: 

Bit Flip:
- [ ] Obfuscated Perl Contest
- [ ] Multi-Agent Programming Contest
- [ ] Zero Robotics
- [ ] IEEEmadC
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 16 |
| aliases | done | 7 |
| recall | failed | 101 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
