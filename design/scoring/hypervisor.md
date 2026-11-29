# Scoring: hypervisor (Name a hypervisor)

60 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 13 (22%) | 14 | 0 |
| leak | 5 (8%) | 5 | 0 |
| race | 3 (5%) | 3 | 0 |
| heisenbug | 38 (63%) | 37 | 0 |

Same tier as today: 59/60 (98%).

## Off-by-one (1)

VirtualBox 4.7 [8748c 16114q 31f 0s]

## Null pointer exception (13)

Hyper-V 4.1 [4481c 5567q 1f 0s], VMware Workstation 4.0 [0c 2073q 3f 0s], VMware ESXi 3.9 [0c 4094q 0f 0s], KVM 3.7 [4789c 434q 3f 0s], VMware Player 3.5 [0c 900q 1f 0s], QEMU 3.2 [6869c 4936q 55f 0s], VMware Fusion 3.2 [2313c 784q 4f 0s], VMware ESX Server 3.2 [5769c 0q 0f 0s], Xen 2.8 [3110c 0q 0f 0s], Parallels Desktop 2.8 [1637c 764q 1f 0s], Citrix XenServer 2.3 [0c 26q 0f 0s], VMware Server 2.2 [148c 523q 0f 0s], Parallels Workstation 2.2 [91c 0q 0f 0s]

## Memory leak (5)

Windows Virtual PC 1.9 [0c 484q 1f 0s], Microsoft Virtual Server 1.8 [162c 99q 0f 0s], Oracle VM Server 1.7 [0c 43q 0f 0s], HAXM 1.1 [0c 443q 3f 0s], QNX Hypervisor 0.7 [6388c 0q 0f 0s]

## Race condition (3)

Nutanix AHV 1.5 [4566c 0q 0f 0s], Firecracker 1.4 [1873c 0q 10f 0s], XCP-ng 1.3 [0c 17q 0f 0s]

## Heisenbug (38)

AWS Nitro hypervisor 1.5 [0c 0q 0f 0s], Xen Cloud Platform 1.4 [0c 0q 0f 0s], bhyve 1.3 [818c 5q 0f 0s], VMware GSX Server 1.2 [0c 0q 0f 0s], PowerVM 1.2 [0c 0q 0f 0s], XenExpress 1.1 [0c 0q 0f 0s], xhyve 1.1 [0c 0q 3f 0s], Cloud Hypervisor 1.1 [0c 0q 11f 0s], IBM PowerKVM 1.0 [0c 0q 0f 0s], z/VM 0.9 [363c 0q 0f 0s], Sun xVM Server 0.9 [0c 0q 0f 0s], ACRN 0.9 [0c 0q 0f 0s], Hafnium 0.8 [0c 0q 0f 0s], lguest 0.8 [26c 0q 0f 0s], crosvm 0.8 [0c 0q 4f 0s], NOVA 0.8 [0c 0q 0f 0s], Virtual Iron 0.7 [67c 0q 0f 0s], pKVM 0.7 [0c 0q 0f 0s], VM/370 0.7 [0c 0q 0f 0s], VM/ESA 0.7 [0c 0q 0f 0s], CP-67 0.6 [90c 0q 0f 0s], vmm(4) 0.6 [0c 0q 0f 0s], Logical Domains 0.6 [121c 0q 0f 0s], PikeOS 0.6 [500c 0q 0f 0s], Jailhouse 0.6 [0c 0q 0f 0s], LynxSecure 0.5 [0c 0q 0f 0s], NOVA microhypervisor 0.5 [0c 0q 0f 0s], HP Integrity VM 0.5 [0c 0q 0f 0s], Wind River Helix 0.4 [0c 0q 0f 0s], OKL4 0.4 [0c 0q 0f 0s], Bareflank 0.4 [0c 0q 0f 0s], CP-40 0.4 [0c 0q 0f 0s], INTEGRITY Multivisor 0.3 [0c 0q 0f 0s], XtratuM 0.3 [0c 0q 0f 0s], NVMM 0.3 [0c 0q 0f 0s], Gunyah 0.3 [0c 0q 0f 0s], Muen 0.0* [0c 0q 0f 0s], Xvisor 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
