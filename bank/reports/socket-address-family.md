# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: socket, address family.

## socket-address-family

25 candidates; 9 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| AF_NETLINK | 53 | 1 | 1 | 1.00 | womm | pin | off-by-one | — |
| AF_XDP | 21 | 2 | 2 | 1.00 | womm | pin | race | — |
| AF_UNIX | 17 | 5 | 4 | 0.99 | off-by-one | counts | off-by-one | — |
| AF_PACKET | 12 | 0 | 1 | 0.57 | npe | counts | off-by-one | — |
| AF_RDS | 4 | 0 | 1 | 0.51 | race | judge | race | — |
| AF_INET ⚠ counts said heisenbug | 20 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| AF_CAN ⚠ counts said heisenbug | 13 | 0 | 0 | 0.17 | npe | judge (override) | npe | — |
| AF_RXRPC | 12 | 0 | 0 | 0.17 | heisenbug | counts | heisenbug | — |
| AF_PHONET | 8 | 0 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| AF_INET6 | 5 | 0 | 0 | 0.12 | off-by-one | judge | off-by-one | — |
| AF_VSOCK | 4 | 0 | 0 | 0.11 | npe | judge | npe | — |
| AF_ALG | 4 | 0 | 0 | 0.11 | womm | pin | race | — |
| AF_IEEE802154 | 3 | 0 | 0 | 0.09 | race | judge | race | — |
| AF_NFC | 3 | 0 | 0 | 0.09 | race | judge | race | — |
| AF_MCTP | 3 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| AF_BLUETOOTH | 1 | 0 | 0 | 0.05 | npe | judge | npe | — |
| AF_KCM | 1 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| AF_KEY ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AF_X25 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AF_APPLETALK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AF_AX25 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AF_TIPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AF_SMC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AF_QIPCRTR | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| AF_IUCV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): AF_INET (counts said heisenbug, now off-by-one), AF_CAN (counts said heisenbug, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## socket-address-family
_Name a socket address family_

Works on my machine:
- [ ] AF_NETLINK
- [ ] AF_PACKET
- [ ] AF_ALG
- [ ] AF_XDP
- [ ] AF_TIPC
- [ ] other: 

Bit Flip:
- [ ] AF_IUCV
- [ ] AF_QIPCRTR
- [ ] AF_RXRPC
- [ ] AF_AX25
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 11 |
| filter | done | 77 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 9 |
| obvious | done | 16 |
| recall | failed | 94 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 17/20 also have an acceptable tier. Not members: AF_BTH (Windows ws2bth.h binds the Bluetooth family to a different name. That is a plain API binding of AF_BLUETOOTH, so it is an alias, not a new entry.), AF_LAT (I cannot confirm that AF_LAT is defined in any Linux or BSD socket header, so I am not certain it exists. The tier would fit if it did.).

## Pipeline report

Generated 2026-11-29 02:39 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/socket-address-family.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (AF_QIPCRTR; AF_NETLINK, AF_ALG, AF_XDP): the owner vets them
- scripts/bank/obvious-draft/socket-address-family.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 25, pass B kept 25 of 1192 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/socket-address-family-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 42/61 answers have a verified link (69%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 17/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 5 | 5 |
| Race condition | 9 | 9 |
| Heisenbug | 32 | 32 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## socket-address-family
_Name a socket address family_

Works on my machine:
- [ ] AF_NETLINK
- [ ] AF_PACKET
- [ ] AF_ALG
- [ ] AF_XDP
- [ ] AF_TIPC
- [ ] other: 

Bit Flip:
- [ ] AF_IUCV
- [ ] AF_QIPCRTR
- [ ] AF_RXRPC
- [ ] AF_AX25
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 11 |
| filter | done | 77 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 9 |
| obvious | done | 16 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 27 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:15 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): AF_MPLS (No source line names it, and I am not confident Linux or BSD socket headers define AF_MPLS as a socket domain, so it cannot be confirmed to exist. Heisenbug is plausible for an obscure family.))

- Accepted into their suggested tiers as (auto), no source names them (1): AF_IB.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/socket-address-family.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:10 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): AF_MPLS, AF_BRIDGE.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/socket-address-family.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/socket-address-family.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 03:03 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): AF_SECURITY.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/socket-address-family.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:56 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): AF_COIP, AF_DATAKIT, AF_SIP, AF_TRUSTED.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/socket-address-family.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:41 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): AF_RESERVED_36 (Placeholder reserved slot in socket.h, not a named family kind.); AF_UTUN (utun is an Apple kernel control interface (PF_SYSTEM/SYSPROTO_CONTROL), not an AF_ socket family; AF_UTUN is not defined in headers.))

- Accepted into their suggested tiers as (auto), no source names them (32): AF_12844, AF_802, AF_BAN, AF_CLUSTER, AF_CNT, AF_DIVERT, AF_E164, AF_ENCAP, AF_GOSIP, AF_ICLFXBM, AF_IEEE80211, AF_INET6_SDP, AF_INET_OFFLOAD, AF_INET_SDP, AF_INTF, AF_MULTIPATH, AF_NBS, AF_NCA, AF_NDD, AF_NETDES, AF_NIT, AF_OROUTE, AF_OSINET, AF_POLICY, AF_PPP, AF_RAW, AF_RIF, AF_SCLUSTER, AF_SLOW, AF_TCNPROCESS, AF_TELEPHONY, AF_TRILL.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/socket-address-family.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/socket-address-family.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
