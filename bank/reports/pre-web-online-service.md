# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## pre-web-online-service

5 candidates; 1 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| The WELL | 8 | 355 | 8839 | 0.80 | npe | counts | leak | — |
| Dialog ⚠ counts said npe | 12 | 4126 | 1769 | 0.80 | race | judge (override) | race | — |
| National Capital FreeNet | 0 | 2 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| NASCOM | 0 | 0 | 1 | 0.40 | heisenbug | judge | heisenbug | — |
| Rede Nacional de Ensino e Pesquisa | 0 | 0 | 1 | 0.40 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Dialog (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: aarnet, aconet, alex, alohanet, antiope, aol, applelink, arpanet, austext, austpac, automatic digital network, beltel, bildschirmtext, bistel, bitnet, boston citinet, byte information exchange, captain, carnet, ceefax, cix, community memory, compunet, compuserve, connect business information network, connnet, csnet, cyclades, datapac, defense data network, delphi, deutsches forschungsnetz, dialcom, dow jones news/retrieval, earn, electronic information exchange system, ernet, extravision, fidonet, free-net, funet, gameline, garr, genie, geonet, greennet, heanet, hepnet, iberpac, ibm vnet, international packet switched service, janet, lexisnexis, mci mail, merit network, micronet 800, midnet, milnet, minitel, nabu network, national videotex network, nbc teletext, nearnet, nordunet, npl network, nsfnet, oracle, packet switch stream, playnet, podsnet, prestel, prodigy, q-link, rediris, relaynet, satnet, singapore teleview, startext, sunet, surfnet, svt text, switch information technology services, telecom gold, telenet, televideo, telidon, the source, transpac, tymnet, uninett, usenet, viewtron, wwivnet, z-netz

## Pipeline report

Generated 2026-12-06 19:15 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: [Errno 2] No such file or directory: '/Users/axvon/nullion/scripts/bank/measure/pre-web-online-service/memory.json'**

Needs a human look:
- scripts/bank/plans/pre-web-online-service.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 4, pass B kept 3 of 1517 harvested lines |
| answer count | PASS | 94 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 4 | 4 |
| Memory leak | 15 | 15 |
| Race condition | 25 | 25 |
| Heisenbug | 44 | 44 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 12.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## pre-web-online-service
_Name a pre-web online service or network_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 0 |
| filter | done | 15 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 1 |
| aliases | done | 15 |
| recall | failed | 74 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
