# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: AMD, microarchitecture, codename, core, die.

## amd-microarchitecture

146 candidates; 68 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Zen | 13 | 23 | 26 | 1.00 | off-by-one | counts | off-by-one | — |
| Zen+ | 13 | 23 | 26 | 1.00 | off-by-one | counts | npe | — |
| Dublin ⚠ counts said npe | 0 | 171 | 21 | 0.78 | heisenbug | judge (override) | heisenbug | — |
| Paris ⚠ counts said npe | 0 | 5 | 20 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| Italy ⚠ counts said npe | 0 | 7 | 14 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| Phoenix | 5 | 1 | 10 | 0.54 | leak | counts | leak | — |
| Zen 2 | 1 | 5 | 7 | 0.54 | off-by-one | judge | off-by-one | — |
| Zen 4 | 2 | 3 | 5 | 0.49 | off-by-one | judge | off-by-one | — |
| Taylor ⚠ counts said leak | 0 | 1 | 40 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| Zurich | 0 | 8 | 4 | 0.47 | heisenbug | judge | heisenbug | — |
| Venus ⚠ counts said leak | 1 | 0 | 54 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| Zen 3 | 1 | 3 | 4 | 0.43 | off-by-one | judge | off-by-one | — |
| Zen 3+ | 1 | 3 | 4 | 0.43 | leak | judge | leak | — |
| Barcelona | 0 | 3 | 6 | 0.41 | leak | judge | leak | — |
| Excavator | 0 | 1 | 13 | 0.41 | leak | counts | leak | — |
| Bulldozer | 1 | 6 | 1 | 0.39 | off-by-one | judge | off-by-one | — |
| Zen 5 | 0 | 2 | 6 | 0.37 | npe | judge | npe | — |
| Trinity | 1 | 1 | 5 | 0.37 | leak | judge | leak | — |
| Family 11h | 4 | 1 | 2 | 0.37 | race | judge | race | — |
| Shanghai | 0 | 1 | 9 | 0.37 | race | judge | race | — |
| K8 | 4 | 0 | 4 | 0.34 | npe | judge | npe | — |
| Zen 6 | 0 | 2 | 4 | 0.33 | leak | judge | leak | — |
| Toronto | 0 | 2 | 4 | 0.33 | heisenbug | judge | heisenbug | — |
| San Diego | 0 | 2 | 3 | 0.31 | race | judge | race | — |
| Sparta | 0 | 1 | 5 | 0.30 | heisenbug | judge | heisenbug | — |
| Seoul | 0 | 4 | 1 | 0.29 | heisenbug | judge | heisenbug | — |
| K10 | 8 | 0 | 1 | 0.28 | npe | judge | npe | — |
| Steamroller | 0 | 1 | 4 | 0.28 | leak | judge | leak | — |
| Puma | 0 | 2 | 2 | 0.27 | race | judge | race | — |
| Pluto | 0 | 0 | 8 | 0.27 | heisenbug | judge | heisenbug | — |
| K5 | 0 | 3 | 1 | 0.26 | leak | judge | leak | — |
| Jaguar | 0 | 3 | 1 | 0.26 | npe | judge | npe | — |
| Argon | 0 | 0 | 6 | 0.24 | heisenbug | judge | heisenbug | — |
| Athens | 0 | 2 | 1 | 0.22 | heisenbug | judge | heisenbug | — |
| Denmark | 0 | 1 | 2 | 0.22 | heisenbug | judge | heisenbug | — |
| Roma | 0 | 1 | 2 | 0.22 | heisenbug | judge | heisenbug | — |
| Magny-Cours | 0 | 1 | 2 | 0.22 | race | judge | race | — |
| Keene | 0 | 0 | 5 | 0.22 | heisenbug | judge | heisenbug | — |
| K6 | 1 | 2 | 0 | 0.20 | leak | judge | leak | — |
| Llano | 1 | 2 | 0 | 0.20 | leak | judge | leak | — |
| Kabini | 1 | 2 | 0 | 0.20 | race | judge | race | — |
| K7 | 0 | 3 | 0 | 0.17 | npe | judge | npe | — |
| Bobcat | 0 | 3 | 0 | 0.17 | leak | judge | leak | — |
| Budapest | 0 | 3 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Venice | 0 | 1 | 1 | 0.17 | race | judge | race | — |
| Caspian | 0 | 1 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| Renoir | 0 | 1 | 1 | 0.17 | leak | judge | leak | — |
| Sable | 0 | 1 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| Seattle | 0 | 1 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| Morgan | 0 | 0 | 3 | 0.17 | race | judge | race | — |
| Manchester | 0 | 0 | 3 | 0.17 | race | judge | race | — |
| Ontario | 0 | 0 | 3 | 0.17 | heisenbug | judge | heisenbug | — |
| Picasso | 0 | 0 | 3 | 0.17 | leak | judge | leak | — |
| K6-2 | 1 | 1 | 0 | 0.15 | leak | judge | leak | — |
| Kaveri | 1 | 1 | 0 | 0.15 | leak | judge | leak | — |
| Strix Point | 4 | 0 | 0 | 0.15 | leak | judge | leak | — |
| K12 | 0 | 0 | 2 | 0.13 | race | judge | race | — |
| SledgeHammer | 0 | 0 | 2 | 0.13 | race | judge | race | — |
| Egypt | 0 | 0 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| Geneva | 0 | 0 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| Sherman | 0 | 0 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| Hawk Point | 3 | 0 | 0 | 0.13 | race | judge | race | — |
| Zen 4c | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| Troy | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Istanbul | 0 | 1 | 0 | 0.09 | race | judge | race | — |
| Lisbon | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Thunderbird | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Lancaster | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Palermo | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Toledo | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Trinidad | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Spica | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Valencia | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Warsaw | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Dalí | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Rembrandt | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Zeppelin | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Carrizo | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Bristol Ridge | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Stoney Ridge | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Mullins | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cezanne | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Zen 5c ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| K6-III ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| K9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Piledriver ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Spitfire ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Applebred ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palomino ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thoroughbred ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Barton ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Thorton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClawHammer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Newcastle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Winchester ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windsor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brisbane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Orleans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Manila ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Santa Rosa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Santa Ana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odessa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Newark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonora ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Albany ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Richmond ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agena | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Toliman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kuma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suzuka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thuban ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zosma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deneb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Propus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Callisto ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Regor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Champlain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zambezi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vishera ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interlagos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Delhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abu Dhabi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Richland ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Godavari ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zacate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Temash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kyoto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beema ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Raven Ridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mendocino ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Strix Halo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Krackan Point ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sargas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Georgetown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Huron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tyler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conesus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bald Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Desna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Steppe Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lucienne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Barceló ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gorgon Point ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gorgon Halo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Dublin (counts said npe, now heisenbug), Paris (counts said npe, now heisenbug), Taylor (counts said leak, now heisenbug), Italy (counts said npe, now heisenbug), Venus (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 07:00 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/amd-microarchitecture.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Agena; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/amd-microarchitecture.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 237, pass B kept 236 of 1780 harvested lines |
| obvious coverage | PASS | 18/18 obvious answers accepted |
| head recall | PASS | head 30/31 well-known probe answers playable (97%, bar 80% for claude-sonnet-5-5); all depths 100/109 (92%); 2 Inbox-only, 7 added to the Inbox; misses: Barcelo, Hawk Point, Zen 6c, Zen 7, K11, Bulldozer 2, Orochi, Hondo, Wichita, Krishna, Mustang, Dragon Crest ... (design/recall/amd-microarchitecture-probe.md) |
| link coverage | WARN | 19/141 answers have an article (19 found now) (13%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 141 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | WARN | microprocessor: 53/141 (38%) already score there, e.g. zen, zen+, zen 2, zen 3, zen 4; common-password: 51/141 (36%) already score there, e.g. zen 5, k8, jaguar, zen 6, bobcat (a near-duplicate day: keep it only as a deliberate narrower or sibling category) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 24 | 24 |
| Race condition | 44 | 44 |
| Heisenbug | 60 | 60 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 17.

Source gaps (report only, adopting a source is the owner's call): 15 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/amd-microarchitecture.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Agena**: cautionary: Agena's B2 stepping shipped with the TLB erratum 298. The BIOS workaround for it cost noticeable performance, and the fix came only with the B3 stepping.
- **Works on my machine: none**: No candidate has a clear reputation as a joke or shibboleth: Thunderbird, Barton, Thuban, Excavator and Bobcat are sincere answers, and ClawHammer is an ordinary enthusiast memory.

Contenders:

- Bit Flip: Zambezi: other: AMD paid $12.1 million to settle a class action claiming that its 'eight-core' Bulldozer FX chips, Zambezi among them, did not have eight real cores, because each module shared its FPU and front end.
- Bit Flip: Toliman: oddity: Toliman was AMD's triple-core Phenom X3, made from quad-core K10 silicon with one core disabled, an odd core count for desktop x86.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## amd-microarchitecture
_Name an AMD CPU microarchitecture_

Works on my machine:
- [ ] Thunderbird
- [ ] Excavator
- [ ] Barton
- [ ] Bobcat
- [ ] Thuban
- [ ] ClawHammer
- [ ] other: 

Bit Flip:
- [ ] Applebred
- [ ] Argon
- [ ] Zosma
- [ ] Thorton
- [ ] K9
- [ ] Sharptooth
- [ ] Little Foot
- [ ] Chomper
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 23 |
| harvest | done | 2 |
| filter | done | 147 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 38 |
| aliases | done | 36 |
| recall | done | 60 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 5 |
| report | running |  |
