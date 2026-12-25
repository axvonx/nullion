# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: CSS.

## css-framework

22 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Bootstrap | 0 | 0 | 9 | 0.40 | off-by-one | judge | off-by-one | — |
| Foundation ⚠ counts said leak | 0 | 0 | 12 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| Boosted | 0 | 1 | 7 | 0.40 | heisenbug | judge | heisenbug | — |
| Carbon | 0 | 0 | 2 | 0.21 | race | judge | race | — |
| Tailwind CSS | 0 | 0 | 1 | 0.13 | off-by-one | judge | off-by-one | — |
| Bulma | 0 | 0 | 1 | 0.13 | off-by-one | judge | off-by-one | — |
| Blueprint CSS | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Basscss | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Halfmoon | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Primer CSS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bootcards ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bootflat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amaze UI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FrozenUI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 960 Grid System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1140 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yet Another Multicolumn Layout | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| PatternFly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Repaintless.css ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Backpack.css ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Absurd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phonon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Foundation (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## css-framework
_Name a CSS framework_

Works on my machine:
- [ ] Basscss
- [ ] Halfmoon
- [ ] Blueprint CSS
- [ ] Repaintless.css
- [ ] other: 

Bit Flip:
- [ ] Yet Another Multicolumn Layout
- [ ] 1140
- [ ] FrozenUI
- [ ] Backpack.css
- [ ] Bootcards
- [ ] Phonon
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 9 |
| obvious | done | 9 |
| recall | failed | 118 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 02:45 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/css-framework.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Yet Another Multicolumn Layout; Basscss, Halfmoon, Blueprint CSS): the owner vets them
- scripts/bank/obvious-draft/css-framework.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 18, pass B kept 21 of 1006 harvested lines |
| obvious coverage | PASS | 9/9 obvious answers accepted |
| head recall | PASS | 57/60 real probe answers playable (95%); 0 Inbox-only, 3 added to the Inbox; misses: Golden Grid System, Siimple, Susy Sass, Material Components for the Web (design/recall/css-framework-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 16/67 answers have a verified link (24%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 67 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 6 | 6 |
| Race condition | 17 | 17 |
| Heisenbug | 30 | 30 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 3.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## css-framework
_Name a CSS framework_

Works on my machine:
- [ ] Basscss
- [ ] Halfmoon
- [ ] Blueprint CSS
- [ ] Repaintless.css
- [ ] other: 

Bit Flip:
- [ ] Yet Another Multicolumn Layout
- [ ] 1140
- [ ] FrozenUI
- [ ] Backpack.css
- [ ] Bootcards
- [ ] Phonon
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 1 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 9 |
| obvious | done | 9 |
| recall | done | 14 |
| dupes | done | 0 |
| links | done | 27 |
| precision | done | 37 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Golden Grid System, Siimple.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/css-framework.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:08 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Bamboo CSS (No source line names it; it was kept from memory, and I am not sure it exists as a published CSS framework. Heisenbug is plausible for an obscure kit if it is real.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/css-framework.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (30): Bamboo CSS, 7.css, 98.css, BareCSS, Blueprint, Concise CSS, Marx, Material Components Web, Material Design for Bootstrap, Stacks, System.css, Tufte CSS, TuiCSS, U.S. Web Design System, XP.css, awsm.css, bullframe.css, daisyUI, Magick.css, Matcha.css, Mi.css, Almond.CSS, Bahunya, Barrel.css, Blaze UI, Bolt.css, ChimeraCSS, Stylize.css, Tiny.css, attriCSS.
- Folded into an existing answer as an alias (1): YUI Library -> YUI CSS.
- Rejected to design/inbox-rejected/css-framework.md: 9.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:44 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Markdown CSS, W3C Core Styles, Basic.css, SASS-ZERO, SPCSS, shadcn-classless.
- Folded into an existing answer as an alias (1): YUI Grids CSS -> YUI CSS.
- Rejected to design/inbox-rejected/css-framework.md: 3.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:35 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Blades, dummy.css.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/css-framework.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:10 UTC (Sonnet; its 3 unsure to Opus, which answered 2; precision check 1/2; flagged (stayed in the Inbox): Material Components for the Web (MDC Web is Google's JavaScript/Sass component library for Material Design, closer to a JS component set than a stylesheet framework; no source evidence. Tier race is also doubtful.))

- Accepted into their suggested tiers as (auto), no source names them (1): Open Props.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/css-framework.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:19 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 5/6; flagged (stayed in the Inbox): Atomic CSS (Atomic CSS is a methodology/approach (utility-first style), not a single named framework; Acss/Atomizer is the actual tool. Generic description, no source.))

- Accepted into their suggested tiers as (auto), no source names them (5): Cirrus CSS, PaperCSS, Topcoat, UnoCSS, Writ.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/css-framework.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:39 UTC (Sonnet; its 55 unsure to Opus, which answered 49; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (116): 320 and Up, AUI, Atomizer, Basecoat, BlueTrip, Bootstrap Italia, ChocolateChip-UI, Clarity Design System, DSFR, Emastic, Flowbite, FlyonUI, Framework7, Franken UI, GOV.UK Elements, Gov.br Design System, HyperUI, Jeet, LaTeX.css, Layui, Master CSS, Meraki UI, Mozilla Protocol, NHS.UK frontend, Office UI Fabric Core, Onsen UI, Ontario Design System, Pollen, Preline UI, Ratchet, SUI Mobile, Singularity, Tailwind Elements, Terminal CSS, Twind, WeUI, Web Experience Toolkit (WET), WebTUI, Zen Grids, Augmented UI, holiday.css, inuitcss, missing.css, CSS Bed, Downstyler, Fylgja, MercuryCSS, Wing, YoRHa, a11yana, almond, attri, axist, bare, Base, basic, Bolt, bonsai, Bootswatch, bullframe, caiuss, caramel, cardinal, centurion, cirrus, cleanrmd, clmaterial, codify, concise, Cutestrap, dev.css, Flat UI, fluidity, furtive, github-markdown-css, gutenberg, hiq, hyp, kathamo, koochak, kraken, lemon, lissom, lotus, md-air, md-modest, md-retro, md-splendor, mercury, min, minimal, minimal-stylesheet, mobi, mono, motherplate, Mu, Nimble.css, no-class.css, oh-my-css, Paper, Papier, Pavilion, Preface, Propeller, ridge.css, Roble, scooter, Shoelace, skeleton-plus, snack, Stylize, tent, thao, tty.css, vital, W3.CSS.
- Folded into an existing answer as an alias (10): Markdown CSS — Air -> Markdown CSS, Markdown CSS — Modest -> Markdown CSS, Markdown CSS — Retro -> Markdown CSS, awsm.css Default -> awsm.css, awsm.css Gondola -> awsm.css, awsm.css Mischka -> awsm.css, awsm.css Pastelpink -> awsm.css, awsm.css Pearllusta -> awsm.css, awsm.css Tasman -> awsm.css, awsm.css White -> awsm.css.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/css-framework.md: 5.
- Left for you in the Inbox: 30 (28 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (21): Clarity -> Clarity Design System, Fabric Core -> Office UI Fabric Core, WET-BOEW -> Web Experience Toolkit (WET), attri-bright-light-green -> attriCSS, attri-dark-fairy-pink -> attriCSS, attri-dark-forest-green -> attriCSS, attri-light-fairy-pink -> attriCSS, attri-midnight-green -> attriCSS, awsm.css (Bigstone) -> awsm.css, awsm.css (Black) -> awsm.css, Bootswatch Cerulean -> Bootswatch, Bootswatch Cosmo -> Bootswatch, Bootswatch Cyborg -> Bootswatch, Bootswatch Darkly -> Bootswatch, Bootswatch Flatly -> Bootswatch, Bootswatch Journal -> Bootswatch, Bootswatch Lumen -> Bootswatch, Bootswatch Paper -> Bootswatch, Bootswatch Readable -> Bootswatch, Bootswatch Sandstone -> Bootswatch, Bootswatch Slate -> Bootswatch.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/css-framework.md: 2.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
