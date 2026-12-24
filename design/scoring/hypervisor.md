# Scoring: hypervisor (Name a hypervisor)

160 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 16 (10%) | 14 | 0 |
| leak | 10 (6%) | 15 | 0 |
| race | 9 (6%) | 43 | 0 |
| heisenbug | 124 (78%) | 87 | 0 |

Same tier as today: 114/160 (71%).

## Off-by-one (1)

VirtualBox 4.7 [8748c 16114q 31f 0s 336p]

## Null pointer exception (16)

Hyper-V 4.1 [4481c 5567q 1f 0s 0p], VMware Workstation 4.0 [0c 6174q 3f 0s 58p], VMware ESXi 3.9 [0c 4094q 0f 0s 77p], KVM 3.7 [4789c 434q 3f 0s 0p], VMware Player 3.5 [0c 900q 1f 0s 3p], QEMU 3.2 [6869c 4936q 55f 0s 1253p], VMware Fusion 3.2 [2313c 784q 4f 0s 44p], VMware ESX Server 3.2 [5769c 0q 0f 0s 3p], Microsoft Hyper-V Server 3.0 [0c 0q 0f 0s 0p], Xen 2.8 [3110c 0q 0f 0s 6p], Parallels Desktop 2.8 [1637c 764q 1f 0s 12p], Proxmox VE 2.5 [0c 1111q 0f 0s 950p], Citrix XenServer 2.3 [0c 26q 0f 0s 14p], VMware Server 2.2 [148c 523q 0f 0s 2p], Proxmox Virtual Environment 2.2 [13034c 0q 0f 0s 10p], Parallels Workstation 2.2 [91c 0q 0f 0s 0p]

## Memory leak (10)

Windows Virtual PC 1.9 [0c 484q 1f 0s 0p], Microsoft Virtual Server 1.8 [162c 99q 0f 0s 0p], Oracle VM Server 1.7 [0c 43q 0f 0s 8p], SmartOS 1.3 [0c 65q 0f 0s 68p], User Mode Linux 1.3 [0c 59q 1f 0s 36p], Blue Pill 1.3 [456c 57q 2f 0s 0p], HAXM 1.1 [0c 465q 3f 0s 0p], Terra 1.0 [0c 701q 0f 0s 0p], Disco 0.8 [0c 34q 1f 0s 0p], libkrun 0.3 [0c 0q 12f 0s 59p]

## Race condition (9)

AWS Nitro hypervisor 1.5 [0c 0q 0f 0s 43p], HyperKit 1.5 [0c 11q 0f 0s 4p], Firecracker 1.4 [1873c 0q 10f 0s 15p], XCP-ng 1.3 [0c 17q 0f 0s 41p], Cloud Hypervisor 1.1 [0c 0q 11f 0s 45p], pKVM 0.7 [0c 0q 0f 0s 33p], Cooperative Linux 0.6 [488c 0q 0f 0s 34p], Solo5 0.5 [0c 0q 1f 1026s 0p], Hyperlight 0.3 [0c 0q 1f 4875s 0p]

## Heisenbug (124)

UTM 1.8 [0c 0q 0f 0s 0p], Red Hat Virtualization 1.5 [333c 0q 0f 0s 2p], Virtual Server 2005 R2 1.5 [0c 6q 0f 0s 1p], Oracle VM Server for x86 1.5 [177c 0q 0f 0s 0p], Nutanix AHV 1.5 [0c 0q 0f 0s 0p], Xen Cloud Platform 1.4 [0c 0q 0f 0s 1p], Virtual PC 7 for Mac 1.2 [0c 0q 0f 0s 0p], VMware GSX Server 1.2 [0c 0q 0f 0s 1p], PowerVM 1.2 [0c 0q 0f 0s 7p], Huawei FusionCompute 1.2 [0c 0q 0f 0s 0p], Parallels Server for Mac 1.1 [0c 0q 0f 0s 0p], HyperBone 1.1 [0c 0q 0f 0s 0p], XenExpress 1.1 [0c 0q 0f 0s 0p], kHypervisor 1.1 [0c 0q 0f 0s 0p], xhyve 1.1 [0c 0q 3f 0s 2p], Parallels Workstation Extreme 1.1 [0c 0q 0f 0s 0p], Microsoft Virtual Server 2005 R2 1.1 [0c 0q 0f 0s 1p], Sun xVM 1.0 [0c 0q 0f 0s 0p], IBM PowerKVM 1.0 [0c 0q 0f 0s 0p], Boxy 1.0 [0c 0q 0f 0s 0p], z/VM 0.9 [363c 0q 0f 0s 13p], kvmtool 0.9 [0c 0q 4f 0s 1p], Sun xVM Server 0.9 [0c 0q 0f 0s 0p], ACRN 0.9 [0c 0q 0f 0s 0p], XenClient 0.9 [0c 0q 0f 0s 1p], CHARON 0.8 [0c 0q 0f 0s 0p], Hafnium 0.8 [0c 0q 0f 0s 0p], CP/CMS 0.8 [188c 0q 0f 0s 4p], lguest 0.8 [26c 0q 0f 0s 0p], Wind River Hypervisor 0.8 [0c 0q 0f 0s 0p], crosvm 0.8 [0c 0q 4f 0s 15p], NOVA 0.8 [0c 0q 0f 0s 1p], vkernel 0.8 [0c 0q 0f 0s 0p], Diosix 0.8 [0c 0q 0f 0s 0p], PR/SM 0.7 [0c 0q 0f 0s 2p], QNX Hypervisor 0.7 [0c 0q 0f 0s 4p], KQEMU 0.7 [0c 0q 1f 0s 1p], Virtual Iron 0.7 [67c 0q 0f 0s 0p], mythril 0.7 [0c 0q 0f 0s 0p], VM/370 0.7 [0c 0q 0f 0s 13p], Veertu Desktop 0.7 [0c 0q 0f 0s 1p], VM/ESA 0.7 [0c 0q 0f 0s 3p], hvpp 0.7 [0c 0q 0f 0s 0p], PHYP 0.7 [0c 0q 0f 0s 1p], SimpleVisor 0.7 [0c 0q 0f 0s 2p], Barbervisor 0.7 [0c 0q 0f 0s 0p], MicroV 0.6 [0c 0q 0f 0s 0p], orange_slice 0.6 [0c 0q 0f 0s 0p], CP-67 0.6 [90c 0q 0f 0s 0p], vmm(4) 0.6 [0c 0q 0f 0s 3p], Logical Domains 0.6 [121c 0q 0f 0s 4p], HP Integrity Virtual Machines 0.6 [0c 0q 0f 0s 0p], Cellular Disco 0.6 [0c 0q 0f 0s 0p], Sangfor aSV 0.6 [0c 0q 0f 0s 0p], SIMMON 0.6 [62c 0q 0f 0s 0p], Mentor Embedded Hypervisor 0.6 [0c 0q 0f 0s 0p], Palacios 0.6 [0c 0q 0f 0s 0p], H3C CAS 0.6 [0c 0q 0f 0s 0p], PikeOS 0.6 [500c 0q 0f 0s 3p], Oracle VM Server for SPARC 0.6 [0c 0q 0f 0s 1p] ...

## Recency: lifted one tier by a rise in the last two years

- libkrun: Race condition -> Memory leak — hn "libkrun": 7 in the two years to 2024-12, 86 since (70 of them in the last 12 months), by 7 people before and 59 since in 47 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
