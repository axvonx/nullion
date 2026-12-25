# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: boot.

## bootloader

33 candidates; 19 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| GRUB ⚠ counts said heisenbug | 10 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| LILO ⚠ counts said heisenbug | 29 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| U-Boot ⚠ counts said heisenbug | 32 | 2 | 4 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| SYSLINUX | 5 | 0 | 0 | 0.15 | off-by-one | judge | off-by-one | — |
| RedBoot | 5 | 0 | 0 | 0.15 | race | judge | race | — |
| ELILO | 3 | 0 | 0 | 0.12 | leak | judge | leak | — |
| rEFInd | 3 | 0 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| systemd-boot | 3 | 0 | 0 | 0.12 | npe | judge | npe | — |
| Etherboot | 2 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| iPXE | 1 | 1 | 1 | 0.06 | npe | judge | npe | — |
| Petitboot | 1 | 0 | 0 | 0.06 | womm | pin | npe | — |
| Yaboot | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| SILO | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| barebox | 1 | 0 | 0 | 0.06 | womm | pin | leak | — |
| PXELINUX | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Limine ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Quik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| aboot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MILO ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PALO | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| arcload ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| m1n1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Boot Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| NTLDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Clover | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| OpenCore ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BOOTX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| boot0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| boot2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TrustedGRUB2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZFSBootMenu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cromwell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| arcboot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): GRUB (counts said heisenbug, now off-by-one), LILO (counts said heisenbug, now off-by-one), U-Boot (counts said heisenbug, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## bootloader
_Name a bootloader_

Works on my machine:
- [ ] barebox
- [ ] Clover
- [ ] Petitboot
- [ ] Cromwell
- [ ] Quik
- [ ] SILO
- [ ] other: 

Bit Flip:
- [ ] PALO
- [ ] arcload
- [ ] Etherboot
- [ ] aboot
- [ ] m1n1
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 10 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 9 |
| obvious | done | 18 |
| recall | failed | 126 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: arcboot (I cannot confirm this exists as a named loader, so the strict rule says false. Tier would be plausible if it is real.).

## Pipeline report

Generated 2026-11-28 21:43 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/bootloader.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (PALO; barebox, Clover, Petitboot): the owner vets them
- scripts/bank/obvious-draft/bootloader.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 31, pass B kept 20 of 266 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | 58/58 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/bootloader-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 32/62 answers have a verified link (52%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 62 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 4 | 4 |
| Memory leak | 5 | 5 |
| Race condition | 15 | 15 |
| Heisenbug | 29 | 29 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## bootloader
_Name a bootloader_

Works on my machine:
- [ ] barebox
- [ ] Clover
- [ ] Petitboot
- [ ] Cromwell
- [ ] Quik
- [ ] SILO
- [ ] other: 

Bit Flip:
- [ ] PALO
- [ ] arcload
- [ ] Etherboot
- [ ] aboot
- [ ] m1n1
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 10 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 9 |
| obvious | done | 18 |
| recall | done | 6 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 30 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 04:39 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): Little Kernel (Little Kernel is the name of a small kernel project, which the scope excludes. Its bootloader use goes by 'LK', and the only evidence cited is a namesake article (Fuchsia) that does not support it.))

- Accepted into their suggested tiers as (auto), no source names them (1): Smart Boot Manager.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bootloader.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Little Kernel, Acronis OS Selector, Grub2Win, OpeniBoot, System Commander, wolfBoot.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bootloader.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bootloader.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bootloader.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:51 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 0/2; flagged (stayed in the Inbox): LinuxBoot (LinuxBoot is a firmware runtime that uses a Linux kernel as the boot payload in place of UEFI DXE; it is firmware, not a loader. It is listed in the Wikipedia comparison, but the scope puts firmware out. Tier would be heisenbug-level if kept.); Ventoy (Ventoy is a tool that creates multi-boot USB drives holding ISO images. That makes it an installer or live-image tool, which the scope excludes. It bundles GRUB2 and similar loaders but is not a loader itself. Tier 'Memory leak' would be plausible for a niche entry, but it does not apply here.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bootloader.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:11 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): AT91Bootstrap, FreeBSD loader, GAG, MLO, boot-132, kexecboot, winresume.exe, zfsboot, zipl.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bootloader.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:00 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 9/10; flagged (stayed in the Inbox): Ataboot (I can't confirm that a loader called Ataboot exists. It is likely an invented name, and the 'atari-bootstrap' alias suggests it was fabricated.))

- Accepted into their suggested tiers as (auto), no source names them (51): 9boot, 9load, ABL, APB, Air-Boot, Amiboot, BOOTBOOT, BootIt Next Generation, BootMii, CBoot, Caterina, Chimera, CoLo, EFIDroid, EMILE, Easyboot, Enoch, FSBL, HBOOT, Hekate, Hyper, Katapult, LLB, Lanzaboote, Micronucleus, MINIX boot monitor, OS2LDR, OpenBLT, Optiboot, PMON, Pure64, S-Boot, Simpleboot, Sprout, TILO, tboot, TinyUF2, TomatBoot, USBaspLoader, VMB, XBL, XPC Bootloader, XeLL, fusée, haiku_loader, hpux.efi, iBEC, iBSS, kboot, lk2nd, nvtboot.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bootloader.md: 4.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:33 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 8/10, second sample 4/7; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): arm9loaderhax (arm9loaderhax is a 3DS custom firmware exploit that hijacks the ARM9 boot chain. It is a hack and not a loader that boots an operating system, so it is out of scope. I cannot confirm it exists as a named loader.); Ventoy (Ventoy is a tool that creates bootable USB drives and multiboots ISO images, though it is listed on Wikipedia's Comparison of bootloaders. Under the scope it falls under installers, live images and rescue tooling, so it is not a loader itself. Its tier of Memory leak is also too common for such an entry.); boot9strap (boot9strap is a 3DS custom firmware installer/payload loaded by exploit, effectively custom firmware, not an OS bootloader; not clearly a loader by the scope.); NetBSD boot (Generic description of NetBSD's boot stage, not a distinct named loader; its real names are bootxx/boot (bootxx_ffsv1), so this is a prose-like label and a variant of other names.); SYSBOOT (Not a known bootloader by that name; the only evidence is a CONFIG.SYS namesake article. Unsure it exists as a loader, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (12): Ataboot, AFBoot-STM32, DELO, Gumboot, MXS Bootlets, OpenBSD boot, Ranish Partition Manager, SIBYL, YAMON, osloader, sash, towboot.
- Folded into an existing answer as an alias (2): ARMboot -> U-Boot, PPCBoot -> U-Boot.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bootloader.md: 3.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bootloader.md: 6.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
