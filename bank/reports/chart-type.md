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

## Pipeline report

Generated 2026-12-06 19:10 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 12/17 well-known probe answers playable (71%, bar 80% for claude-sonnet-5-5); all depths 84/115 (73%); 29 Inbox-only, 2 added to the Inbox; misses: lollipop chart, diverging bar chart, swarm plot, ECDF plot, letter-value plot, hexbin plot, connected scatter plot, sunfl**

Needs a human look:
- scripts/bank/plans/chart-type.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 14, pass B kept 12 of 669 harvested lines |
| obvious coverage | PASS | 26/26 obvious answers accepted |
| head recall | FAIL | head 12/17 well-known probe answers playable (71%, bar 80% for claude-sonnet-5-5); all depths 84/115 (73%); 29 Inbox-only, 2 added to the Inbox; misses: lollipop chart, diverging bar chart, swarm plot, ECDF plot, letter-value plot, hexbin plot, connected scatter plot, sunflower plot, clustered heatmap, stacked area chart, step chart, calendar heatmap ... (design/recall/chart-type-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 180 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 26 | 26 |
| Race condition | 58 | 58 |
| Heisenbug | 80 | 80 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 33.

Source gaps (report only, adopting a source is the owner's call): 31 listed answers the bank lacks; 26 proposed sources exist (design/source-audit/chart-type.md).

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
| recall | failed | 14 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
