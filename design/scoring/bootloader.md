# Scoring: bootloader (Name a bootloader)

63 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 9 (14%) | 9 | 0 |
| leak | 3 (5%) | 3 | 0 |
| race | 4 (6%) | 4 | 0 |
| heisenbug | 46 (73%) | 46 | 0 |

Same tier as today: 63/63 (100%).

## Off-by-one (1)

GRUB 4.7 [0c 2603q 40f 0s]

## Null pointer exception (9)

Windows Boot Manager 3.5 [0c 86q 0f 0s], SYSLINUX 2.9 [811c 159q 30f 0s], U-Boot 2.7 [0c 1308q 27f 0s], LILO 2.6 [0c 45q 18f 0s], NTLDR 2.6 [591c 23q 1f 87s], systemd-boot 2.2 [738c 77q 4f 0s], GRUB Legacy 2.2 [0c 69q 0f 0s], winload 2.1 [0c 0q 0f 0s], GRUB stage 1 2.0 [0c 0q 0f 0s]

## Memory leak (3)

pxeboot 1.6 [0c 609q 0f 0s], iPXE 1.5 [0c 64q 14f 2112s], Limine 1.3 [1094c 0q 22f 4002s]

## Race condition (4)

GRUB4DOS 1.7 [0c 16q 3f 0s], m1n1 1.4 [0c 0q 7f 4330s], barebox 1.0 [146c 10q 0f 0s], ZFSBootMenu 0.8 [0c 0q 4f 1173s]

## Heisenbug (46)

boot.efi 1.9 [0c 0q 0f 0s], Clover 1.9 [0c 0q 1f 0s], BootX 1.9 [0c 0q 0f 0s], shim 1.8 [0c 0q 0f 0s], OpenCore 1.8 [0c 0q 0f 0s], Smart Boot Manager 1.8 [0c 0q 0f 0s], aboot 1.7 [0c 0q 3f 16s], rEFInd 1.6 [1154c 0q 19f 0s], PXELINUX 1.6 [0c 0q 0f 0s], LOADLIN 1.6 [0c 0q 2f 0s], boot2 1.6 [0c 0q 0f 0s], Chameleon 1.5 [0c 0q 4f 0s], BootMagic 1.4 [0c 0q 0f 0s], pxegrub 1.4 [0c 0q 0f 0s], boot0 1.3 [0c 0q 1f 0s], boot1 1.3 [0c 0q 0f 0s], Etherboot 1.2 [0c 0q 1f 0s], rEFIt 1.2 [88c 0q 1f 0s], Quik 1.2 [13c 0q 0f 0s], MCUboot 1.2 [0c 0q 0f 0s], GRUB stage 1.5 1.1 [0c 0q 0f 0s], SILO 1.1 [0c 0q 0f 0s], Yaboot 1.1 [33c 0q 3f 0s], FreeLoader 1.1 [0c 0q 0f 0s], TrustedGRUB2 1.1 [0c 0q 1f 193s], Petitboot 1.0 [0c 0q 3f 0s], efilinux 1.0* [0c 0q 2f 0s], Plop Boot Manager 0.9 [114c 0q 1f 0s], OS/2 Boot Manager 0.9 [0c 0q 0f 0s], pygrub 0.9 [0c 0q 0f 0s], U-Boot SPL 0.9 [0c 0q 0f 0s], RedBoot 0.9 [132c 0q 0f 0s], XOSL 0.8 [138c 0q 0f 0s], bootblk 0.8 [0c 0q 0f 0s], ELILO 0.8 [0c 3q 8f 0s], RouterBOOT 0.8 [0c 0q 0f 0s], Gujin 0.7 [0c 0q 0f 0s], arcboot 0.7 [0c 0q 2f 0s], Cromwell 0.7 [0c 6q 3f 0s], Depthcharge 0.7 [0c 0q 1f 0s], MILO 0.6 [10c 0q 2f 0s], PALO 0.6 [0c 0q 4f 0s], gptboot 0.5 [0c 0q 0f 0s], arcload 0.5 [0c 0q 3f 0s], BeOS Boot Manager 0.3 [0c 0q 0f 0s], HP-UX ISL 0.3 [0c 0q 0f 0s]

## Recency: lifted one tier by a rise in the last two years

- Limine: Race condition -> Memory leak — hn "limine + boot": 7 in the two years to 2024-12, 26 since (18 of them in the last 12 months), by 6 people before and 20 since in 22 threads; wiki Limine_(bootloader): no recorded readers in 2024-11 under this or a former title, 1,094 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
