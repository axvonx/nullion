# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: byte, bit, unit of information, data size, information.

## information-unit

49 candidates; 28 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| bit | 5517 | 22232 | 19193 | 1.00 | off-by-one | counts | off-by-one | — |
| byte | 3395 | 1059 | 2029 | 1.00 | off-by-one | counts | off-by-one | — |
| word | 204 | 1100 | 7905 | 1.00 | off-by-one | counts | npe | — |
| shannon ⚠ counts said npe | 0 | 229 | 1501 | 0.70 | race | judge (override) | race | — |
| qubit ⚠ counts said npe | 0 | 163 | 1168 | 0.66 | heisenbug | judge (override) | heisenbug | — |
| nat | 6 | 4 | 129 | 0.42 | leak | counts | race | — |
| gigabit | 1 | 17 | 34 | 0.38 | leak | counts | race | — |
| gigabyte ⚠ counts said leak | 4 | 4 | 54 | 0.36 | off-by-one | judge (override) | off-by-one | — |
| megabyte ⚠ counts said leak | 9 | 2 | 43 | 0.35 | off-by-one | judge (override) | off-by-one | — |
| terabyte | 0 | 5 | 76 | 0.33 | leak | counts | npe | — |
| kilobyte ⚠ counts said leak | 6 | 2 | 34 | 0.32 | off-by-one | judge (override) | off-by-one | — |
| qudit | 0 | 5 | 59 | 0.32 | race | counts | heisenbug | — |
| nibble ⚠ counts said race | 22 | 2 | 10 | 0.31 | npe | judge (override) | npe | — |
| petabyte | 0 | 1 | 55 | 0.25 | race | counts | leak | — |
| hartley | 0 | 3 | 20 | 0.24 | race | counts | heisenbug | — |
| qutrit | 0 | 2 | 22 | 0.23 | race | counts | heisenbug | — |
| terabit | 0 | 1 | 25 | 0.21 | heisenbug | counts | race | — |
| octet ⚠ counts said heisenbug | 19 | 0 | 5 | 0.21 | leak | judge (override) | leak | — |
| megabit | 0 | 3 | 10 | 0.21 | heisenbug | counts | race | — |
| trit | 0 | 1 | 13 | 0.18 | heisenbug | counts | heisenbug | — |
| exabyte | 2 | 0 | 8 | 0.16 | race | judge | race | — |
| zettabyte | 0 | 1 | 4 | 0.12 | race | judge | race | — |
| dword ⚠ counts said heisenbug | 19 | 0 | 0 | 0.11 | leak | judge (override) | leak | — |
| kilobit | 0 | 0 | 4 | 0.08 | leak | judge | leak | — |
| qword | 4 | 0 | 0 | 0.06 | race | judge | race | — |
| longword | 2 | 0 | 0 | 0.04 | race | judge | race | — |
| yottabyte | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| exabit | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| hextet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ronnabyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| quettabyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kibibyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mebibyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| gibibyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tebibyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pebibyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| exbibyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zebibyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yobibyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| robibyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| quebibyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| deciban | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| petabit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kibibit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mebibit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gibibit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tebibit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tribit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| halfword ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): nibble (counts said race, now npe), octet (counts said heisenbug, now leak), dword (counts said heisenbug, now leak), qubit (counts said npe, now heisenbug), shannon (counts said npe, now race), kilobyte (counts said leak, now off-by-one), megabyte (counts said leak, now off-by-one), gigabyte (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## information-unit
_Name a unit of information_

Works on my machine:
- [ ] nibble
- [ ] octet
- [ ] yottabyte
- [ ] petabyte
- [ ] shannon
- [ ] qword
- [ ] dword
- [ ] word
- [ ] other: 

Bit Flip:
- [ ] hartley
- [ ] qutrit
- [ ] deciban
- [ ] quettabyte
- [ ] octet
- [ ] qword
- [ ] megabit
- [ ] longword
- [ ] halfword
- [ ] dword
- [ ] nibble
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 11 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 30 |
| aliases | done | 5 |
| recall | done | 56 |
| links | done | 0 |
| precision | done | 9 |
| search | failed | 1 |
| report | pending |  |

## information-unit
_Name a unit of information_

Works on my machine:
- [ ] nibble
- [ ] octet
- [ ] yottabyte
- [ ] petabyte
- [ ] shannon
- [ ] qword
- [ ] dword
- [ ] word
- [ ] other: 

Bit Flip:
- [ ] hartley
- [ ] qutrit
- [ ] deciban
- [ ] quettabyte
- [ ] octet
- [ ] qword
- [ ] megabit
- [ ] longword
- [ ] halfword
- [ ] dword
- [ ] nibble
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 11 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 30 |
| aliases | done | 5 |
| recall | done | 56 |
| links | done | 0 |
| precision | done | 9 |
| search | failed | 1 |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 19:21 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/information-unit.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (deciban; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/information-unit.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 61, pass B kept 56 of 2378 harvested lines |
| obvious coverage | PASS | 15/15 obvious answers accepted |
| head recall | PASS | head 40/49 well-known probe answers playable (82%, bar 80% for claude-sonnet-5-5); all depths 44/55 (80%); 0 Inbox-only, 11 added to the Inbox; misses: zettabit, yottabit, ronnabit, quettabit, pebibit, exbibit, zebibit, yobibit, oword, yword, zword (design/recall/information-unit-probe.md) |
| link coverage | WARN | 11/48 answers have an article (11 found now) (23%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 48 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 3 | 3 |
| Memory leak | 7 | 7 |
| Race condition | 12 | 12 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 12.

Source gaps (report only, adopting a source is the owner's call): 11 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/information-unit.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: deciban**: first: Turing introduced the deciban at Bletchley Park to score evidence in Banburismus against naval Enigma, and the ban is named after Banbury, where the sheets were printed.
- **Works on my machine: none**: Nibble, octet, word, dword and qword are textbook or sincere answers for tech-literate players, and the big SI prefixes are just popular answers. Shannon is the only near-miss and has no nameable in-joke reputation.

Contenders:

- Bit Flip: trit: oddity: The Soviet Setun computer, built at Moscow State University in 1958, stored and processed data in balanced-ternary trits rather than bits.
- Bit Flip: ronnabyte: first: The ronna- prefix was adopted at the 27th CGPM in November 2022, together with quetta-, ronto- and quecto-, the first new SI prefixes since 1991.
- Works on my machine: shannon: Information-theory fans type it to show they know the unit named for Claude Shannon, but many tech-literate players know it sincerely, so its clever-answer reputation is weak.
- Works on my machine: nibble: Players type the half-byte as a pun on bite and byte, but it is so well known that it is often a sincere answer.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## information-unit
_Name a unit of information_

Works on my machine:
- [ ] nibble
- [ ] octet
- [ ] yottabyte
- [ ] petabyte
- [ ] shannon
- [ ] qword
- [ ] dword
- [ ] word
- [ ] other: 

Bit Flip:
- [ ] hartley
- [ ] qutrit
- [ ] deciban
- [ ] quettabyte
- [ ] octet
- [ ] qword
- [ ] megabit
- [ ] longword
- [ ] halfword
- [ ] dword
- [ ] nibble
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 11 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 30 |
| aliases | done | 5 |
| recall | done | 56 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): tribit, zettabit, yottabit, ronnabit, quettabit, pebibit, exbibit, zebibit, yobibit.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/information-unit.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:47 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): centiban, chawmp, cobit, crumb, decle, doublet, dynner, hexaword, kiloword, megaword, millishannon, nickel, octaword, octlet, paragraph, quadlet, ququart, rebit, septet, sextet, tetrabyte, tryte, wyde, XMMWORD, YMMWORD, ZMMWORD.
- Folded into an existing answer as an alias (15): binit -> bit, cbit -> bit, exaoctet -> exabyte, gibioctet -> gibibyte, gigaoctet -> gigabyte, kibioctet -> kibibyte, kilooctet -> kilobyte, mébioctet -> mebibyte, mégaoctet -> megabyte, petaoctet -> petabyte, tébioctet -> tebibyte, téraoctet -> terabyte, oword -> octaword, double quadword -> octaword, tydbit -> crumb.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/information-unit.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): KB -> kilobyte, MB -> megabyte, GB -> gigabyte, TB -> terabyte.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/information-unit.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
