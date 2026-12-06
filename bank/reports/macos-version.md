# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: macOS, Mac OS, Mac OS X, OS X, System Software, Macintosh.

## macos-version

33 candidates; 16 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Tiger | 0 | 7 | 1 | 0.80 | off-by-one | judge | off-by-one | — |
| Sierra | 0 | 2 | 1 | 0.61 | leak | judge | leak | — |
| Mac OS X Server 1.0 | 0 | 1 | 1 | 0.53 | bitflip | pin | heisenbug | — |
| Panther | 0 | 10 | 0 | 0.40 | leak | counts | leak | — |
| Lion | 0 | 7 | 0 | 0.40 | npe | judge | npe | — |
| Mavericks | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| El Capitan | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| Sonoma | 0 | 0 | 2 | 0.40 | npe | judge | npe | — |
| Sequoia | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| Tahoe | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| Golden Gate | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| Jaguar | 0 | 5 | 0 | 0.34 | leak | judge | leak | — |
| Leopard | 0 | 4 | 0 | 0.31 | npe | judge | npe | — |
| Mountain Lion | 0 | 4 | 0 | 0.31 | race | judge | race | — |
| Snow Leopard | 0 | 2 | 0 | 0.21 | off-by-one | judge | off-by-one | — |
| Mac OS 9 | 0 | 2 | 0 | 0.21 | off-by-one | judge | off-by-one | — |
| Cheetah ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Puma ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yosemite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| High Sierra ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mojave ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Catalina ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Big Sur ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Monterey ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ventura ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mac OS X Public Beta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System 6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| System 7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Mac OS 8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rhapsody ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Copland | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Gershwin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## macos-version
_Name a macOS or classic Mac OS version_

Works on my machine:
- [ ] Copland
- [ ] Cheetah
- [ ] System 1
- [ ] Rhapsody
- [ ] Mac OS X 10.0
- [ ] other: 

Bit Flip:
- [ ] Gershwin
- [ ] Mac OS X Public Beta
- [ ] Rhapsody
- [ ] Mac OS X Server 1.0
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 40 |
| aliases | done | 6 |
| recall | failed | 57 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 09:53 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 20/27 well-known probe answers playable (74%, bar 80% for claude-sonnet-5-5); all depths 50/60 (83%); 10 Inbox-only, 0 added to the Inbox; misses: System 2, System 3, System 4, System 5, 10.6.8, Mac OS X 10.3.9, Tiger Server, Snow Leopard Server, Leopard Server, Mac OS**

Needs a human look:
- scripts/bank/plans/macos-version.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Mac OS X Server 1.0; Copland): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 33, pass B kept 33 of 544 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | FAIL | head 20/27 well-known probe answers playable (74%, bar 80% for claude-sonnet-5-5); all depths 50/60 (83%); 10 Inbox-only, 0 added to the Inbox; misses: System 2, System 3, System 4, System 5, 10.6.8, Mac OS X 10.3.9, Tiger Server, Snow Leopard Server, Leopard Server, Mac OS X Developer Preview (design/recall/macos-version-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 44 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | WARN | operating-system: 31/44 (70%) already score there, e.g. tiger, snow leopard, catalina, system 7, mac os 9; common-password: 15/44 (34%) already score there, e.g. tiger, catalina, leopard, lion, mojave (a near-duplicate day: keep it only as a deliberate narrower or sibling category) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 9 | 9 |
| Race condition | 11 | 11 |
| Heisenbug | 10 | 10 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

Source gaps (report only, adopting a source is the owner's call): 10 listed answers the bank lacks; 20 proposed sources exist (design/source-audit/macos-version.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Mac OS X Server 1.0**: first: Released in March 1999, it was the first shipping Mac OS built on NeXT's Mach-based technology, two years before Cheetah, wearing the classic Platinum appearance instead of Aqua.
- **Works on my machine: Copland** (insider): The famously doomed Mac OS 8 successor that Apple cancelled in 1996 before buying NeXT; people bring it up to show they know Apple's history, though some tech-literate players may type it sincerely.

Contenders:

- Bit Flip: Mac OS X Public Beta: oddity: In September 2000 Apple sold the Mac OS X Public Beta for $29.95, so users paid to test the first public release of the Aqua interface.
- Works on my machine: Rhapsody: The unreleased NeXT-based OS that led to Mac OS X Server 1.0; Mac historians name it to show insider knowledge, but it is fairly well known.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## macos-version
_Name a macOS or classic Mac OS version_

Works on my machine:
- [ ] Copland
- [ ] Cheetah
- [ ] System 1
- [ ] Rhapsody
- [ ] Mac OS X 10.0
- [ ] other: 

Bit Flip:
- [ ] Gershwin
- [ ] Mac OS X Public Beta
- [ ] Rhapsody
- [ ] Mac OS X Server 1.0
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 40 |
| aliases | done | 6 |
| recall | failed | 9 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
