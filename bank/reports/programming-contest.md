# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: programming contest, online judge, competitive programming, programming competition.

## programming-contest

34 candidates; 20 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Codeforces | 0 | 2 | 38 | 0.80 | npe | counts | off-by-one | — |
| ICPC | 0 | 5 | 18 | 0.80 | npe | counts | off-by-one | — |
| Multi-Agent Programming Contest | 0 | 53 | 11 | 0.80 | bitflip | pin | heisenbug | — |
| IOI ⚠ counts said leak | 0 | 0 | 11 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| ICFP Programming Contest | 0 | 2 | 0 | 0.40 | race | judge | race | — |
| LeetCode | 0 | 0 | 7 | 0.33 | off-by-one | judge | off-by-one | — |
| UVa Online Judge | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Google Code Jam | 0 | 0 | 3 | 0.22 | npe | judge | npe | — |
| HackerRank | 0 | 0 | 2 | 0.18 | off-by-one | judge | off-by-one | — |
| SPOJ | 0 | 0 | 1 | 0.11 | npe | judge | npe | — |
| Topcoder | 0 | 0 | 1 | 0.11 | npe | judge | npe | — |
| Halite AI Programming Competition | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| IOCCC | 0 | 0 | 1 | 0.11 | womm | pin | leak | — |
| IEEEXtreme | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| Hash Code | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| Advent of Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CodeChef ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Codewars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CodinGame ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HackerEarth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Project Euler ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Topcoder Open ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Underhanded C Contest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meta Hacker Cup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kaggle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Russian AI Cup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PC² ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Obfuscated Perl Contest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AI Challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zero Robotics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TechGig ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IEEEmadC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Java 4K Game Programming Contest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Js13kGames ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): IOI (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## programming-contest
_Name a programming contest or online judge (not a national or regional olympiad)_

Works on my machine:
- [ ] Project Euler
- [ ] SPOJ
- [ ] IOCCC
- [ ] International Obfuscated C Code Contest
- [ ] UVa Online Judge
- [ ] other: 

Bit Flip:
- [ ] Underhanded C Contest
- [ ] ICFP Programming Contest
- [ ] Multi-Agent Programming Contest
- [ ] Obfuscated Perl Contest
- [ ] Zero Robotics
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 20 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 18 |
| aliases | done | 7 |
| recall | failed | 97 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Russian AI Cup (Russia-based national/regional contest, though source lists it; the prompt excludes national/regional events.).

## Pipeline report

Generated 2026-12-03 00:37 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Multi-Agent Programming Contest; IOCCC): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 32, pass B kept 34 of 198 harvested lines |
| obvious coverage | PASS | 14/14 obvious answers accepted |
| head recall | PASS | head 10/11 well-known probe answers playable (91%, bar 80% for claude-sonnet-5-5); all depths 27/66 (41%); 38 Inbox-only, 1 added to the Inbox; misses: EGOI, ICPC World Finals, Universal Cup, Challenge24, IPSC, Bubble Cup, Kick Start, Microsoft Imagine Cup, Yandex Cup, CodeTON, Codeforces Global Round, Kattis ... (design/recall/programming-contest-probe.md) |
| link coverage | PASS | 31/33 answers have an article (31 found now) (94%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | WARN | 33 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 6 | 6 |
| Race condition | 9 | 9 |
| Heisenbug | 4 | 4 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 98.

Source gaps (report only, adopting a source is the owner's call): 40 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/programming-contest.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Multi-Agent Programming Contest**: A real, long-running academic contest (since 2005, Clausthal) where teams program cooperating agents, and almost no one would think to type it.
- **Works on my machine: IOCCC** (joke): Players type it to flaunt the famous obfuscated-C in-joke, with its unreadable winners like the flight simulator and the Best Abuse of the Rules prize, rather than a standard judge like Codeforces.

Contenders:

- Bit Flip: Zero Robotics: A real programming contest where teams code satellites on the ISS SPHERES platform, which almost nobody would name.
- Bit Flip: Obfuscated Perl Contest: A real contest run by The Perl Journal that is rarely recalled, even by people who know IOCCC.
- Bit Flip: ICFP Programming Contest: A real annual 72-hour contest known mainly to functional-programming circles, so few would type it, though it is more recognised than the other options.
- Works on my machine: Underhanded C Contest: Security-minded programmers cite it as the contest for hiding malicious bugs in innocent-looking C, but it is likely too niche for most players to bring up.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## programming-contest
_Name a programming contest or online judge (not a national or regional olympiad)_

Works on my machine:
- [ ] Project Euler
- [ ] SPOJ
- [ ] IOCCC
- [ ] International Obfuscated C Code Contest
- [ ] UVa Online Judge
- [ ] other: 

Bit Flip:
- [ ] Underhanded C Contest
- [ ] ICFP Programming Contest
- [ ] Multi-Agent Programming Contest
- [ ] Obfuscated Perl Contest
- [ ] Zero Robotics
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 20 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 18 |
| aliases | done | 7 |
| recall | done | 16 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:16 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (81): Kick Start, Microsoft Imagine Cup, Bubble Cup, Challenge24, Kattis, Timus, DMOJ, CSES Problem Set, E-Olymp, Aizu Online Judge, Luogu, LightOJ, oj.uz, Exercism, Codility, CodeSignal, CodeAbbey, Rosalind, AtCoder Heuristic Contest, Topcoder Marathon Match, Battlecode, Al Zimmermann's Programming Contests, Code Golf Stack Exchange, Anarchy Golf, The Weekly Challenge, Everybody Codes, DOMjudge, Codeforces Polygon, ejudge, Mooshak, BOCA Online Contest Administrator, HUSTOJ, SIO2, Virtual Judge, Deadline24, EGOI, ACM-ICPC Live Archive, HDU Online Judge, Library Checker, beecrowd, CheckiO, code.golf, Petrozavodsk Winter Camp, VK Cup, LibreOJ, Coderbyte, Universal Cup, Code Jam to I/O for Women, TCS CodeVita, CodeTON, Baekjoon Online Judge, Toph, UOJ, CS Academy, Caribbean Online Judge, SIGMOD Programming Contest, Underhanded Solidity Contest, QDUOJ, Judgels, Hydro OJ, Java 4K Game Programming Contest, Js13kGames, Google APAC Test, A2 Online Judge, AcDream, CloudCoder, CodeEval, CodeHunt, CodingBat, Google Code-in, Internet Problem Solving Contest, Jutge.org, Lydsy OJ, Optil.io, Peking University Judge Online, The AI Games, URI Online Judge, Adjule Online Judge, BOSS, CDOJ, Teddy Online Judge.
- Folded into an existing answer as an alias (1): ICPC World Finals -> ICPC.
- Rejected to design/inbox-rejected/programming-contest.md: 18.
- Left for you in the Inbox: 24 (20 unsure, 4 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:20 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): https://www.teddyonlinejudge.net/ (A bare URL, not the name; the judge is Teddy Online Judge, which would be the proper entry name. As written it is a spelling variant/prose fragment of that name.))

- Accepted into their suggested tiers as (auto), no source names them (30): Yandex Algorithm, Russian Code Cup, ACES Coders, HDU OJ, Petrozavodsk Training Camp, Codeforces Gym, CodeFights, Google Highly Open Participation Contest, BNU OJ, NTHU Online Judge, NTU Judge, FZU Online Judge, HOJ, HUST Online Judge, MIPT Judge, Petrozavodsk State University Judge, TOJ, UESTC Online Judge, COJ, Tsinghua DSA Online Judge, IARCS Online Programming Contest, WCIPEG, AZSPCS, BNU Online Judge, Lydsy Online Judge, A2OJ, Adjule, ICPC Live Archive, Qualified, RACSO Juez.
- Folded into an existing answer as an alias (2): Timus Online Judge -> Timus, TopCoder Data Science -> Topcoder.
- Rejected to design/inbox-rejected/programming-contest.md: 6.
- Left for you in the Inbox: 23 (18 unsure, 5 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 5/7; flagged (stayed in the Inbox): AC 2333 (Found only as a string on an arXiv page; it is a single problem/instance or reference, not a recognized contest or judge.); American Computer Science League (ACSL is a primarily North American (US-based) contest for schools, a national/regional-style competition rather than a worldwide one; existence is fine but it is not clearly international. Tier 'Race condition' would be plausible if accepted.))

- Accepted into their suggested tiers as (auto), no source names them (5): Generative Design in Minecraft, Gomocup, Gridwars, Imagine Cup, Master the Mainframe Contest.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/programming-contest.md: 0.
- Left for you in the Inbox: 23 (18 unsure, 5 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:49 UTC (Sonnet; its 11 unsure to Opus, which answered 11; precision check 7/10, second sample 0/1; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Edufyme (Listed on the Haskell wiki Online judge page, but I cannot confirm that it is a judge or contest of worldwide scope; treat as unverified.); Cobalt (The source is a SourceForge project URL, and I cannot verify it as a contest judge; the bare name 'Cobalt' is ambiguous with the Wikipedia element or language article, so it is not a clear judge name.); Game Off (Listed in Wikipedia's Programming contests category, but it is GitHub's game jam, a hackathon-style event judged by panel/community, not automatically scored; out of scope.); TunedIT (TunedIT was a machine-learning research platform with data-mining challenges (it hosted e.g. Knowledge Discovery challenges), not a programming contest or online judge for solving programming problems. The evidence line is only a URL citation in an arXiv paper, which shows it exists but not that it belongs. Not a clear fit for the scope.))

- Accepted into their suggested tiers as (auto), no source names them (7): GeeksforGeeks, Sphere Engine, DrivenData, Python Challenge, moodle-local_onlinejudge, NOJ, CrowdANALYTIX.
- Folded into an existing answer as an alias (1): https://www.teddyonlinejudge.net/ -> Teddy Online Judge.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-contest.md: 4.
- Left for you in the Inbox: 11 (6 unsure, 0 proposed aliases, 5 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:49 UTC (Sonnet; its 19 unsure to Opus, which answered 19; precision check 6/10, second sample 5/10; below 90%: every accepted line reviewed (41 more, 8 more flagged); flagged (stayed in the Inbox): Game Off (GitHub Game Off is a game jam (making games), not a contest with automatically judged or ranked programming problems; listed in the Wikipedia category but out of scope under the scope spec. Tier Race condition is too shallow anyway.); Intel Threading Challenge (Intel ran a parallel programming contest of this name (Threading Challenge, ~2009-2010), but I am unsure of its existence and international scope; no source evidence.); Codabench (Real open-source platform for benchmarks and ML challenges (successor of CodaLab), but it hosts data-science competitions rather than programming contests or online judges; a stretch of the Kaggle-style scope. Not confident it fits.); SAT Competition (Real annual solver competition, but it ranks SAT solvers, not people solving programming problems; not a programming contest or online judge under the scope.); SMT-COMP (Competition for SMT solvers, not for people solving programming problems; it is a solver benchmark, so out of scope.); NeetCode (Learning and course site with curated LeetCode lists; not a judge or contest itself.); InterviewBit (Interview prep and course platform; the harvested source line reads 'None', so it shows nothing. Not a scored contest or judge.); AC 2333 (Source line is only an arXiv paper listing; not a known contest or judge, likely a paper reference or fragment. Unsure it exists.); Battlesnake (Programming game where bots compete, but not a problem-solving contest or online judge; scored by game play, not solving problems. Out of scope.); Advent of TypeScript (Not sure it exists as a distinct, established contest; it is a Type Challenges-style spin-off of Advent of Code. Memory-only, no source.); AlgoExpert (A paid interview-prep course site with no scored contests or judge; closer to a course than a contest or judge.); DataLemur (SQL interview practice site with no contests or ranking, so it is a practice site only. It is weak against the scope, which covers practice platforms like HackerRank, so it could count, but I am unsure and lean false.); EvalAI (EvalAI is an open-source platform for hosting AI/ML challenge leaderboards, closer to a Kaggle-like evaluation platform than a programming contest or judge; the source line reads 'None', so it shows nothing. Not clearly in scope.); Hanukkah of Data (A yearly data puzzle event (SQL/data-analysis puzzles) by Hanukkah of Data authors; closer to a puzzle series without a ranking or judge, and the source line reads 'None'. Not clearly a programming contest or judge.); SV-COMP (SV-COMP is a software verification tool competition, not a contest where people solve programming problems; tools compete, not programmers.); SyGuS-Comp (SyGuS-Comp is a competition of program synthesizer solvers, not a programming contest for people or an online judge.); CSG (Vjudge lists 'CSG' as an OJ source, but the name is an ambiguous abbreviation; Wikipedia page is only a disambiguation (CSG is not a known named judge). Not confidently a distinct named judge.))

- Accepted into their suggested tiers as (auto), no source names them (44): AIIDE StarCraft AI Competition, AIcrowd, AcWing, BFE.dev, Botzone, CSSBattle, Catalysts Coding Contest, CodaLab, CodeChef SnackDown, Edabit, HDLBits, KDD Cup, Lux AI Challenge, Microsoft Q# Coding Contest, MiniZinc Challenge, NowCoder, Open Cup, PACE Challenge, Programmers, QOJ, Reply Code Challenge, StrataScratch, Tianchi, TopCoder Collegiate Challenge, Vijos, VimGolf, Yandex Cup, Yandex.Contest, yukicoder, 51Nod, ACMP, BZOJ, EIJudge, HihoCoder, Kilonova, OpenJudge, SGU, Szkopuł, TLX, UVALive, UniversalOJ, VNOJ, Yosupo, Z-Trening.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-contest.md: 2.
- Left for you in the Inbox: 25 (20 unsure, 0 proposed aliases, 5 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): SPOJ (Polish) -> SPOJ.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-contest.md: 20.
- Left for you in the Inbox: 4 (0 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
