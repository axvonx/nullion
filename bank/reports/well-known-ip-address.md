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

### 2026-12-25 12:33 UTC (Sonnet; its 19 unsure to Opus, which answered 19; precision check 8/10, second sample 7/10; below 90%: every accepted line reviewed (39 more, 12 more flagged); flagged (rejected): EC2 instance metadata (IMDS) IPv6 endpoint (A description, not an address. The source-gap evidence supports the endpoint; re-key the entry as fd00:ec2::254.); A-root (A server name, not an address, which the scope excludes. The harvested lines and Root name server article support it existing; re-key the entry as 198.41.0.4.); Neustar UltraDNS (A resolver/vendor name, not an address. The scope rules that names are out and only the address (156.154.70.1) counts.); AliDNS (A resolver service name, not an address. The scope rules that names are out and only 223.5.5.5 counts.); K-root (A root server name, not an address. The scope rules that names are out and only 193.0.14.129 counts. The Root name server article shows only that the server exists.); 114DNS (A resolver service name, not an address, and the scope excludes vendor names; the entry should be 114.114.114.114 itself.); KT DNS (A vendor resolver name, which the scope rules out. 168.126.63.1 is real (from memory) and should be the entry name.); HiNet DNS (A vendor resolver name, which the scope rules out. 168.95.1.1 is real (from memory) and should be the entry name.); DNSPod Public DNS (Listed as a resolver name, which the scope rules out. 119.29.29.29 (model-memory evidence) is real and should be re-entered under the address.); Azure wire server (A service name, not an address. 168.63.129.16 is real (from memory) and should be the entry name.); Docker embedded DNS (A service name, not an address. 127.0.0.11 is real (from memory) and should be the entry name.); Amazon Time Sync Service (A service name, not an address. 169.254.169.123 is real (from memory) and should be the entry name.); D-root (A server name, not an address. The Root name server article supports the server, so re-key the entry as 199.7.91.13.); 6to4 relay anycast address (A description rather than an address. The 6to4 article covers the real reserved address, so re-key the entry as 192.88.99.1.); L-root (A server name, not an address. The Root name server article supports the server, so re-key the entry as 199.7.83.42.); J-root (A server name, not an address; the scope rejects names. The Root name server article supports the server, so re-key the entry as 192.58.128.30.); M-root (A server name, not an address. The Root name server article supports the server, so re-key the entry as 202.12.27.33.))

- Accepted into their suggested tiers as (auto), no source names them (41): 127.0.0.53, fd00::/8, 192.168.10.1, 192.168.3.1, 1.0.0.2, 10.0.2.15, 10.0.2.2, 10.0.2.3, 10.244.0.0/16, 10.42.0.1, 10.96.0.1, 10.96.0.10, 100.100.100.100, 100.100.100.200, 127.0.0.54, 127.0.1.1, 169.254.169.253, 169.254.169.254, 169.254.170.2, 170.247.170.2, 172.17.0.0/16, 172.17.0.1, 172.20.10.1, 180.76.76.76, 192.0.0.10, 192.0.0.170, 192.0.0.9, 192.168.122.1, 192.168.137.1, 192.168.4.1, 192.168.42.129, 192.168.43.1, 192.168.49.1, 192.168.56.1, 192.168.86.1, 192.175.48.0/24, 192.31.196.0/24, 192.33.4.12, 192.36.148.17, 192.5.5.241, 210.2.4.8.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/well-known-ip-address.md: 17.
- Left for you in the Inbox: 5 (0 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 1 the matcher can't key: ::).
