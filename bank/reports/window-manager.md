# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: window manager.

## window-manager

48 candidates; 41 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Xmonad | 0 | 1 | 0 | 0.40 | womm | pin | npe | — |
| Scwm | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Swm | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Matchbox | 0 | 1 | 0 | 0.40 | race | judge | race | — |
| i3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| awesome ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Openbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| KWin ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Sway ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| dwm | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Mutter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Window Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Compiz ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Enlightenment ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fluxbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ratpoison | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Sawfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Motif Window Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blackbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IceWM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FVWM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CTWM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Olwm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Twm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vtwm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Metacity ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AfterStep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FLWM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PekWM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qvwm | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| WindowLab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wm2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Larswm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metisse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Notion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amiwm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ardent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DeskSpace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ultrix Window Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macintosh-Like Virtual Window Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cwm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Project Looking Glass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joe's Window Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Moksha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wlmaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual User Environment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VirtuaWin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## window-manager
_Name a window manager_

Works on my machine:
- [ ] ratpoison
- [ ] Ion
- [ ] Sawfish
- [ ] dwm
- [ ] Xmonad
- [ ] other: 

Bit Flip:
- [ ] Macintosh-Like Virtual Window Manager
- [ ] Visual User Environment
- [ ] Ultrix Window Manager
- [ ] Project Looking Glass
- [ ] Qvwm
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 75 |
| harvest | done | 8 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 8 |
| obvious | done | 20 |
| recall | failed | 69 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## window-manager
_Name a window manager_

Works on my machine:
- [ ] ratpoison
- [ ] Ion
- [ ] Sawfish
- [ ] dwm
- [ ] Xmonad
- [ ] other: 

Bit Flip:
- [ ] Macintosh-Like Virtual Window Manager
- [ ] Visual User Environment
- [ ] Ultrix Window Manager
- [ ] Project Looking Glass
- [ ] Qvwm
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 75 |
| harvest | done | 8 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 8 |
| obvious | done | 20 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 36 |
| precision | failed | 20 |
| report | pending |  |

## window-manager
_Name a window manager_

Works on my machine:
- [ ] ratpoison
- [ ] Ion
- [ ] Sawfish
- [ ] dwm
- [ ] Xmonad
- [ ] other: 

Bit Flip:
- [ ] Macintosh-Like Virtual Window Manager
- [ ] Visual User Environment
- [ ] Ultrix Window Manager
- [ ] Project Looking Glass
- [ ] Qvwm
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 75 |
| harvest | done | 8 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 8 |
| obvious | done | 20 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 36 |
| precision | failed | 0 |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: Velox (Only evidence is a disambiguation page that does not establish a window manager; cannot confirm membership from the batch.).

## Pipeline report

Generated 2026-11-29 15:31 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/window-manager.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Qvwm; ratpoison, dwm, Xmonad): the owner vets them
- scripts/bank/obvious-draft/window-manager.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 48, pass B kept 46 of 295 harvested lines |
| obvious coverage | PASS | 15/15 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: lwm (design/recall/window-manager-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 42/80 answers have a verified link (52%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 80 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 9 | 9 |
| Race condition | 19 | 19 |
| Heisenbug | 38 | 38 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## window-manager
_Name a window manager_

Works on my machine:
- [ ] ratpoison
- [ ] Ion
- [ ] Sawfish
- [ ] dwm
- [ ] Xmonad
- [ ] other: 

Bit Flip:
- [ ] Macintosh-Like Virtual Window Manager
- [ ] Visual User Environment
- [ ] Ultrix Window Manager
- [ ] Project Looking Glass
- [ ] Qvwm
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 75 |
| harvest | done | 8 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 8 |
| obvious | done | 20 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 36 |
| precision | done | 21 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:15 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): lwm.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/window-manager.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:20 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Beryl.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/window-manager.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:31 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (50): 2bwm, BadWM, Budgie WM, Cagebreak, EXWM, GWM, LeftWM, MIWM, Maewm, MangoWM, Niri, PWM, SwayFX, WMFS, Waimea, aewm, aewm++, Berry, dwl, echinus, eggwm, emwm, FrankenWM, goomwwm, hikari, japokwm, jay, Miracle-WM, Oroborus, piewm, Pinnacle, river-classic, sowm, subtle, sxwm, TinyWM, w9wm, Waybox, WMX, PyWM:, QLWM:, QuarkWM:, Ragnar, SithWM, XWEM:, atrium, cwc, dk, jbwm, karmen.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/window-manager.md: 1.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:29 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Weston, Cage, matwm2, dkwm, IonWL, woodland, wio.
- Folded into an existing answer as an alias (1): Enlightenment (E16) -> Enlightenment.
- Rejected to design/inbox-rejected/window-manager.md: 1.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:35 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): PlayWM (The listed string is 'PlayWM [ citation needed ]', a prose fragment with a Wikipedia annotation. The Comparison of X window managers page does list a PlayWM row, so it likely exists. But the unflagged name 'PlayWM' is a variant of the same entry, and I can't confirm it from the evidence given. Reject the entry as listed.))

- Accepted into their suggested tiers as (auto), no source names them (1): Canoe.
- Folded into an existing answer as an alias (2): eggwm-qt5 -> eggwm, ionwl-git -> IonWL.
- Rejected to design/inbox-rejected/window-manager.md: 2.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 03:04 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 3/10; flagged (stayed in the Inbox): https://github.com/igalmarino/pila (This is a URL, not a name. The project is pila, a Wayland compositor, but the URL string is not an answer.); ZWM: (The trailing colon is a scraping artifact. I cannot confirm ZWM as a real window manager from the evidence, and the form is a prose fragment.); GNOME Shell (GNOME Shell is the desktop shell of GNOME; its window manager is Mutter, which counts by its own name. The shell itself is a desktop environment component, out of scope.); https://github.com/codic12/worm (This is a URL, not a name. The project is worm, a real X11 window manager, but the URL string is an alias and not a proper answer.); https://github.com/mangowm/mango (This is a URL, not a name. The project is mango (MangoWM), a Wayland compositor, but the URL string is not an answer.); UDE (UDE (Unix Desktop Environment) is a desktop environment, which is out of scope. Its evidence is also only a URL alias.); https://github.com/jcs/progman (This is a URL, not a name. The project is progman, a Program Manager-style X11 window manager, but the URL string is not an answer.))

- Accepted into their suggested tiers as (auto), no source names them (3): GNOME Kiosk, PlayWM, steamcompmgr.
- Folded into an existing answer as an alias (1): OLWM/OLVWM -> olwm.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/window-manager.md: 2.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:08 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Treeland, Way Cooler, olvwm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/window-manager.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:26 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/window-manager.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 21:51 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/window-manager.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:43 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 7/10; flagged (stayed in the Inbox): Vivarium (Source line is just 'None'; Wikipedia article is a namesake (enclosure for animals). Can't confirm a window manager.); HashTWM (No source line and I can't confirm a window manager by this name exists; unsure, so reject.); Lipstick (Lipstick is a Sailfish/Nemo UI homescreen framework built on a Qt Wayland compositor; it is more shell than a named window manager, and the Wikipedia article is a namesake.))

- Accepted into their suggested tiers as (auto), no source names them (7): Mahogany, catwm, deepin-wm, dminiwm, Hildon Desktop, howm, ukwm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/window-manager.md: 1.
- Left for you in the Inbox: 11 (11 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 18:07 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 6/10; flagged (stayed in the Inbox): Lipstick (The Wikipedia article is about cosmetics. Lipstick is a Sailfish/Nemo UI framework, not a window manager.); hpwm (No source, and I am unsure it exists as a named window manager. HP's window manager was called vuewm/hpwm-like Motif variants, so it is unverifiable.); HashTWM (No source, and I cannot recall a window manager by this name; unsure it exists.); Vivarium (Source lines read 'None'; the Wikipedia article is about the enclosure, not a window manager. Not a known WM.))

- Accepted into their suggested tiers as (auto), no source names them (6): CLFSWM, FancyWM, Guile WM, katriawm, mcwm, windowchef.
- Folded into an existing answer as an alias (3): Deepin KWin -> KWin, sxmo-dwm -> dwm, ukui-kwin -> KWin.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/window-manager.md: 0.
- Left for you in the Inbox: 11 (11 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/window-manager.md: 11.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
