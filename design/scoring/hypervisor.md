# Scoring: hypervisor (Name a hypervisor)

59 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 13 (22%) | 13 | 0 |
| leak | 4 (7%) | 4 | 0 |
| race | 5 (8%) | 2 | 0 |
| heisenbug | 36 (61%) | 39 | 0 |

Same tier as today: 56/59 (95%).

## Off-by-one (1)

VirtualBox 4.7 [8748c 16114q 31f 0s 336p]

## Null pointer exception (13)

Hyper-V 4.1 [4481c 5567q 1f 0s 0p], VMware Workstation 4.0 [0c 2073q 3f 0s 58p], VMware ESXi 3.9 [0c 4094q 0f 0s 77p], KVM 3.7 [4789c 434q 3f 0s 0p], VMware Player 3.5 [0c 900q 1f 0s 3p], QEMU 3.2 [6869c 4936q 55f 0s 1253p], VMware Fusion 3.2 [2313c 784q 4f 0s 44p], VMware ESX Server 3.2 [5769c 0q 0f 0s 3p], Xen 2.8 [3110c 0q 0f 0s 6p], Parallels Desktop 2.8 [1637c 764q 1f 0s 12p], Citrix XenServer 2.3 [0c 26q 0f 0s 14p], VMware Server 2.2 [148c 523q 0f 0s 2p], Parallels Workstation 2.2 [91c 0q 0f 0s 0p]

## Memory leak (4)

Windows Virtual PC 1.9 [0c 484q 1f 0s 0p], Microsoft Virtual Server 1.8 [162c 99q 0f 0s 0p], Oracle VM Server 1.7 [0c 43q 0f 0s 8p], HAXM 1.1 [0c 443q 3f 0s 0p]

## Race condition (5)

AWS Nitro hypervisor 1.5 [0c 0q 0f 0s 43p], Firecracker 1.4 [1873c 0q 10f 0s 15p], XCP-ng 1.3 [0c 17q 0f 0s 41p], Cloud Hypervisor 1.1 [0c 0q 11f 0s 45p], pKVM 0.7 [0c 0q 0f 0s 33p]

## Heisenbug (36)

Nutanix AHV 1.5 [0c 0q 0f 0s 0p], Xen Cloud Platform 1.4 [0c 0q 0f 0s 1p], VMware GSX Server 1.2 [0c 0q 0f 0s 1p], PowerVM 1.2 [0c 0q 0f 0s 7p], XenExpress 1.1 [0c 0q 0f 0s 0p], xhyve 1.1 [0c 0q 3f 0s 2p], IBM PowerKVM 1.0 [0c 0q 0f 0s 0p], z/VM 0.9 [363c 0q 0f 0s 13p], Sun xVM Server 0.9 [0c 0q 0f 0s 0p], ACRN 0.9 [0c 0q 0f 0s 0p], Hafnium 0.8 [0c 0q 0f 0s 0p], lguest 0.8 [26c 0q 0f 0s 0p], crosvm 0.8 [0c 0q 4f 0s 15p], NOVA 0.8 [0c 0q 0f 0s 1p], QNX Hypervisor 0.7 [0c 0q 0f 0s 4p], Virtual Iron 0.7 [67c 0q 0f 0s 0p], VM/370 0.7 [0c 0q 0f 0s 13p], VM/ESA 0.7 [0c 0q 0f 0s 3p], CP-67 0.6 [90c 0q 0f 0s 0p], vmm(4) 0.6 [0c 0q 0f 0s 3p], Logical Domains 0.6 [121c 0q 0f 0s 4p], PikeOS 0.6 [500c 0q 0f 0s 3p], Jailhouse 0.6 [0c 0q 0f 0s 0p], LynxSecure 0.5 [0c 0q 0f 0s 1p], NOVA microhypervisor 0.5 [0c 0q 0f 0s 1p], HP Integrity VM 0.5 [0c 0q 0f 0s 0p], Wind River Helix 0.4 [0c 0q 0f 0s 0p], OKL4 0.4 [0c 0q 0f 0s 6p], Bareflank 0.4 [0c 0q 0f 0s 0p], CP-40 0.4 [0c 0q 0f 0s 1p], INTEGRITY Multivisor 0.3 [0c 0q 0f 0s 0p], XtratuM 0.3 [0c 0q 0f 0s 0p], NVMM 0.3 [0c 0q 0f 0s 1p], Gunyah 0.3 [0c 0q 0f 0s 0p], Muen 0.0* [0c 0q 0f 0s 0p], Xvisor 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
