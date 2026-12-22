# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: JavaScript, front-end, component.

## frontend-ui-library

23 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| AngularJS | 0 | 22 | 339 | 0.80 | npe | counts | off-by-one | — |
| Bootstrap | 0 | 24 | 258 | 0.78 | npe | counts | off-by-one | — |
| Carbon | 0 | 28 | 187 | 0.76 | npe | counts | leak | — |
| Backbone | 0 | 4 | 1767 | 0.61 | npe | counts | npe | — |
| Chosen ⚠ counts said npe | 4 | 3 | 645 | 0.58 | race | judge (override) | race | — |
| Alpine.js | 0 | 0 | 4 | 0.11 | womm | pin | race | — |
| Backbone.Marionette | 0 | 0 | 2 | 0.08 | womm | pin | race | — |
| App Framework | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Blazor | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Angular Material ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Angular UI Bootstrap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Angular Formly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AngularStrap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Backbone.LayoutManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Backgrid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atlaskit | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Angular Gridster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bootstrap Select ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bootbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AlertifyJS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Awesomplete ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CHUI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChocolateChip-JS | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Chosen (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## frontend-ui-library
_Name a front-end UI library_

Works on my machine:
- [ ] Alpine.js
- [ ] Backbone.Marionette
- [ ] AngularStrap
- [ ] Atlaskit
- [ ] other: 

Bit Flip:
- [ ] ChocolateChip-JS
- [ ] CHUI
- [ ] App Framework
- [ ] Backbone.LayoutManager
- [ ] Backgrid
- [ ] AngularStrap
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 29 |
| harvest | done | 1 |
| filter | done | 82 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 10 |
| obvious | done | 10 |
| recall | failed | 59 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 20:16 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/frontend-ui-library.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (ChocolateChip-JS; Alpine.js, Backbone.Marionette, Atlaskit): the owner vets them
- scripts/bank/obvious-draft/frontend-ui-library.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 22, pass B kept 15 of 1001 harvested lines |
| obvious coverage | PASS | 9/9 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/frontend-ui-library-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 23/78 answers have a verified link (29%); prompt link no |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 78 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 12 | 12 |
| Race condition | 21 | 21 |
| Heisenbug | 24 | 24 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## frontend-ui-library
_Name a front-end UI library_

Works on my machine:
- [ ] Alpine.js
- [ ] Backbone.Marionette
- [ ] AngularStrap
- [ ] Atlaskit
- [ ] other: 

Bit Flip:
- [ ] ChocolateChip-JS
- [ ] CHUI
- [ ] App Framework
- [ ] Backbone.LayoutManager
- [ ] Backgrid
- [ ] AngularStrap
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 29 |
| harvest | done | 1 |
| filter | done | 82 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 10 |
| obvious | done | 10 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 37 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (27): Analog, Apache Royale, Blaze, Closure Library, Elm, Enyo, Framework7, Glow, JavaScriptMVC, Lively Kernel, MochiKit, OpenLaszlo, OpenUI5, qooxdoo, Qwik, SproutCore, Spry, Vaadin, WebSharper, Webix, WinJS, jQWidgets, jQuery Mobile, ng-admin, React-Admin, UIkit, uiw.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/frontend-ui-library.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:19 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): JointJS, Meteor, AJAX.OOP, ASP.NET AJAX, Echo, Google Web Toolkit, Google Closure Library, Quasar.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/frontend-ui-library.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Mojito, JsRender/JsViews, iUI, Ionic, jQTouch, Onsen UI, Spry Framework, Wink Toolkit.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/frontend-ui-library.md: 1.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:12 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 5/7; flagged (stayed in the Inbox): Blockly (Blockly is a JavaScript library for visual block-based programming editors, not a UI building library for components, rendering, state or styling. It is a niche editor widget rather than a UI framework.); Raphaël (Raphaël is a vector graphics JavaScript library for drawing, not a UI component, rendering, state or styling library. It is graphics-focused, outside the UI-building scope.))

- Accepted into their suggested tiers as (auto), no source names them (5): Wakanda, Eclipse Scout, Expanz, Lightbox, Ozone Widget Framework.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/frontend-ui-library.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:27 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 4/5; flagged (stayed in the Inbox): Raphaël (Raphaël is a vector graphics/drawing library, not a UI-building library (components, rendering, state, styling). Out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (4): Aurelia, Blueprint.js, Cappuccino, Fluent UI.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/frontend-ui-library.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
