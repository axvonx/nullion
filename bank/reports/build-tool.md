# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: build.

## build-tool

44 candidates; 24 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| make | 175 | 295 | 11384 | 1.00 | off-by-one | counts | off-by-one | — |
| Just ⚠ counts said off-by-one | 45 | 36 | 1258 | 1.00 | race | judge (override) | race | — |
| Ant | 1 | 39 | 99 | 0.84 | npe | counts | off-by-one | — |
| Maven ⚠ counts said leak | 0 | 4 | 36 | 0.49 | off-by-one | judge (override) | off-by-one | — |
| kas ⚠ counts said leak | 0 | 5 | 14 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| CMake ⚠ counts said leak | 6 | 1 | 10 | 0.39 | off-by-one | judge (override) | off-by-one | — |
| Bazel | 0 | 5 | 5 | 0.35 | npe | judge | npe | — |
| Bam ⚠ counts said leak | 0 | 2 | 10 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| muon | 0 | 0 | 37 | 0.32 | race | counts | heisenbug | — |
| Mage | 0 | 1 | 13 | 0.31 | race | counts | heisenbug | — |
| Rebar | 0 | 2 | 4 | 0.26 | race | judge | race | — |
| redo | 1 | 0 | 10 | 0.24 | womm | pin | heisenbug | — |
| GN | 0 | 0 | 14 | 0.24 | race | counts | race | — |
| Kbuild ⚠ counts said heisenbug | 78 | 0 | 0 | 0.20 | leak | judge (override) | leak | — |
| Qbs | 0 | 0 | 8 | 0.19 | race | judge | race | — |
| remake | 0 | 2 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| Boost.Build | 0 | 2 | 1 | 0.18 | race | judge | race | — |
| Waf | 0 | 0 | 4 | 0.14 | womm | pin | heisenbug | — |
| Ninja | 3 | 0 | 1 | 0.13 | npe | judge | npe | — |
| NAnt | 0 | 0 | 3 | 0.12 | race | judge | race | — |
| Meson | 0 | 0 | 2 | 0.10 | npe | judge | npe | — |
| SCons | 0 | 1 | 0 | 0.08 | npe | judge | npe | — |
| EasyBuild | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Automake | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| samurai | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Autoconf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Libtool ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BuildStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bmake ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GYP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Premake ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rebar3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leiningen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Imake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| icmake | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Justbuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mk-configure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xmake ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pmake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pdpmake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FoBiS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rolldown ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cargo-make ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| node-gyp ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): CMake (counts said leak, now off-by-one), Maven (counts said leak, now off-by-one), Bam (counts said leak, now heisenbug), Kbuild (counts said heisenbug, now leak), kas (counts said leak, now heisenbug), Just (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## build-tool
_Name a build tool_

Works on my machine:
- [ ] Waf
- [ ] Premake
- [ ] BuildStream
- [ ] BSD make
- [ ] redo
- [ ] samurai
- [ ] muon
- [ ] Samurai
- [ ] Mage
- [ ] other: 

Bit Flip:
- [ ] Imake
- [ ] icmake
- [ ] mk-configure
- [ ] Bam
- [ ] FoBiS
- [ ] pdpmake
- [ ] fobis
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 725 |
| harvest | done | 12 |
| filter | done | 92 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 11 |
| obvious | done | 23 |
| recall | failed | 64 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Just (Command runner for recipes, not a dependency-driven build tool; the scope asks for build-oriented task runners. It is also a common English word, so it is too generic as a name.).

## Pipeline report

Generated 2026-11-28 19:37 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/build-tool.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (icmake; redo, Waf): the owner vets them
- scripts/bank/obvious-draft/build-tool.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 59, pass B kept 58 of 1719 harvested lines |
| obvious coverage | PASS | 14/14 obvious answers accepted; skipped: make (its names match 2 different answers) |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/build-tool-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 26/79 answers have a verified link (33%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 79 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 18 | 18 |
| Memory leak | 6 | 6 |
| Race condition | 24 | 24 |
| Heisenbug | 24 | 24 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## build-tool
_Name a build tool_

Works on my machine:
- [ ] Waf
- [ ] Premake
- [ ] BuildStream
- [ ] BSD make
- [ ] redo
- [ ] samurai
- [ ] muon
- [ ] Samurai
- [ ] Mage
- [ ] other: 

Bit Flip:
- [ ] Imake
- [ ] icmake
- [ ] mk-configure
- [ ] Bam
- [ ] FoBiS
- [ ] pdpmake
- [ ] fobis
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 725 |
| harvest | done | 12 |
| filter | done | 92 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 11 |
| obvious | done | 23 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 75 |
| precision | done | 43 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:19 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): BitBake, zc.buildout, DUB, FASTBuild, Phing, xbuild, B2, build2.
- Folded into an existing answer as an alias (3): GNU Autotools -> Autoconf, MPW Make -> make, slibtool -> Libtool.
- Rejected to design/inbox-rejected/build-tool.md: 2.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Maak, Altair FlowTracer, OpenMake Meister, Autotools, netsurf-buildsystem.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/build-tool.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:33 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Buildroot, OpenEmbedded, melange, ASDF, Blade, LTIB.
- Folded into an existing answer as an alias (1): GNU Build System -> Autotools.
- Rejected to design/inbox-rejected/build-tool.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:07 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 0/1; flagged (stayed in the Inbox): Yocto Project (Yocto Project is an umbrella project for building embedded Linux distributions, not a single build tool; its build engine is BitBake (the actual build tool), so Yocto is not a named program that drives builds. Listed in Wikipedia's Build automation category, but that shows existence, not scope fit. If kept, tier would be race or heisenbug, not leak.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): OpenWrt Buildroot -> Buildroot.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/build-tool.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:12 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Browserify, Cake, FAKE, xmkmf.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/build-tool.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:35 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (52): Amper, Bach, Bloop, Broccoli, Brunch, BuildXL, Cook, Earthly, ElectricAccelerator, FTJam, FinalBuilder, FlubuCore, GPRbuild, Genie, Invoke, Invoke-Build, Jake, Kati, Kobalt, Lage, MMK, MMS, NUKE, Opus Make, Paver, PlatformIO, Pynt, Rspack, Rush, Sharpmake, Siso, Snowpack, Soong, Swift Package Manager, Task, Tuist, Tundra, Turbopack, Unreal Build Tool, Vesta, Visual Build, catkin, clearmake, colcon, doit, erlang.mk, jom, makepp, moon, ndk-build, ocamlbuild, psake.
- Folded into an existing answer as an alias (1): Blaze -> Bazel.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/build-tool.md: 1.
- Left for you in the Inbox: 4 (3 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): Electric Make -> ElectricAccelerator, Visual Build Professional -> Visual Build.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/build-tool.md: 1.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
