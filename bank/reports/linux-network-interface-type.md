# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: network.

## linux-network-interface-type

59 candidates; 20 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| CAN | 342 | 1778 | 118020 | 1.00 | off-by-one | counts | npe | — |
| bridge | 46 | 1205 | 5725 | 0.99 | off-by-one | counts | off-by-one | — |
| Ethernet | 131 | 852 | 340 | 0.89 | off-by-one | counts | off-by-one | — |
| team | 5 | 602 | 1718 | 0.85 | npe | counts | leak | — |
| bond | 54 | 208 | 422 | 0.83 | npe | counts | off-by-one | — |
| atm ⚠ counts said npe | 2 | 2383 | 96 | 0.70 | race | judge (override) | race | — |
| wlan | 0 | 693 | 321 | 0.68 | npe | counts | npe | — |
| tap | 5 | 105 | 289 | 0.66 | npe | counts | leak | — |
| ppp | 9 | 47 | 203 | 0.62 | npe | counts | npe | — |
| phonet ⚠ counts said npe | 3 | 95 | 195 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| 6lowpan | 3 | 200 | 31 | 0.55 | leak | counts | race | — |
| sit | 3 | 23 | 265 | 0.55 | leak | counts | race | — |
| VLAN ⚠ counts said leak | 36 | 37 | 18 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| slip ⚠ counts said leak | 1 | 54 | 109 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| dummy | 1 | 26 | 86 | 0.46 | leak | counts | leak | — |
| hsr ⚠ counts said leak | 2 | 32 | 38 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| loopback ⚠ counts said leak | 14 | 14 | 11 | 0.42 | off-by-one | judge (override) | off-by-one | — |
| gtp | 8 | 12 | 18 | 0.41 | leak | counts | race | — |
| fddi | 5 | 80 | 3 | 0.41 | leak | counts | race | — |
| tun | 8 | 8 | 18 | 0.39 | leak | counts | npe | — |
| gre | 5 | 9 | 13 | 0.36 | leak | counts | npe | — |
| amt | 2 | 6 | 30 | 0.35 | womm | pin | race | — |
| arcnet | 16 | 9 | 2 | 0.33 | leak | counts | race | — |
| macsec | 1 | 12 | 10 | 0.31 | race | counts | race | — |
| vxlan ⚠ counts said race | 5 | 10 | 2 | 0.28 | npe | judge (override) | npe | — |
| wireguard ⚠ counts said race | 0 | 8 | 17 | 0.28 | npe | judge (override) | npe | — |
| vrf | 7 | 1 | 11 | 0.28 | race | counts | race | — |
| geneve | 1 | 3 | 20 | 0.28 | race | counts | leak | — |
| eql | 1 | 2 | 10 | 0.23 | bitflip | pin | heisenbug | — |
| lowpan | 1 | 6 | 3 | 0.22 | heisenbug | judge | heisenbug | — |
| batadv | 1 | 6 | 2 | 0.20 | race | judge | race | — |
| rmnet | 4 | 1 | 3 | 0.19 | race | judge | race | — |
| pfcp | 0 | 3 | 6 | 0.18 | heisenbug | judge | heisenbug | — |
| vcan | 5 | 1 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| netkit | 0 | 7 | 1 | 0.15 | race | judge | race | — |
| ipip | 2 | 0 | 4 | 0.14 | race | judge | race | — |
| x25 | 1 | 3 | 0 | 0.11 | race | judge | race | — |
| IPoIB | 1 | 1 | 1 | 0.11 | leak | judge | leak | — |
| mctp | 8 | 0 | 0 | 0.11 | race | judge | race | — |
| xfrm | 3 | 0 | 1 | 0.11 | race | judge | race | — |
| macvlan | 2 | 1 | 0 | 0.09 | npe | judge | npe | — |
| vti | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| veth | 3 | 0 | 0 | 0.07 | npe | judge | npe | — |
| ovpn | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| bareudp | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| netdevsim | 1 | 0 | 0 | 0.03 | womm | pin | heisenbug | — |
| plip | 1 | 0 | 0 | 0.03 | womm | pin | heisenbug | — |
| ipvlan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ip6tnl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ip6gre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vxcan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vti6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| macvtap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nlmon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ifb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vsockmon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| virt_wifi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gretap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ieee802154 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): loopback (counts said leak, now off-by-one), VLAN (counts said leak, now off-by-one), wireguard (counts said race, now npe), vxlan (counts said race, now npe), hsr (counts said leak, now heisenbug), slip (counts said leak, now heisenbug), phonet (counts said npe, now heisenbug), atm (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## linux-network-interface-type
_Name a Linux network interface type_

Works on my machine:
- [ ] netdevsim
- [ ] ovpn
- [ ] amt
- [ ] plip
- [ ] netkit
- [ ] vsockmon
- [ ] vrf
- [ ] batman-adv
- [ ] sit
- [ ] ppp
- [ ] ipip
- [ ] other: 

Bit Flip:
- [ ] slip
- [ ] eql
- [ ] 6lowpan
- [ ] rionet
- [ ] phonet
- [ ] lowpan
- [ ] batman-adv
- [ ] xfrm
- [ ] arcnet
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 35 |
| harvest | done | 11 |
| filter | done | 65 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 12 |
| obvious | done | 27 |
| recall | failed | 150 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 18/20 also have an acceptable tier. Not members: IPoIB (Protocol name for IP over the infiniband link type (scope names it as an example under infiniband, not a separate type). A second name for the same type, so it's an alias, not an entry.), virt_wifi (A kernel driver name (drivers/net/wireless/virt_wifi.c). Drivers are out of scope; the type it presents is wlan.).

## Pipeline report

Generated 2026-11-28 21:52 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/linux-network-interface-type.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (eql; netdevsim, plip, amt): the owner vets them
- scripts/bank/obvious-draft/linux-network-interface-type.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 69, pass B kept 80 of 1690 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | 58/58 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/linux-network-interface-type-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 46/68 answers have a verified link (68%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 18/20 with acceptable tier |
| answer count | PASS | 68 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 11 | 11 |
| Race condition | 24 | 24 |
| Heisenbug | 15 | 15 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## linux-network-interface-type
_Name a Linux network interface type_

Works on my machine:
- [ ] netdevsim
- [ ] ovpn
- [ ] amt
- [ ] plip
- [ ] netkit
- [ ] vsockmon
- [ ] vrf
- [ ] batman-adv
- [ ] sit
- [ ] ppp
- [ ] ipip
- [ ] other: 

Bit Flip:
- [ ] slip
- [ ] eql
- [ ] 6lowpan
- [ ] rionet
- [ ] phonet
- [ ] lowpan
- [ ] batman-adv
- [ ] xfrm
- [ ] arcnet
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 35 |
| harvest | done | 11 |
| filter | done | 65 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 12 |
| obvious | done | 27 |
| recall | done | 12 |
| dupes | done | 0 |
| links | done | 28 |
| precision | done | 36 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:24 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-network-interface-type.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-network-interface-type.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:59 UTC (Sonnet; its 2 unsure to Opus, which answered 2; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-network-interface-type.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:37 UTC (Sonnet; its 3 unsure to Opus, which answered 3; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-network-interface-type.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:37 UTC (Sonnet; its 27 unsure to Opus, which answered 27; precision check 4/10, second sample 3/10; below 90%: every accepted line reviewed (5 more, 3 more flagged); flagged (stayed in the Inbox): AmneziaWG (A WireGuard fork/VPN project; its out-of-tree module uses the amneziawg link type but it is not a commonly named kernel type and no source confirms it.); KISS (KISS is a TNC framing protocol used via mkiss/line discipline, not a distinct ip link type; Wikipedia article is a namesake (algorithm).); NAN (Wi-Fi Aware NAN is a wireless interface mode/nl80211 iftype, not an ip link type; source lines are just nan data interface fragments.); Fibre Channel (Fibre Channel is a hardware/storage standard; IP over FC exists (fcnet) but it is not an ip link type; out of scope as bus/hardware standard.); WDS (Wireless Distribution System is a wireless operating mode (4-address mode), not a distinct interface type.); KNI (DPDK's Kernel NIC Interface is a DPDK out-of-tree module (rte_kni), deprecated and removed; not a commonly named Linux link type and no source.); LocalTalk (LocalTalk is a real link type (ltalk device, COPS driver) and a Wikipedia article exists, but it is a hardware standard, not a named ip link type in current kernel/iproute2. Under 'physical link types' it could count, but the evidence is weak.); IBSS (IBSS (ad-hoc) is a wireless interface mode in nl80211, not a device type; the source line is a mode.); CIPE (CIPE (cipcb) was an out-of-tree VPN driver, obsolete and not commonly named as an interface type; no source and the Wikipedia hit is a namesake.); IMQ (IMQ was an out-of-tree patch, not mainline, and is largely obsolete; from memory only. Not ip link type, so reject when unsure.); AP (Wi-Fi access point is an nl80211 interface mode, not an ip link type; the source line 'ap interface' is just a mode. Not a kind of device type.); Classical IP over ATM (A protocol/encapsulation (atmarp, clip0 device) from memory only, with no source; not an ip link type and not commonly named.); LANE (ATM LAN Emulation is a protocol layered on ATM; from memory only, no source, and not a named ip link type.); DLCI (A Frame Relay connection identifier is an instance identifier, not an interface type. The interface type is the 'dlci' device in the old frame relay driver, but DLCI itself names an ID/field. Reject.); OCB (OCB is a mac80211 wireless mode (Outside the Context of a BSS), an operating mode of a wlan interface rather than a distinct interface type; no source names it.); KLIPS (KLIPS is Openswan's IPsec stack (out-of-tree) that created ipsec0 devices; it's a stack/implementation, not a link type named by ip link. Unsure it counts and no source line.))

- Accepted into their suggested tiers as (auto), no source names them (9): 6pack, AP/VLAN, Cisco HDLC, P2P-device, bnep, bpqether, HIPPI, IEEE 1394, IrDA.
- Folded into an existing answer as an alias (2): CSLIP -> slip, PRP -> hsr.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-network-interface-type.md: 1.
- Left for you in the Inbox: 17 (17 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): BPQ Ethernet -> bpqether.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-network-interface-type.md: 16.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
