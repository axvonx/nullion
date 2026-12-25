# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: version control, revision control, source control.

## version-control-system

37 candidates; 26 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| git | 2 | 16 | 87 | 1.00 | off-by-one | counts | off-by-one | — |
| RCS ⚠ counts said off-by-one | 2 | 23 | 5 | 1.00 | leak | judge (override) | leak | — |
| Subversion | 0 | 5 | 2 | 0.80 | off-by-one | judge | off-by-one | — |
| Mercurial | 0 | 1 | 1 | 0.41 | off-by-one | judge | off-by-one | — |
| Monotone | 0 | 0 | 2 | 0.40 | womm | pin | race | — |
| CVS | 0 | 2 | 0 | 0.25 | npe | judge | npe | — |
| BitKeeper | 1 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Fossil | 0 | 1 | 0 | 0.15 | npe | judge | npe | — |
| SCCS | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Perforce ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Darcs | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Bazaar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pijul | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| GNU arch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vesta | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| PVCS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Visual SourceSafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StarTeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ClearCase ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Surround SCM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unity Version Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Librarian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panvalet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QVCS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dimensions CM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IC Manage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Delta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sun WorkShop TeamWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CA Harvest Software Change Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CVSNT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SourceGear Vault ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PTC Integrity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rational Synergy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Distributed Concurrent Versions System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code Co-op ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AccuRev ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): RCS (counts said off-by-one, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## version-control-system
_Name a version control system_

Works on my machine:
- [ ] Darcs
- [ ] Pijul
- [ ] Monotone
- [ ] Fossil
- [ ] other: 

Bit Flip:
- [ ] SCCS
- [ ] Vesta
- [ ] Panvalet
- [ ] QVCS
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 9 |
| filter | done | 54 |
| compare | done | 0 |
| escalate | done | 34 |
| merge | done | 15 |
| obvious | done | 14 |
| recall | failed | 110 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: Distributed Concurrent Versions System (Could not confirm from memory that this is a named, documented VCS rather than a generic expansion of DCVS; per the strict rule, unsure means false. Needs a source check before it is kept.).

## Pipeline report

Generated 2026-11-28 21:17 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/version-control-system.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Vesta; Darcs, Pijul, Monotone): the owner vets them
- scripts/bank/obvious-draft/version-control-system.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 36, pass B kept 33 of 277 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | 50/50 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/version-control-system-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 25/57 answers have a verified link (44%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 57 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 4 | 4 |
| Memory leak | 7 | 7 |
| Race condition | 8 | 8 |
| Heisenbug | 31 | 31 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## version-control-system
_Name a version control system_

Works on my machine:
- [ ] Darcs
- [ ] Pijul
- [ ] Monotone
- [ ] Fossil
- [ ] other: 

Bit Flip:
- [ ] SCCS
- [ ] Vesta
- [ ] Panvalet
- [ ] QVCS
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 9 |
| filter | done | 54 |
| compare | done | 0 |
| escalate | done | 34 |
| merge | done | 15 |
| obvious | done | 14 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 22 |
| precision | done | 19 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:19 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): OpenCVS.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/version-control-system.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Autodesk Vault, CA Software Change Manager, CMVC, DSEE, DVC, Diversion, MKS Integrity, QVCS Enterprise, SourceAnywhere, Synergy.
- Folded into an existing answer as an alias (3): Perforce Helix Core -> Perforce, Perforce P4 -> Perforce, Baz -> Bazaar.
- Rejected to design/inbox-rejected/version-control-system.md: 15.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:49 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Dat, lakeFS.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/version-control-system.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): IBM Rational Team Concert, Cogito, IBM Configuration Management Version Control, Vault.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/version-control-system.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:56 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): OSTree.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/version-control-system.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:07 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 4/5; flagged (stayed in the Inbox): Got (I can't confirm a VCS called Got. Possibly confused with Game of Trees (got), an OpenBSD Git-compatible tool, and the evidence only shows a disambiguation page. Unsure, so rejected.))

- Accepted into their suggested tiers as (auto), no source names them (4): Alienbrain, ArX, Meta-CVS, SRC.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/version-control-system.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:32 UTC (Sonnet; its 16 unsure to Opus, which answered 15; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (29): Aldon LMi, Arc, Cliosoft SOS, DataLad, Dolt, ENVY/Developer, Game of Trees, GeoGig, Grace, ISPW, Kart, Lix, Monticello, NSE, OpenCM, Oxen, Pachyderm, Quilt, SCLM, SLM, Sablime, SnowFS, StORE, Stellation, Sturdy, TLIB, Unity Asset Server, Xit, shapeTools.
- Folded into an existing answer as an alias (1): CS-RCS -> RCS.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/version-control-system.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/version-control-system.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
