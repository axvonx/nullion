# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: IP address, IPv4, IPv6, DNS, router, loopback.

## well-known-ip-address

43 candidates; 35 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| 100::/64 | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| 2002::/16 | 0 | 1 | 1 | 0.40 | heisenbug | judge | heisenbug | — |
| 100.64.0.0/10 | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| 127.0.0.0/8 | 1 | 0 | 0 | 0.20 | race | judge | race | — |
| fe80::/10 | 1 | 0 | 0 | 0.20 | race | judge | race | — |
| fec0::/10 | 1 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| 224.0.0.0 | 1 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| 0.0.0.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| 1.1.1.1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| 10.0.0.0/8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 224.0.0.1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 224.0.0.2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.0.4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.0.5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 224.0.0.6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.0.9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 224.0.0.10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.0.13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.0.18 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.0.22 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.0.102 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.0.251 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 224.0.0.252 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.0.253 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.1.1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.1.40 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 239.255.255.250 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 64:ff9b::/96 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 64:ff9b:1::/48 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2001::/32 ⚠ no evidence | 0 | 0 | 2 | 0.00 | heisenbug | judge | heisenbug | — |
| 2001:20::/28 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2001:db8::/32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3fff::/20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 5f00::/16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fc00::/7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ff00::/8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3ffe::/16 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| ::ffff:0:0/96 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.0.107 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.1.22 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.1.35 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 224.0.1.39 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 239.255.255.253 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## well-known-ip-address
_Name a well-known IP address_

Works on my machine:
- [ ] 1.1.1.1
- [ ] 0.0.0.0
- [ ] 100.64.0.0/10
- [ ] 127.0.0.0/8
- [ ] 224.0.0.251
- [ ] 2001:db8::/32
- [ ] other: 

Bit Flip:
- [ ] 0.0.0.0
- [ ] 100.64.0.0/10
- [ ] 1.1.1.1
- [ ] 3ffe::/16
- [ ] 5f00::/16
- [ ] 224.0.0.102
- [ ] 239.255.255.250
- [ ] 224.0.1.39
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 0 |
| filter | done | 21 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 30 |
| aliases | done | 9 |
| recall | failed | 89 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 19:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/well-known-ip-address.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (3ffe::/16; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 37, pass B kept 45 of 1951 harvested lines |
| obvious coverage | PASS | 14/14 obvious answers accepted |
| head recall | PASS | head 31/33 well-known probe answers playable (94%, bar 80% for claude-sonnet-5-5); all depths 50/87 (57%); 34 Inbox-only, 3 added to the Inbox; misses: 127.0.0.53, fd00::/8, 169.254.0.0/16, 4.2.2.2, 4.2.2.1, 1.1.1.2, 1.1.1.3, 208.67.222.123, 64.6.64.6, 77.88.8.8, 94.140.14.14, 8.26.56.26 ... (design/recall/well-known-ip-address-probe.md) |
| link coverage | WARN | 4/67 answers have an article (4 found now) (6%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 67 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 1 | 1 |
| Race condition | 15 | 15 |
| Heisenbug | 37 | 37 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 38.

Source gaps (report only, adopting a source is the owner's call): 39 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/well-known-ip-address.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: 3ffe::/16**: first: It was the prefix of the 6bone, the first global IPv6 testbed, which was decommissioned on 6 June 2006 under RFC 3701.
- **Works on my machine: none**: No candidate is typed on purpose with a nameable reputation as the in-joke: 127.0.0.0/8, 0.0.0.0, 1.1.1.1 and 2001:db8::/32 are sincere answers for any tech-literate player, and 100.64.0.0/10 and 224.0.0.251 are known as plain facts rather than as a shibboleth.

Contenders:

- Bit Flip: 100::/64: oddity: The IPv6 discard-only (blackhole) prefix is defined in RFC 6666.
- Bit Flip: fec0::/10: cautionary: IPv6 site-local addresses were deprecated by RFC 3879 in 2004 because of ambiguity and scope-boundary problems, and unique local addresses (fc00::/7) replaced them.
- Works on my machine: 127.0.0.0/8: Showing off that all 16 million addresses in the block loop back, not just 127.0.0.1, but a tech-literate player might still type it sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## well-known-ip-address
_Name a well-known IP address_

Works on my machine:
- [ ] 1.1.1.1
- [ ] 0.0.0.0
- [ ] 100.64.0.0/10
- [ ] 127.0.0.0/8
- [ ] 224.0.0.251
- [ ] 2001:db8::/32
- [ ] other: 

Bit Flip:
- [ ] 0.0.0.0
- [ ] 100.64.0.0/10
- [ ] 1.1.1.1
- [ ] 3ffe::/16
- [ ] 5f00::/16
- [ ] 224.0.0.102
- [ ] 239.255.255.250
- [ ] 224.0.1.39
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 0 |
| filter | done | 21 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 30 |
| aliases | done | 9 |
| recall | done | 17 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 7 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:15 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (33): 169.254.0.0/16, 4.2.2.2, 4.2.2.1, 1.1.1.2, 1.1.1.3, 208.67.222.123, 64.6.64.6, 77.88.8.8, 94.140.14.14, 8.26.56.26, 185.228.168.9, 192.168.2.1, 10.0.1.1, 192.168.1.254, 192.168.178.1, 192.168.0.254, 192.168.8.1, 192.168.100.1, 192.168.31.1, 192.168.50.1, 192.168.88.1, ff02::1, ff02::2, ff02::fb, ff02::1:2, 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 240.0.0.0/4, 198.18.0.0/15, 192.88.99.0/24, 192.0.0.0/24, 192.168.123.254.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/well-known-ip-address.md: 0.
- Left for you in the Inbox: 5 (4 unsure, 0 titles to name, 0 clash with a tiered name, 1 the matcher can't key: ::).
