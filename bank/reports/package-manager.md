# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: package manager, packages.

## package-manager

27 candidates; 10 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| IPS ⚠ counts said off-by-one | 4 | 8 | 32 | 0.92 | heisenbug | judge (override) | heisenbug | — |
| Composer | 0 | 11 | 159 | 0.80 | npe | counts | leak | — |
| npm | 0 | 91 | 140 | 0.80 | npe | counts | off-by-one | — |
| pip | 1 | 1 | 82 | 0.61 | npe | counts | off-by-one | — |
| Cargo | 0 | 4 | 19 | 0.56 | npe | counts | off-by-one | — |
| Spack | 0 | 5 | 9 | 0.53 | leak | judge | leak | — |
| apt | 4 | 1 | 5 | 0.49 | off-by-one | judge | off-by-one | — |
| Guix | 0 | 3 | 9 | 0.46 | race | judge | race | — |
| Synaptic | 0 | 2 | 5 | 0.36 | womm | pin | npe | — |
| nix | 0 | 1 | 11 | 0.35 | womm | pin | leak | — |
| rpm | 12 | 0 | 2 | 0.30 | race | counts | leak | — |
| Portage | 0 | 1 | 3 | 0.25 | leak | judge | leak | — |
| aptitude | 2 | 0 | 2 | 0.24 | womm | pin | npe | — |
| dnf | 2 | 0 | 1 | 0.20 | npe | judge | npe | — |
| dpkg | 2 | 0 | 1 | 0.20 | npe | judge | npe | — |
| Windows Installer | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| Homebrew | 0 | 0 | 1 | 0.06 | off-by-one | judge | off-by-one | — |
| akku | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| PackageKit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eepm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Emdebian Grip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vcpkg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stplr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| opam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| installp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pkgin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): IPS (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## package-manager
_Name a package manager_

Works on my machine:
- [ ] PackageKit
- [ ] aptitude
- [ ] Synaptic
- [ ] Akku
- [ ] stplr
- [ ] eepm
- [ ] Nix
- [ ] Guix
- [ ] Spack
- [ ] other: 

Bit Flip:
- [ ] akku
- [ ] eepm
- [ ] lix
- [ ] Akku
- [ ] stplr
- [ ] installp
- [ ] IPS
- [ ] pkgin
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 243 |
| harvest | done | 490 |
| filter | done | 140 |
| compare | done | 0 |
| escalate | done | 53 |
| merge | done | 11 |
| obvious | done | 32 |
| recall | failed | 80 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 17:02 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/package-manager.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (akku; aptitude, Synaptic, nix): the owner vets them
- scripts/bank/obvious-draft/package-manager.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 17, pass B kept 29 of 16247 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Cabal (design/recall/package-manager-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 43/68 answers have a verified link (63%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 68 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 26 | 26 |
| Memory leak | 8 | 8 |
| Race condition | 15 | 15 |
| Heisenbug | 13 | 13 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## package-manager
_Name a package manager_

Works on my machine:
- [ ] PackageKit
- [ ] aptitude
- [ ] Synaptic
- [ ] Akku
- [ ] stplr
- [ ] eepm
- [ ] Nix
- [ ] Guix
- [ ] Spack
- [ ] other: 

Bit Flip:
- [ ] akku
- [ ] eepm
- [ ] lix
- [ ] Akku
- [ ] stplr
- [ ] installp
- [ ] IPS
- [ ] pkgin
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 243 |
| harvest | done | 490 |
| filter | done | 140 |
| compare | done | 0 |
| escalate | done | 53 |
| merge | done | 11 |
| obvious | done | 32 |
| recall | done | 8 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 23 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:14 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Cabal.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/package-manager.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:13 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Quicklisp, OneGet, Npackd, AppGet.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/package-manager.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:19 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (68): Alire, APT-RPM, Alcatraz, Autopackage, Biicode, Bower, Corral, Shards, Cydia, EasyInstall, Enthought Canopy, Esy, Etlas, F-Droid, Helm, Hunter, Apache Ivy, LuaRocks, MSYS2, Mason, Meta Package Manager, MoonBit, Munki, Ninite, OPM, OpenPKG, PEAR, PETget, PiSi, Pacstall, Paket, Pamac, Puppy Package Manager, Qlot, ReaPack, RuckZuck, SMP/E, Sorcery, Tazpkg, Trizen, VPM, WAPT, ZYpp, apm, apt-cyg, basher, bpkg, clib, dep, dselect, Haxelib, jpm, jspm, netpkg, raco, rosdep, slapt-get, Smart, swaret, tlmgr, up2date, Unity Package Manager, vgo, WPKG, zef, Upkg, elm-get, upt.
- Folded into an existing answer as an alias (3): apk-tools -> apk, apt-get -> apt, emerge -> Portage.
- Rejected to design/inbox-rejected/package-manager.md: 8.
- Left for you in the Inbox: 20 (20 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:26 UTC (Sonnet; precision check 7/10, second sample 8/8; flagged (stayed in the Inbox): Stable (The tool is called pony-stable; bare 'Stable' is a generic English word and not how the manager is named. The alias pony-stable is the proper name, so this entry is mislabelled.); RepoFlow (RepoFlow is a package registry/repository manager, which the scope excludes (registries), though it appears on the Wikipedia list.); #inqlude (Listed on awesome-package-manager (Qt library archive), but the '#' makes it a spelling variant of inqlude; the bare name would be the entry. Rejecting this form.))

- Accepted into their suggested tiers as (auto), no source names them (15): Cask, DPM, Mix, PPM, Racket Packages, apt-build, Bun, Equo, PBI, pacm, Chromebrew, govendor, grt.frege, psc-package, smackage.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/package-manager.md: 10.
- Left for you in the Inbox: 16 (16 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 7/10; flagged (stayed in the Inbox): Stable (The real name is pony-stable; 'Stable' is a generic word and the bare alias is too generic/common English. Evidence lines for 'Stable' are namesakes.); RepoFlow (RepoFlow is an artifact repository/registry service, not a package manager. Registries are out per scope.); #inqlude (Listed as '#inqlude' with a stray hash; the real name is inqlude (Qt library archive/package tool). Spelling variant with punctuation; the leading # makes this entry malformed.))

- Accepted into their suggested tiers as (auto), no source names them (7): rebar3, deps.clj, main.actor, Automatix, Listaller, M23 software distribution system, Optware.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/package-manager.md: 3.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:17 UTC (Sonnet; its 9 unsure to Opus, which answered 8; precision check 6/7; flagged (stayed in the Inbox): Stable (The source lists 'pony-stable', the Pony language's package manager. The bare name 'Stable' is a generic English word, and the listed alias 'pony-stable' is the real name. Rejected as too generic.))

- Accepted into their suggested tiers as (auto), no source names them (6): CPM, PlatformIO, XPM, Rpmdrake, Ultimatix, Web Platform Installer.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/package-manager.md: 8.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:45 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (21): Stable, AppMan, Buckaroo, CPPAN, Conary, EasyBuild, Enstaller, Go modules, Paludis, Rudix, Tigerbrew, Zero Install, dports, opkg, pixi, pkgcore, portmaster, portupgrade, prt-get, sbopkg, tdnf.
- Folded into an existing answer as an alias (1): micromamba -> mamba.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/package-manager.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:47 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/10; flagged (stayed in the Inbox): Zebra (Zebra is a routing daemon, not a package manager. The Wikipedia hits are a programming language and namesakes, so this is unsupported by evidence.))

- Accepted into their suggested tiers as (auto), no source names them (35): Ansible Galaxy, Berkshelf, Devbox, Entware, FDNPKG, Flox, HaikuDepot, IRIX inst, KISS, Krew, Octopi, PCSI, PDM, RiscPkg, Rye, Sileo, Software Distributor, VMSINSTAL, Wally, Aqua, Aura, ipkg, Librarian-puppet, nala, pacaur, paru, pikaur, pipx, pkgman, pkgutils, pkgx, setld, vlt, yaourt, yay.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/package-manager.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:21 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): inst -> IRIX inst.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/package-manager.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
