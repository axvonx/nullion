# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: NSA, GCHQ, National Security Agency, Snowden, Shadow Brokers.

## sigint-codename

48 candidates; 47 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| BLARNEY ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Boundless Informant ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bullrun ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| CRISSCROSS/PROTON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DISHFIRE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DoublePulsar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DROPMIRE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECHELON ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EternalBlue ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FAIRVIEW ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ICREACH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MAINWAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MARINA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MUSCULAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| MYSTIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MonsterMind ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nitro Zeus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OAKSTAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Operation Eikonal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Operation Olympic Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Operation Anarchist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perfect Citizen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PINWALE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RAMPART-A ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RAGTIME ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Real Time Regional Gateway ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sentry Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SKYNET ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STORMBREW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Squeaky Dolphin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STATEROOM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stellar Wind ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| TRAFFICTHIEF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TURBINE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TURBULENCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tempora ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Karma Police ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Optic Nerve ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Operation Socialist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mastering the Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Global Telecoms Exploitation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Royal Concierge | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Upstream ⚠ no evidence | 0 | 0 | 1 | 0.00 | leak | judge | leak | — |
| WARRIOR PRIDE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XKeyscore ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| PRISM ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Trailblazer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThinThread ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## sigint-codename
_Name a leaked NSA or GCHQ program codename_

Works on my machine:
- [ ] ECHELON
- [ ] Boundless Informant
- [ ] Optic Nerve
- [ ] XKeyscore
- [ ] Tempora
- [ ] EternalBlue
- [ ] other: 

Bit Flip:
- [ ] Royal Concierge
- [ ] DROPMIRE
- [ ] TRAFFICTHIEF
- [ ] Squeaky Dolphin
- [ ] Dropmire
- [ ] Sentry Eagle
- [ ] RAMPART-A
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 10 |
| aliases | done | 10 |
| recall | failed | 143 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## sigint-codename
_Name a leaked NSA or GCHQ program codename_

Works on my machine:
- [ ] ECHELON
- [ ] Boundless Informant
- [ ] Optic Nerve
- [ ] XKeyscore
- [ ] Tempora
- [ ] EternalBlue
- [ ] other: 

Bit Flip:
- [ ] Royal Concierge
- [ ] DROPMIRE
- [ ] TRAFFICTHIEF
- [ ] Squeaky Dolphin
- [ ] Dropmire
- [ ] Sentry Eagle
- [ ] RAMPART-A
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 10 |
| aliases | done | 10 |
| recall | failed | 5 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## sigint-codename
_Name a leaked NSA or GCHQ program codename_

Works on my machine:
- [ ] ECHELON
- [ ] Boundless Informant
- [ ] Optic Nerve
- [ ] XKeyscore
- [ ] Tempora
- [ ] EternalBlue
- [ ] other: 

Bit Flip:
- [ ] Royal Concierge
- [ ] DROPMIRE
- [ ] TRAFFICTHIEF
- [ ] Squeaky Dolphin
- [ ] Dropmire
- [ ] Sentry Eagle
- [ ] RAMPART-A
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 10 |
| aliases | done | 10 |
| recall | failed | 62 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-02 23:48 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 18/31 well-known probe answers playable (58%, bar 75% for claude-sonnet-5-5); all depths 39/104 (38%); 37 Inbox-only, 28 added to the Inbox; misses: SHELLTRUMPET, WINDSTOP, SILVERZEPHYR, NUCLEON, ANCHORY, MUTANT BROTH, TURMOIL, UNITEDRAKE, SECONDDATE, QUANTUMTHEORY, VA**

Needs a human look:
- scripts/bank/plans/sigint-codename.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Royal Concierge; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 69, pass B kept 70 of 1923 harvested lines |
| obvious coverage | PASS | 16/16 obvious answers accepted |
| head recall | FAIL | head 18/31 well-known probe answers playable (58%, bar 75% for claude-sonnet-5-5); all depths 39/104 (38%); 37 Inbox-only, 28 added to the Inbox; misses: SHELLTRUMPET, WINDSTOP, SILVERZEPHYR, NUCLEON, ANCHORY, MUTANT BROTH, TURMOIL, UNITEDRAKE, SECONDDATE, QUANTUMTHEORY, VALIDATOR, NIGHTSTAND ... (design/recall/sigint-codename-probe.md): below 75%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 56 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 11 | 11 |
| Race condition | 21 | 21 |
| Heisenbug | 8 | 8 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 81.

Source gaps (report only, adopting a source is the owner's call): 67 listed answers the bank lacks; 23 proposed sources exist (design/source-audit/sigint-codename.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Royal Concierge**: A GCHQ program that monitored hotel-booking confirmations to flag diplomats' stays, revealed by Der Spiegel in 2013, so it is real and verifiable but almost nobody would type it.
- **Works on my machine: none**: The famous names (ECHELON, XKeyscore, Tempora, EternalBlue, Optic Nerve, Boundless Informant) are what tech-literate players type sincerely, so they signal nothing, and no codename here is known as the in-joke or shibboleth answer.

Contenders:

- Bit Flip: DROPMIRE: An NSA implant used against foreign embassies' fax and printer equipment, a real leaked name that very few players know.
- Bit Flip: Sentry Eagle: The umbrella name for NSA's cyber-operations programs, leaked in 2013-14 and rarely recalled.
- Bit Flip: TRAFFICTHIEF: A GCHQ/NSA selector-tracking database named in Snowden documents, real but deep-cut.
- Works on my machine: Karma Police: GCHQ's web-browsing profiling program shares its name with the Radiohead song, and a player might type it for that in-joke, though few know it.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## sigint-codename
_Name a leaked NSA or GCHQ program codename_

Works on my machine:
- [ ] ECHELON
- [ ] Boundless Informant
- [ ] Optic Nerve
- [ ] XKeyscore
- [ ] Tempora
- [ ] EternalBlue
- [ ] other: 

Bit Flip:
- [ ] Royal Concierge
- [ ] DROPMIRE
- [ ] TRAFFICTHIEF
- [ ] Squeaky Dolphin
- [ ] Dropmire
- [ ] Sentry Eagle
- [ ] RAMPART-A
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 10 |
| aliases | done | 10 |
| recall | failed | 139 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
