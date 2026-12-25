# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: hypervisor, virtual machine monitor, virtualization, virtual machine, VMM.

## hypervisor

29 candidates; 10 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| KVM | 215 | 52 | 33 | 1.00 | off-by-one | counts | off-by-one | — |
| Xen | 46 | 145 | 27 | 1.00 | off-by-one | counts | off-by-one | — |
| QEMU | 23 | 16 | 30 | 0.97 | off-by-one | counts | npe | — |
| ACRN | 14 | 3 | 4 | 0.53 | leak | counts | race | — |
| Firecracker | 0 | 5 | 8 | 0.52 | npe | judge | npe | — |
| Hyper-V ⚠ counts said leak | 41 | 2 | 2 | 0.49 | off-by-one | judge (override) | off-by-one | — |
| Cloud Hypervisor | 0 | 3 | 4 | 0.39 | leak | judge | leak | — |
| VirtualBox | 0 | 2 | 5 | 0.37 | off-by-one | judge | off-by-one | — |
| Jailhouse | 1 | 1 | 4 | 0.33 | leak | judge | leak | — |
| VMware Workstation | 0 | 4 | 1 | 0.31 | npe | judge | npe | — |
| VMware ESXi | 0 | 1 | 3 | 0.26 | off-by-one | judge | off-by-one | — |
| pKVM | 7 | 0 | 2 | 0.24 | race | judge | race | — |
| Xvisor | 0 | 2 | 1 | 0.24 | womm | pin | leak | — |
| VM/370 | 0 | 3 | 0 | 0.20 | race | judge | race | — |
| Hafnium | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| lguest | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Muen | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| crosvm | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| bhyve | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| HAXM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NVMM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Parallels Desktop ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Windows Virtual PC ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bareflank ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CP-67 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PikeOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Denali | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| NOVA microhypervisor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWS Nitro hypervisor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Hyper-V (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## hypervisor
_Name a hypervisor_

Works on my machine:
- [ ] bhyve
- [ ] Firecracker
- [ ] Xvisor
- [ ] QEMU
- [ ] other: 

Bit Flip:
- [ ] Denali
- [ ] CP-67
- [ ] Muen
- [ ] HAXM
- [ ] ACRN
- [ ] pKVM
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 443 |
| harvest | done | 10 |
| filter | done | 63 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 11 |
| obvious | done | 40 |
| recall | failed | 100 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## hypervisor
_Name a hypervisor_

Works on my machine:
- [ ] bhyve
- [ ] Firecracker
- [ ] Xvisor
- [ ] QEMU
- [ ] other: 

Bit Flip:
- [ ] Denali
- [ ] CP-67
- [ ] Muen
- [ ] HAXM
- [ ] ACRN
- [ ] pKVM
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 443 |
| harvest | done | 10 |
| filter | done | 63 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 11 |
| obvious | done | 40 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 9 |
| precision | pending |  |
| report | pending |  |

## hypervisor
_Name a hypervisor_

Works on my machine:
- [ ] bhyve
- [ ] Firecracker
- [ ] Xvisor
- [ ] QEMU
- [ ] other: 

Bit Flip:
- [ ] Denali
- [ ] CP-67
- [ ] Muen
- [ ] HAXM
- [ ] ACRN
- [ ] pKVM
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 443 |
| harvest | done | 10 |
| filter | done | 63 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 11 |
| obvious | done | 40 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 557 |
| precision | pending |  |
| report | pending |  |

## hypervisor
_Name a hypervisor_

Works on my machine:
- [ ] bhyve
- [ ] Firecracker
- [ ] Xvisor
- [ ] QEMU
- [ ] other: 

Bit Flip:
- [ ] Denali
- [ ] CP-67
- [ ] Muen
- [ ] HAXM
- [ ] ACRN
- [ ] pKVM
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 443 |
| harvest | done | 10 |
| filter | done | 63 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 11 |
| obvious | done | 40 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 553 |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 19:43 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/hypervisor.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Denali; bhyve, Xvisor): the owner vets them
- scripts/bank/obvious-draft/hypervisor.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 29, pass B kept 11 of 664 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/hypervisor-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 41/61 answers have a verified link (67%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 9 | 9 |
| Race condition | 12 | 12 |
| Heisenbug | 20 | 20 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## hypervisor
_Name a hypervisor_

Works on my machine:
- [ ] bhyve
- [ ] Firecracker
- [ ] Xvisor
- [ ] QEMU
- [ ] other: 

Bit Flip:
- [ ] Denali
- [ ] CP-67
- [ ] Muen
- [ ] HAXM
- [ ] ACRN
- [ ] pKVM
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 443 |
| harvest | done | 10 |
| filter | done | 63 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 11 |
| obvious | done | 40 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 27 |
| precision | done | 21 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:20 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): SubVirt (SubVirt is a proof-of-concept VM-based rootkit, not a general hypervisor, though listed on the Hypervisor page; malware, not a hypervisor product.))

- Accepted into their suggested tiers as (auto), no source names them (22): KQEMU, Blue Pill, CHARON, CP/CMS, Cooperative Linux, HP Integrity Virtual Machines, Oracle VM Server for SPARC, Microsoft Hyper-V Server, Microsoft Virtual Server 2005 R2, Oracle VM Server for x86, PR/SM, Parallels Server for Mac, Parallels Workstation Extreme, Proxmox VE, RTS Hypervisor, TRANGO Virtual Processors, VM/XA, Virtual PC 7 for Mac, Virtual Server 2005 R2, VirtualLogix VLX, Wind River Hypervisor, XenClient.
- Folded into an existing answer as an alias (12): Connectix Virtual PC -> Windows Virtual PC, VM/CMS -> VM/370, VMware ESX Server 2.5.3 -> VMware ESXi, VMware ESX Server 3.0 -> VMware ESXi, VMware ESX Server 4.0 -> VMware ESXi, VMware ESXi 5.5 -> VMware ESXi, VMware Fusion 2.0 -> VMware Fusion, VMware Player 15.0 -> VMware Player, VMware Workstation 5.5 -> VMware Workstation, VMware Workstation 6.0 -> VMware Workstation, VMware Workstation 7.0 and 8.0 -> VMware Workstation, Virtual PC 2007 -> Windows Virtual PC.
- Rejected to design/inbox-rejected/hypervisor.md: 3.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (5): Hyper-V Server 2008 R2 -> Hyper-V, Microsoft Hyper-V Server 2008 R2 -> Hyper-V, Microsoft Hyper-V Server 2012 R2 -> Hyper-V, Microsoft Hyper-V Server 2012 -> Hyper-V, Microsoft Hyper-V Server 2016 -> Hyper-V.
- Rejected to design/inbox-rejected/hypervisor.md: 0.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:18 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): User Mode Linux, IBM CP-40, IBM M44/44X.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hypervisor.md: 0.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): SmartOS, VxWorks MILS Platform.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hypervisor.md: 2.
- Left for you in the Inbox: 15 (15 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:56 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 8/10; flagged (stayed in the Inbox): Merge (Merge (software) is a Windows-on-Unix compatibility layer (Locus Merge), not a hypervisor; it is a disambiguation page and the name is a generic English word.); Win4Lin (Win4Lin ran Windows apps on Linux through a modified QEMU/kernel approach; its Wikipedia listing is only as discontinued Linux software, and it is closer to a compatibility product than a named hypervisor.))

- Accepted into their suggested tiers as (auto), no source names them (8): vkernel, SIMMON, SVISTA, Red Hat Virtualization, Sun xVM, EmbeddedXEN, Proxmox Virtual Environment, UTM.
- Folded into an existing answer as an alias (2): VMware Infrastructure -> VMware ESXi, VMware vSphere -> VMware ESXi.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hypervisor.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:31 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): BitVisor, Bromium Microvisor, Disco, HyperKit, Palacios, SeKVM, SimpleVisor.
- Folded into an existing answer as an alias (1): SVISTA 2004 -> SVISTA.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hypervisor.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:09 UTC (Sonnet; its 1 unsure to Opus, which answered 1; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): VMware -> VMware Workstation.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hypervisor.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:09 UTC (Sonnet; its 20 unsure to Opus, which answered 17; precision check 9/10; flagged (stayed in the Inbox): Win4Lin (Win4Lin is a Windows-on-Linux product (Wikipedia: Category:Virtualization software), but it's a hosted Windows compatibility layer, not clearly a hypervisor; Win4Lin Pro is a virtualization product though. Evidence is weak on it being a VMM; reject as unsure.))

- Accepted into their suggested tiers as (auto), no source names them (60): Alioth, Amdahl Multiple Domain Facility, Bao, COQOS Hypervisor, Cellular Disco, CertiKOS, CloudVisor, Diosix, Dragonball, H3C CAS, Hedron, Hitachi Virtage, Huawei FusionCompute, HyperPlatform, Hyperlight, Mac-on-Linux, Mentor Embedded Hypervisor, OpenVMM, PHYP, Propolis, Qualcomm Hypervisor Execution Environment, Uhyve, Salus, Samsung RKP, Sangfor aSV, SecVisor, StratoVirt, Terra, TrustVisor, VOSYSmonitor, Veertu Desktop, Vitriol, VxWorks Hypervisor, XMHF, hvisor, hvpp, kvmtool, libkrun, Solo5, Barbervisor, Boxy, GiantVM, HyperBone, Intel HAXM, MemoryRanger, MicroV, MiniVisorPkg, NoirVisor, SimpleSvm, VivienneVMM, applepie, gbhv, illusion-rs, kHypervisor, mythril, napoca, orange_slice, Ramooflax, rustyvisor, zpp_hypervisor.
- Folded into an existing answer as an alias (1): Azure Hypervisor -> Hyper-V.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hypervisor.md: 5.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Multiple Domain Facility -> Amdahl Multiple Domain Facility.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hypervisor.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
