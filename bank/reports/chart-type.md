# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: chart, plot, graph, diagram, map.

## chart-type

9 candidates; 7 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| thematic map ⚠ counts said npe | 0 | 115 | 33 | 0.80 | race | judge (override) | race | — |
| multivariate map ⚠ counts said npe | 0 | 13 | 14 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| distribution-free control chart | 0 | 6 | 1 | 0.75 | heisenbug | judge | heisenbug | — |
| regression control chart | 0 | 8 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| probability plot correlation coefficient plot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| streamtube plot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| funnel area chart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cone plot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| polar scatter plot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): thematic map (counts said npe, now race), multivariate map (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 2d histogram, 3d scatter plot, actogram, alluvial diagram, andrews plot, area chart, arrhenius plot, bagplot, bar chart, barber–johnson diagram, biplot, bland–altman plot, bode plot, box plot, bubble chart, burndown chart, c-chart, candlestick chart, carpet plot, cartogram, chernoff faces, chord diagram, chorochromatic map, choropleth map, cobweb plot, constellation diagram, contour boxplot, contour plot, control chart, correlogram, cumulative flow diagram, cusum chart, dalitz plot, dasymetric map, de finetti diagram, defect concentration diagram, dendrogram, depth chart, doe mean plot, dot distribution map, dot plot, double mass curve, doughnut chart, dual-flashlight plot, eadie–hofstee diagram, epidemic curve, ewma chart, fan chart, flow map, forest plot, functional boxplot, funnel chart, funnel plot, galbraith plot, gantt chart, gauge chart, gran plot, growth chart, gummel plot, hammock plot, hanes–woolf plot, harker diagram, heatmap, heikin-ashi chart, hertzsprung–russell diagram, hess diagram, histogram, horizon chart, hosaka plot, hovmöller diagram, hydrophilicity plot, icicle chart, isochrone map, isopach map, isoseismal map, janin plot, kagi chart, levenspiel plot, lexis diagram, line break chart, line chart, lineweaver–burk plot, logan plot, log–log plot, lorenz curve, ma plot, manhattan plot, maucha diagram, meteogram, moody chart, more o'ferrall–jencks plot, mosaic plot, motion chart, muller plot, multi-vari chart, nichols plot, nomogram, normal probability plot, np-chart, ohlc chart, p-chart, parallel categories diagram, parallel coordinates plot, pareto chart, parity plot, partial regression plot, partial residual plot, patlak plot, pictogram, pie chart, piper diagram, poincaré plot, point and figure chart, polar area chart, population pyramid, porkchop plot, price-jones curve, proportional symbol map, p–p plot, quiver plot, q–q plot, radar chart, ragone plot, ramachandran plot, rank abundance curve, recurrence plot, renko chart, ridgeline plot, rug plot, run chart, sankey diagram, scatter plot, scatter plot matrix, scree plot, seasonal subseries plot, semi-log plot, sequence logo, shmoo plot, sina plot, skew-t log-p diagram, slope chart, slope field, smith chart, spaghetti plot, stem-and-leaf plot, streamgraph, sunburst chart, surface plot, tauc plot, taylor diagram, temporal raster plot, ternary plot, treemap, u-chart, upset plot, violin plot, volcano plot, waterfall chart, wind rose, x-bar chart, yamazumi chart

## chart-type
_Name a type of chart or plot_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 1 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 1 |
| aliases | done | 21 |
| recall | failed | 14 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:50 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 180 -> 180 (0 added). Scope: existing.
- Head recall (probe of 60): 56 -> 56 playable. Still missed (no source names them; add by hand if they belong): lollipop chart, hexbin plot, bullet chart, tornado chart.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none; scope Main sources written: Charts, Quality control tools, Statistical charts and diagrams, Meta-analysis, plotly/plotly.js/src/traces.
- Cost: 1 calls, 6,076 tokens in, 8,125 out; 35 s wall (memory 31s, sources 4s).

### Added, by tier

## chart-type
_Name a type of chart or plot_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 1 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 1 |
| aliases | done | 21 |
| recall | failed | 88 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 10/20 also have an acceptable tier. Not members: bean plot (Wikipedia title redirects to Violin plot, so it is an alternate name of an existing design rather than a new entry; no source line names it.), 2D histogram (Descriptive generic name for a 2D histogram; histogram2d is a plotly trace (API), not a named design.).

## Pipeline report

Generated 2026-12-07 00:02 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/chart-type.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 14, pass B kept 12 of 669 harvested lines |
| obvious coverage | PASS | 26/26 obvious answers accepted |
| head recall | PASS | head 11/13 well-known probe answers playable (85%, bar 80% for claude-sonnet-5-5); all depths 70/79 (89%); 9 Inbox-only, 0 added to the Inbox; misses: lollipop chart, beeswarm plot, hexbin plot, connected scatterplot, stacked area chart, circle packing, isopleth map, ROC curve, bullet chart (design/recall/chart-type-probe.md) |
| link coverage | PASS | 135/181 answers have an article (135 found now) (75%); score.py looks up the rest itself |
| precision | PASS | 18/20 sampled answers are members (90%), 10/20 with acceptable tier |
| answer count | PASS | 181 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 8 | 8 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 31 | 31 |
| Memory leak | 15 | 15 |
| Race condition | 1 | 1 |
| Heisenbug | 124 | 124 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 32.

Source gaps (report only, adopting a source is the owner's call): 9 listed answers the bank lacks; 27 proposed sources exist (design/source-audit/chart-type.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## chart-type
_Name a type of chart or plot_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 1 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 1 |
| aliases | done | 21 |
| recall | done | 29 |
| links | done | 0 |
| precision | done | 21 |
| search | done | 17 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:03 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (28): lollipop chart, diverging bar chart, swarm plot, ECDF plot, letter-value plot, hexbin plot, connected scatter plot, sunflower plot, clustered heatmap, stacked area chart, step chart, calendar heatmap, circle packing, Voronoi treemap, arc diagram, hierarchical edge bundling, bump chart, RadViz, spine plot, trellis plot, tile grid map, isopleth map, ROC curve, Kaplan-Meier plot, calibration plot, bullet chart, velocity chart, resource histogram.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/chart-type.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).
