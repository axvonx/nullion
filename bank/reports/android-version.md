# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Android.

## android-version

24 candidates; 9 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| KitKat | 0 | 1 | 4 | 0.80 | off-by-one | judge | off-by-one | — |
| Lollipop | 0 | 1 | 4 | 0.80 | off-by-one | judge | off-by-one | — |
| Pie | 0 | 1 | 4 | 0.80 | off-by-one | judge | off-by-one | — |
| Quince Tart | 0 | 3 | 5 | 0.80 | heisenbug | judge | heisenbug | — |
| Jelly Bean | 0 | 1 | 3 | 0.74 | npe | judge | npe | — |
| Marshmallow | 0 | 2 | 3 | 0.74 | npe | judge | npe | — |
| Froyo | 0 | 1 | 0 | 0.40 | leak | judge | leak | — |
| Gingerbread | 0 | 1 | 0 | 0.40 | npe | judge | npe | — |
| Snow Cone | 0 | 0 | 4 | 0.40 | race | judge | race | — |
| Nougat | 0 | 0 | 2 | 0.27 | npe | judge | npe | — |
| Oreo | 0 | 0 | 2 | 0.27 | off-by-one | judge | off-by-one | — |
| Upside Down Cake | 0 | 0 | 2 | 0.27 | race | judge | race | — |
| Tiramisu | 0 | 0 | 1 | 0.17 | npe | judge | npe | — |
| Cinnamon Bun | 0 | 0 | 1 | 0.17 | race | judge | race | — |
| Cupcake ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Donut ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Eclair ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Honeycomb ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ice Cream Sandwich ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Petit Four | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Red Velvet Cake ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snow Cone v2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vanilla Ice Cream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Baklava ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:54 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/android-version.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 3 aliases claimed by two candidates were kept on one only: Android 11 (of Red Velvet Cake, kept by Petit Four); Android 15 (of Vanilla Ice Cream, kept by Cupcake); Android 16 (of Baklava, kept by Donut)
- Bit Flip / Works on my machine are PRELIMINARY (Petit Four; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/android-version.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 24, pass B kept 24 of 698 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | head 3/3 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 53/53 (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/android-version-probe.md) |
| link coverage | PASS | 22/24 answers have an article (22 found now) (92%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | WARN | 24 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | WARN | operating-system: 20/24 (83%) already score there, e.g. kitkat, lollipop, oreo, gingerbread, jelly bean (a near-duplicate day: keep it only as a deliberate narrower or sibling category) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 6 | 6 |
| Race condition | 6 | 6 |
| Heisenbug | 2 | 2 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

Source gaps (report only, adopting a source is the owner's call): 0 listed answers the bank lacks; 7 proposed sources exist (design/source-audit/android-version.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Petit Four**: oddity: Android 1.1 was known internally as Petit Four before the alphabetical dessert scheme began with Cupcake (1.5).
- **Works on my machine: none**: Every accepted answer is either a well-known public dessert name that players type sincerely (Froyo, Honeycomb, Tiramisu) or an internal codename with no in-joke reputation, so none passes all three tests.

Contenders:

- Bit Flip: Baklava: oddity: Android 16's codename Baklava wrapped the dessert alphabet back to B after Vanilla Ice Cream (15), skipping W through Z.
- Bit Flip: Quince Tart: other: Android 10 (Quince Tart) was the first release Google shipped without a public dessert name, ending the dessert branding in 2019.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## android-version
_Name an Android version_

Works on my machine:
- [ ] Froyo
- [ ] Honeycomb
- [ ] Tiramisu
- [ ] Quince Tart
- [ ] other: 

Bit Flip:
- [ ] Petit Four
- [ ] Snow Cone v2
- [ ] Quince Tart
- [ ] Cinnamon Bun
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 0 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 33 |
| aliases | done | 4 |
| recall | done | 42 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 07:36 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (25): Android 2.3.7 -> Gingerbread, Android 4.0.4 -> Ice Cream Sandwich, Android 4.1.2 -> Jelly Bean, Android 4.2.2 -> Jelly Bean, Android 4.4.2 -> KitKat, Android 4.4.4 -> KitKat, Android 4.4W -> KitKat, Android 5.0.2 -> Lollipop, Android 5.1.1 -> Lollipop, Android 6.0.1 -> Marshmallow, Android 7.1.2 -> Nougat, Android L -> Lollipop, Android M -> Marshmallow, Android N -> Nougat, Android O -> Oreo, Android Q -> Quince Tart, Android R -> Red Velvet Cake, Android T -> Tiramisu, Gingerbread MR1 -> Gingerbread, Ice Cream Sandwich MR1 -> Ice Cream Sandwich, Key Lime Pie -> KitKat, KitKat Watch -> KitKat, Lemon Meringue Pie -> Lollipop, Macadamia Nut Cookie -> Marshmallow, New York Cheesecake -> Nougat.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/android-version.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
