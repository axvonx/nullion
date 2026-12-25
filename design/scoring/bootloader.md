# Scoring: bootloader (Name a bootloader)

141 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 9 (6%) | 9 | 0 |
| leak | 4 (3%) | 4 | 0 |
| race | 5 (4%) | 5 | 0 |
| heisenbug | 122 (87%) | 122 | 0 |

Same tier as today: 141/141 (100%).

## Off-by-one (1)

GRUB 4.7 [0c 2603q 40f 0s 27p]

## Null pointer exception (9)

Windows Boot Manager 3.5 [0c 86q 0f 0s 6p], SYSLINUX 2.9 [811c 159q 30f 0s 16p], U-Boot 2.7 [0c 1308q 27f 0s 0p], LILO 2.6 [0c 45q 18f 0s 6p], NTLDR 2.6 [591c 23q 1f 87s 2p], systemd-boot 2.2 [738c 77q 4f 0s 60p], GRUB Legacy 2.2 [0c 69q 0f 0s 0p], winload 2.1 [0c 0q 0f 0s 1p], GRUB stage 1 2.0 [0c 0q 0f 0s 0p]

## Memory leak (4)

Clover 1.9 [0c 0q 1f 5171s 0p], pxeboot 1.6 [0c 609q 0f 0s 3p], iPXE 1.5 [0c 64q 14f 2112s 41p], Limine 1.3 [1094c 0q 22f 4002s 7p]

## Race condition (5)

GRUB4DOS 1.7 [0c 16q 3f 0s 3p], m1n1 1.4 [0c 0q 7f 4330s 23p], barebox 1.0 [146c 10q 0f 0s 4p], Micronucleus 0.8 [0c 0q 5f 1772s 0p], ZFSBootMenu 0.8 [0c 0q 4f 1173s 27p]

## Heisenbug (122)

boot.efi 1.9 [0c 0q 0f 0s 0p], BootX 1.9 [0c 0q 0f 0s 0p], shim 1.8 [0c 0q 0f 0s 0p], OpenCore 1.8 [0c 0q 0f 0s 0p], Smart Boot Manager 1.8 [0c 0q 0f 0s 0p], aboot 1.7 [0c 0q 3f 16s 0p], FreeBSD loader 1.6 [0c 0q 0f 0s 0p], rEFInd 1.6 [1154c 0q 19f 0s 0p], PXELINUX 1.6 [0c 0q 0f 0s 0p], LOADLIN 1.6 [0c 0q 2f 0s 8p], boot2 1.6 [0c 0q 0f 0s 0p], Chameleon 1.5 [0c 0q 4f 0s 0p], BootMagic 1.4 [0c 0q 0f 0s 0p], Easyboot 1.4 [0c 0q 1f 0s 0p], pxegrub 1.4 [0c 0q 0f 0s 0p], boot0 1.3 [0c 0q 1f 0s 0p], HBOOT 1.3 [0c 0q 0f 0s 1p], boot1 1.3 [0c 0q 0f 0s 0p], Etherboot 1.2 [0c 0q 1f 0s 2p], System Commander 1.2 [0c 0q 0f 0s 0p], rEFIt 1.2 [88c 0q 1f 0s 0p], Quik 1.2 [13c 0q 0f 0s 0p], OpenBSD boot 1.2 [0c 0q 0f 0s 0p], MCUboot 1.2 [0c 0q 0f 0s 8p], Optiboot 1.2 [0c 0q 0f 0s 0p], GRUB stage 1.5 1.1 [0c 0q 0f 0s 0p], SILO 1.1 [0c 0q 0f 0s 0p], TILO 1.1 [0c 0q 0f 0s 0p], ABL 1.1 [0c 0q 0f 0s 0p], TinyUF2 1.1 [0c 0q 0f 0s 0p], Yaboot 1.1 [33c 0q 3f 0s 3p], FreeLoader 1.1 [0c 0q 0f 0s 0p], TrustedGRUB2 1.1 [0c 0q 1f 193s 0p], Little Kernel 1.1 [0c 0q 0f 0s 0p], towboot 1.0 [0c 0q 0f 0s 0p], Grub2Win 1.0 [0c 0q 1f 0s 0p], Petitboot 1.0 [0c 0q 3f 0s 0p], EFIDroid 1.0 [0c 0q 0f 0s 0p], efilinux 1.0* [0c 0q 2f 0s 1p], BootIt Next Generation 1.0 [0c 0q 0f 0s 0p], XBL 1.0 [0c 0q 0f 0s 0p], Hekate 1.0 [0c 0q 0f 0s 0p], 9boot 0.9 [0c 0q 0f 0s 0p], BootMii 0.9 [0c 0q 0f 0s 0p], S-Boot 0.9 [0c 0q 0f 0s 0p], Plop Boot Manager 0.9 [114c 0q 1f 0s 0p], winresume.exe 0.9 [0c 0q 0f 0s 0p], Gumboot 0.9 [0c 0q 0f 0s 0p], FSBL 0.9 [0c 0q 0f 0s 0p], Acronis OS Selector 0.9 [0c 0q 0f 0s 1p], MLO 0.9 [0c 0q 0f 0s 0p], OS/2 Boot Manager 0.9 [0c 0q 0f 0s 0p], EMILE 0.9 [0c 0q 1f 28s 0p], PMON 0.9 [0c 0q 0f 0s 0p], fusée 0.9 [0c 0q 0f 0s 5p], pygrub 0.9 [0c 0q 0f 0s 0p], U-Boot SPL 0.9 [0c 0q 0f 0s 3p], RedBoot 0.9 [132c 0q 0f 0s 0p], CoLo 0.9 [0c 0q 0f 0s 0p], zipl 0.9 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Limine: Race condition -> Memory leak — hn "limine + boot": 7 in the two years to 2024-12, 26 since (18 of them in the last 12 months), by 6 people before and 20 since in 22 threads; wiki Limine_(bootloader): no recorded readers in 2024-11 under this or a former title, 1,094 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
