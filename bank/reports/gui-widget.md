# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: widget, GUI, UI, control, user interface.

## gui-widget

111 candidates; 48 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| drop-down list | 321 | 2573 | 17233 | 1.00 | off-by-one | counts | npe | — |
| rating ⚠ counts said off-by-one | 155 | 5054 | 15691 | 0.98 | race | judge (override) | race | — |
| toggle switch | 233 | 7790 | 3523 | 0.95 | off-by-one | counts | npe | — |
| divider ⚠ counts said off-by-one | 139 | 798 | 9990 | 0.92 | race | judge (override) | race | — |
| badge | 189 | 229 | 7179 | 0.85 | npe | counts | leak | — |
| chip ⚠ counts said npe | 247 | 690 | 683 | 0.82 | race | judge (override) | race | — |
| label | 48 | 244 | 5934 | 0.80 | npe | counts | npe | — |
| cascader ⚠ counts said npe | 11 | 1328 | 1137 | 0.76 | heisenbug | judge (override) | heisenbug | — |
| list | 293 | 130 | 1036 | 0.75 | npe | counts | npe | — |
| panel | 35 | 216 | 477 | 0.67 | npe | counts | npe | — |
| card | 113 | 110 | 306 | 0.66 | npe | counts | leak | — |
| chart | 0 | 1595 | 363 | 0.63 | npe | counts | npe | — |
| hyperlink | 2 | 82 | 1695 | 0.59 | npe | counts | npe | — |
| button | 66 | 49 | 181 | 0.58 | npe | counts | off-by-one | — |
| avatar | 0 | 234 | 523 | 0.55 | leak | counts | leak | — |
| menu ⚠ counts said leak | 48 | 51 | 105 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| knob ⚠ counts said leak | 26 | 22 | 199 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| skeleton screen | 1 | 51 | 357 | 0.48 | leak | counts | race | — |
| slider ⚠ counts said leak | 7 | 56 | 98 | 0.48 | off-by-one | judge (override) | off-by-one | — |
| dialog | 1 | 78 | 166 | 0.47 | leak | counts | npe | — |
| throbber | 18 | 43 | 44 | 0.46 | womm | pin | race | — |
| icon | 1 | 59 | 96 | 0.43 | leak | counts | npe | — |
| hamburger menu | 0 | 64 | 129 | 0.42 | leak | counts | leak | — |
| gauge | 0 | 38 | 196 | 0.42 | leak | counts | race | — |
| stepper | 1 | 97 | 35 | 0.41 | leak | counts | race | — |
| timeline | 0 | 18 | 179 | 0.38 | leak | counts | race | — |
| text field | 1 | 11 | 155 | 0.37 | leak | counts | npe | — |
| tab | 3 | 11 | 39 | 0.34 | leak | counts | npe | — |
| tour ⚠ counts said leak | 0 | 21 | 58 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| tree view | 0 | 23 | 20 | 0.29 | race | counts | leak | — |
| split pane | 2 | 9 | 22 | 0.29 | race | counts | heisenbug | — |
| calendar ⚠ counts said race | 0 | 6 | 75 | 0.29 | npe | judge (override) | npe | — |
| segmented control | 1 | 19 | 10 | 0.28 | race | counts | race | — |
| magnifier | 0 | 8 | 47 | 0.28 | race | counts | heisenbug | — |
| inspector window | 0 | 9 | 37 | 0.28 | race | counts | race | — |
| popover | 0 | 23 | 11 | 0.27 | race | counts | race | — |
| navigation drawer | 0 | 3 | 56 | 0.25 | race | counts | race | — |
| heads-up display | 0 | 12 | 7 | 0.22 | race | counts | leak | — |
| data grid ⚠ counts said heisenbug | 0 | 5 | 17 | 0.22 | npe | judge (override) | npe | — |
| spinner ⚠ counts said heisenbug | 0 | 2 | 34 | 0.21 | leak | judge (override) | leak | — |
| carousel ⚠ counts said heisenbug | 0 | 6 | 11 | 0.21 | leak | judge (override) | leak | — |
| ribbon | 0 | 5 | 10 | 0.20 | heisenbug | counts | race | — |
| masked input | 0 | 1 | 34 | 0.19 | heisenbug | counts | heisenbug | — |
| banner ⚠ counts said heisenbug | 0 | 1 | 25 | 0.18 | leak | judge (override) | leak | — |
| progress bar | 0 | 3 | 8 | 0.17 | npe | judge | npe | — |
| marquee | 0 | 1 | 14 | 0.15 | heisenbug | counts | race | — |
| wheel picker | 0 | 4 | 4 | 0.15 | race | judge | race | — |
| toolbar | 0 | 2 | 8 | 0.15 | leak | judge | leak | — |
| tooltip | 0 | 2 | 7 | 0.15 | leak | judge | leak | — |
| autocomplete ⚠ counts said heisenbug | 0 | 0 | 24 | 0.14 | leak | judge (override) | leak | — |
| breadcrumb | 0 | 2 | 5 | 0.13 | race | judge | race | — |
| sidebar | 0 | 1 | 4 | 0.11 | leak | judge | leak | — |
| checkbox ⚠ counts said heisenbug | 0 | 0 | 10 | 0.10 | off-by-one | judge (override) | off-by-one | — |
| pie menu | 0 | 6 | 0 | 0.10 | race | judge | race | — |
| accordion | 0 | 1 | 3 | 0.10 | race | judge | race | — |
| scroll bar | 0 | 1 | 2 | 0.08 | off-by-one | judge | off-by-one | — |
| toast | 0 | 0 | 4 | 0.07 | race | judge | race | — |
| pagination | 0 | 0 | 4 | 0.07 | leak | judge | leak | — |
| toggle button | 0 | 1 | 1 | 0.07 | leak | judge | leak | — |
| pin input | 1 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| text area | 0 | 0 | 3 | 0.06 | npe | judge | npe | — |
| search box | 0 | 0 | 3 | 0.06 | leak | judge | leak | — |
| minimap | 0 | 0 | 3 | 0.06 | race | judge | race | — |
| radio button | 0 | 0 | 2 | 0.05 | npe | judge | npe | — |
| range slider | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| floating action button | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| app bar | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| color wheel | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| rich text editor | 0 | 0 | 2 | 0.05 | leak | judge | leak | — |
| file chooser | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| context menu | 0 | 0 | 1 | 0.03 | npe | judge | npe | — |
| combo box | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| date picker | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| color picker | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| cover flow | 0 | 0 | 1 | 0.03 | bitflip | pin | heisenbug | — |
| health bar | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| hover card | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| group box | 1 | 0 | 0 | 0.03 | race | judge | race | — |
| menu bar ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| list box ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| status bar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| snackbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| time picker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| split button ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| password field ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bottom sheet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| navigation rail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bottom navigation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| speed dial ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| infobar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| command palette ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| menu extra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| disclosure triangle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cycle button ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| transfer list ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| popconfirm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| color swatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| compare slider ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| refresh indicator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| taskbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| navigation bar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tag input ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| adjustment handle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| title bar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| overflow menu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| action sheet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| balloon tip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| palette window ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| address bar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| angle slider ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| back to top ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): checkbox (counts said heisenbug, now off-by-one), slider (counts said leak, now off-by-one), menu (counts said leak, now off-by-one), spinner (counts said heisenbug, now leak), rating (counts said off-by-one, now race), chip (counts said npe, now race), carousel (counts said heisenbug, now leak), knob (counts said leak, now heisenbug), data grid (counts said heisenbug, now npe), banner (counts said heisenbug, now leak), cascader (counts said npe, now heisenbug), divider (counts said off-by-one, now race), calendar (counts said race, now npe), autocomplete (counts said heisenbug, now leak), tour (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## gui-widget
_Name a GUI widget_

Works on my machine:
- [ ] throbber
- [ ] pie menu
- [ ] ribbon
- [ ] other: 

Bit Flip:
- [ ] menu extra
- [ ] cover flow
- [ ] cascader
- [ ] cycle button
- [ ] list builder
- [ ] speed dial
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 49 |
| harvest | done | 44 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 37 |
| aliases | done | 11 |
| recall | failed | 69 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 19:18 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/gui-widget.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (cover flow; throbber): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/gui-widget.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 105, pass B kept 102 of 935 harvested lines |
| obvious coverage | PASS | 33/33 obvious answers accepted; skipped: menu (its names match 2 different answers); alert (its names match 2 different answers) |
| head recall | PASS | head 8/8 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 65/79 (82%); 1 Inbox-only, 13 added to the Inbox; misses: teaching tip, tri-state checkbox, rocker switch, checked list box, seek bar, fader, scrubber, jog dial, cascading menu, marking menu, mega menu, system menu ... (design/recall/gui-widget-probe.md) |
| link coverage | WARN | 40/108 answers have an article (40 found now) (37%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 108 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 18/108 (17%) already score there, e.g. slider, drop-down list, toggle switch, button, radio button; java-stdlib-class: 13/108 (12%) already score there, e.g. checkbox, menu, drop-down list, button, list |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 34 | 34 |
| Race condition | 31 | 31 |
| Heisenbug | 20 | 20 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 16.

Source gaps (report only, adopting a source is the owner's call): 14 listed answers the bank lacks; 24 proposed sources exist (design/source-audit/gui-widget.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: cover flow**: other: Created by independent developers and bought by Apple in 2006, Cover Flow figured in Mirror Worlds' patent suit, which won a $625.5 million jury verdict against Apple in 2010 that was later overturned.
- **Works on my machine: throbber** (joke): Players type it to show they know the Netscape/Mozilla-era in-joke name for the spinning loading icon, a name the field loves to tease about.

Contenders:

- Bit Flip: hamburger menu: first: The three-line icon was designed by Norm Cox for the Xerox Star workstation around 1981, decades before it became ubiquitous on mobile.
- Works on my machine: pie menu: HCI-literate players type it as a deep cut from Kurtenbach and Buxton's research and from games and Maya, but it is probably too well known to pass the sincere-answer test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## gui-widget
_Name a GUI widget_

Works on my machine:
- [ ] throbber
- [ ] pie menu
- [ ] ribbon
- [ ] other: 

Bit Flip:
- [ ] menu extra
- [ ] cover flow
- [ ] cascader
- [ ] cycle button
- [ ] list builder
- [ ] speed dial
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 49 |
| harvest | done | 44 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 37 |
| aliases | done | 11 |
| recall | done | 18 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): angle slider, back to top, tour, tri-state checkbox, checked list box, fader, scrubber, mega menu, system menu, sparkline, property grid.
- Folded into an existing answer as an alias (3): seek bar -> slider, cascading menu -> context menu, marking menu -> pie menu.
- Rejected to design/inbox-rejected/gui-widget.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:44 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 9/10; flagged (rejected): jog dial (Memory only, and the article concerns a hardware dial; on screen it is the same control as Thumbwheel, whose aliases include jog wheel.))

- Accepted into their suggested tiers as (auto), no source names them (78): Gantt chart, IP address control, LED indicator, VU meter, XY pad, Alpha slider, Animation control, Arrow button, Cascade button, Checklist box, Color well, Column view, Compass bar, Control menu, Curve editor, Dialogue wheel, Envelope editor, Event calendar, Expander, Fisheye menu, flow menu, function key bar, Gradient editor, Gutter, Header bar, Header control, Hotkey control, Hotbox, Hyperbolic tree, Image well, inventory grid, Level indicator, Lightbox, Magic lens, Meter, Month calendar, Node editor, Options menu, Org chart, Page control, panner, Piano keyboard, Piano roll, Pivot grid, Property sheet, Pull-down button, pushpin, Query builder, Rebar, Repeater, Ruler, Scheduler, Scrolled window, Signature pad, Size grip, Skip link, Split menu, Strip chart, Task dialog, Tear-off menu, Thumbwheel, Toggletip, Toolglass, Transform gizmo, Treegrid, Treemap, View cube, Virtual joystick, Wave menu, Waveform display, Button group, Date input, File upload, Hot Key, Image, Image List, Feed, Menu button.
- Folded into an existing answer as an alias (21): rocker switch -> toggle switch, Directory tree -> tree view, Input box -> text field, Notebook -> tab, Path control -> breadcrumb, Pop-up button -> drop-down list, Radio list -> radio button, Sash -> split pane, Scale -> slider, Source list -> sidebar, Window splitter -> split pane, ComboBoxEx -> combo box, Date and time picker -> date picker, Flat scroll bar -> scroll bar, Rich Edit -> rich text editor, Static Control -> label, SysLink -> hyperlink, Grid -> data grid, Multi-thumb slider -> range slider, level bar -> Level indicator, Pivot table -> Pivot grid.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gui-widget.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Clock.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gui-widget.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
