# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: GUI, widget toolkit, user interface, windowing.

## gui-toolkit

65 candidates; 46 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Intuition ⚠ counts said off-by-one | 1 | 74 | 378 | 1.00 | race | judge (override) | race | — |
| Win32 | 1 | 13 | 10 | 0.80 | npe | counts | npe | — |
| ReAction GUI ⚠ counts said npe | 0 | 16 | 76 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Ultimate++ ⚠ counts said npe | 1 | 2 | 141 | 0.76 | race | judge (override) | race | — |
| GEOS ⚠ counts said npe | 0 | 15 | 40 | 0.74 | heisenbug | judge (override) | heisenbug | — |
| Motif | 0 | 9 | 39 | 0.67 | npe | counts | npe | — |
| Swing | 0 | 7 | 29 | 0.61 | npe | counts | off-by-one | — |
| Harmony ⚠ counts said npe | 0 | 8 | 13 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Tkinter ⚠ counts said leak | 0 | 7 | 14 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| Qt ⚠ counts said leak | 0 | 8 | 10 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| Windows Forms | 0 | 3 | 9 | 0.41 | npe | judge | npe | — |
| GEM | 0 | 4 | 4 | 0.38 | heisenbug | judge | heisenbug | — |
| XForms | 0 | 3 | 1 | 0.26 | heisenbug | judge | heisenbug | — |
| Kivy | 0 | 1 | 2 | 0.20 | race | judge | race | — |
| Windows Presentation Foundation | 0 | 3 | 0 | 0.20 | npe | judge | npe | — |
| NTK | 0 | 0 | 6 | 0.18 | heisenbug | judge | heisenbug | — |
| GTK | 0 | 1 | 1 | 0.16 | off-by-one | judge | off-by-one | — |
| XView | 0 | 1 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Fudgets | 0 | 2 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| JavaFX | 0 | 0 | 3 | 0.13 | npe | judge | npe | — |
| JUCE | 0 | 0 | 2 | 0.10 | leak | judge | leak | — |
| Open Interface | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Prima | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| wxWidgets | 0 | 1 | 0 | 0.10 | off-by-one | judge | off-by-one | — |
| IUP | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| FLTK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Foundation Class Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Abstract Window Toolkit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Standard Widget Toolkit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Avalonia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dear ImGui ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nuklear ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOX toolkit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fyne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GNUstep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows UI Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| X Athena Widgets ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X Toolkit Intrinsics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Template Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Object Windows Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OLIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MoOLIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OPEN LOOK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SunView ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LessTif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magic User Interface ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zinc Application Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XVT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Foundation Classes | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| PowerPlant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lightweight User Interface Toolkit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NanoGUI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CopperSpice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Redkite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hyprtoolkit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CEGUI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microwindows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AppKit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OpenStep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lazarus LCL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hildon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zune ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MyGUI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kirigami ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Qt (counts said leak, now off-by-one), Tkinter (counts said leak, now off-by-one), Ultimate++ (counts said npe, now race), ReAction GUI (counts said npe, now heisenbug), Harmony (counts said npe, now heisenbug), GEOS (counts said npe, now heisenbug), Intuition (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## gui-toolkit
_Name a GUI toolkit_

Works on my machine:
- [ ] Motif
- [ ] Dear ImGui
- [ ] FLTK
- [ ] Tk
- [ ] SWT
- [ ] OpenStep
- [ ] other: 

Bit Flip:
- [ ] XView
- [ ] Fudgets
- [ ] Prima
- [ ] Zinc Application Framework
- [ ] GEOS
- [ ] XForms
- [ ] Internet Foundation Classes
- [ ] Hildon
- [ ] LessTif
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 23 |
| harvest | done | 2 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 30 |
| aliases | done | 11 |
| recall | done | 76 |
| links | done | 0 |
| precision | done | 9 |
| search | failed | 3 |
| report | pending |  |

## gui-toolkit
_Name a GUI toolkit_

Works on my machine:
- [ ] Motif
- [ ] Dear ImGui
- [ ] FLTK
- [ ] Tk
- [ ] SWT
- [ ] OpenStep
- [ ] other: 

Bit Flip:
- [ ] XView
- [ ] Fudgets
- [ ] Prima
- [ ] Zinc Application Framework
- [ ] GEOS
- [ ] XForms
- [ ] Internet Foundation Classes
- [ ] Hildon
- [ ] LessTif
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 23 |
| harvest | done | 2 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 30 |
| aliases | done | 11 |
| recall | done | 76 |
| links | done | 0 |
| precision | done | 9 |
| search | failed | 1 |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 19:21 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/gui-toolkit.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Internet Foundation Classes; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/gui-toolkit.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 84, pass B kept 84 of 1754 harvested lines |
| obvious coverage | PASS | 18/18 obvious answers accepted |
| head recall | PASS | head 20/23 well-known probe answers playable (87%, bar 80% for claude-sonnet-5-5); all depths 45/70 (64%); 0 Inbox-only, 25 added to the Inbox; misses: libui, Carbon, Haiku Interface Kit, Be API, VCL, FireMonkey, .NET MAUI, Uno Platform, Compose Multiplatform, egui, raygui, InterViews ... (design/recall/gui-toolkit-probe.md) |
| link coverage | PASS | 50/63 answers have an article (50 found now) (79%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 63 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 7 | 7 |
| Race condition | 13 | 13 |
| Heisenbug | 27 | 27 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 29.

Source gaps (report only, adopting a source is the owner's call): 27 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/gui-toolkit.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Internet Foundation Classes**: first: Netscape's IFC was merged with Sun's work in 1997 to create the Java Foundation Classes, becoming the basis of Swing.
- **Works on my machine: none**: No candidate passes all three tests: Motif, Dear ImGui, Tk and SWT are sincere answers for a tech-literate player, and FLTK, OpenStep and the rest have no joke or in-joke reputation that players use to signal.

Contenders:

- Bit Flip: Harmony: other: Harmony was started during the late-1990s KDE licensing dispute to provide a free Qt clone and was abandoned after Trolltech moved Qt to the open-source QPL in 1998 and later the GPL.
- Bit Flip: Fudgets: first: Fudgets, created by Thomas Hallgren and Magnus Carlsson at Chalmers in the early 1990s, was one of the first GUI toolkits for a purely functional language.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## gui-toolkit
_Name a GUI toolkit_

Works on my machine:
- [ ] Motif
- [ ] Dear ImGui
- [ ] FLTK
- [ ] Tk
- [ ] SWT
- [ ] OpenStep
- [ ] other: 

Bit Flip:
- [ ] XView
- [ ] Fudgets
- [ ] Prima
- [ ] Zinc Application Framework
- [ ] GEOS
- [ ] XForms
- [ ] Internet Foundation Classes
- [ ] Hildon
- [ ] LessTif
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 23 |
| harvest | done | 2 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 30 |
| aliases | done | 11 |
| recall | done | 76 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:04 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (25): Hildon, Kirigami, Xmt, libui, Carbon, Haiku Interface Kit, Be API, FireMonkey, .NET MAUI, Uno Platform, Compose Multiplatform, egui, raygui, InterViews, Macintosh Toolbox, MacApp, LVGL, Slint, emWin, TouchGFX, Qt for MCUs, iced, druid, Xilem, Walk.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/gui-toolkit.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:43 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (39): MyGUI, VCL, Turbo Vision, Gio, AWTK, CLX, CustomTkinter, Dear PyGui, DlangUI, Elements, Embedded Wizard, Eto.Forms, Flet, Floem, Freya, GPUI, GUIX, GUIslice, GWEN, MSEgui, Mac Catalyst, Makepad, McCLIM, MiniGUI, Monomer, Morphic, Nana, NiGui, Presentation Manager, PySimpleGUI, RISC OS Toolbox, Relm4, StarView, Toga, Turbo Badger, Xwt, fpGUI, microui, µGFX.
- Folded into an existing answer as an alias (3): Xamarin.Mac -> AppKit, gotk3 -> GTK, Visual Component Library -> VCL.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gui-toolkit.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:15 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): React Native.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gui-toolkit.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
