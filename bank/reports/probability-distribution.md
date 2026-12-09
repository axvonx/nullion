# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: distribution, probability, random variable.

## probability-distribution

29 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| noncentral chi ⚠ counts said npe | 0 | 11 | 15 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| discrete phase-type | 0 | 7 | 6 | 0.75 | heisenbug | judge | heisenbug | — |
| log-t ⚠ counts said leak | 0 | 1 | 334 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| Epanechnikov distribution | 0 | 1 | 8 | 0.53 | heisenbug | judge | heisenbug | — |
| skew elliptical ⚠ counts said leak | 0 | 15 | 1 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| continuous-categorical | 0 | 1 | 6 | 0.49 | heisenbug | judge | heisenbug | — |
| four-parameter beta | 0 | 3 | 1 | 0.39 | heisenbug | judge | heisenbug | — |
| complex inverse Wishart | 0 | 3 | 0 | 0.27 | heisenbug | judge | heisenbug | — |
| Kaniadakis distribution | 0 | 3 | 0 | 0.27 | heisenbug | judge | heisenbug | — |
| matrix F | 0 | 0 | 3 | 0.25 | heisenbug | judge | heisenbug | — |
| circular uniform | 0 | 0 | 2 | 0.20 | heisenbug | judge | heisenbug | — |
| biweight distribution | 0 | 0 | 2 | 0.20 | heisenbug | judge | heisenbug | — |
| triweight distribution | 0 | 0 | 2 | 0.20 | heisenbug | judge | heisenbug | — |
| displaced Poisson | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| matrix gamma | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| one-hot categorical | 0 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Crystal Ball | 0 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| grouped Dirichlet | 0 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| parabolic fractal | 0 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| continuous binomial ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| generalized integer gamma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| generalized multivariate log-gamma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| inverse matrix gamma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| generalized log-series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| matrix variate Dirichlet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| modified Kumaraswamy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| poly-Weibull ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shifted log-logistic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Taleb distribution ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): log-t (counts said leak, now heisenbug), noncentral chi (counts said npe, now heisenbug), skew elliptical (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: arcsine, argus, asymmetric laplace, balding-nichols, bates, behrens-fisher, benford's law, benini, benktander type i, benktander type ii, bernoulli, beta, beta negative binomial, beta prime, beta rectangular, beta-binomial, bingham, binomial, birnbaum-saunders, bivariate von mises, borel, burr, cantor, categorical, cauchy, champernowne, chen, chernoff, chi, chi-squared, complex normal, complex wishart, compound poisson, continuous bernoulli, conway-maxwell-binomial, conway-maxwell-poisson, dagum, davis, degenerate, delaporte, dirichlet, dirichlet negative multinomial, dirichlet-multinomial, discrete stable, discrete uniform, discrete weibull, erlang, ewens's sampling formula, exponential, exponential-logarithmic, exponentially modified gaussian, exponentiated weibull, extended negative binomial, f-distribution, fisher's z, flory-schulz, folded normal, fréchet, gamma, gamma/gompertz, gauss-kuzmin, gaussian q-distribution, generalized beta, generalized chi-squared, generalized dirichlet, generalized extreme value, generalized gamma, generalized hyperbolic, generalized inverse gaussian, generalized logistic, generalized normal, generalized pareto, geometric, geometric stable, gompertz, gumbel, half-cauchy, half-logistic, half-normal, half-t, hardy, hartman-watson, hermite, holtsmark, hotelling's t-squared, hyper-erlang, hyperbolic, hyperbolic secant, hyperexponential, hypergeometric, hypoexponential, inverse chi-squared, inverse gamma, inverse gaussian, inverse wishart, inverted dirichlet, irwin-hall, johnson su, k-distribution, kaniadakis erlang, kaniadakis exponential, kaniadakis gamma, kaniadakis gaussian, kaniadakis logistic, kaniadakis weibull, kent, kolmogorov, kumaraswamy, landau, laplace, lindley, linnik, lkj, log-cauchy, log-laplace, log-logistic, logarithmic, logistic, logit-normal, lognormal, lomax, lévy, map-airy, marchenko-pastur, marshall-olkin exponential, matrix langevin, matrix normal, matrix t, matrix variate beta, matrix-exponential, maxwell-boltzmann, metalog, mittag-leffler, mixed poisson, moffat, multinomial, multivariate laplace, multivariate log-normal, multivariate normal, multivariate pareto, multivariate stable, multivariate t, nakagami, negative binomial, negative hypergeometric, negative multinomial, neyman type a, noncentral beta, noncentral chi-squared, noncentral f, noncentral hypergeometric, noncentral t, normal, normal variance-mean mixture, normal-exponential-gamma, normal-gamma, normal-inverse gaussian, normal-inverse-gamma, normal-inverse-wishart, normal-wishart, pareto, pearson, pearson type iii, pearson type iv, pert, phase-type, poisson, poisson binomial, poisson-dirichlet, projected normal, q-exponential, q-gaussian, q-weibull, rademacher, raised cosine, rayleigh, rayleigh mixture, reciprocal, rectified gaussian, relaxed bernoulli, rice, scaled inverse chi-squared, shifted gompertz, skellam, skew normal, skew t, skewed exponential power, slash, soliton, split normal, stable, student's t, studentized range, tracy-widom, trapezoidal, triangular, truncated normal, tukey lambda, tweedie, type-2 gumbel, u-quadratic, uniform, unit gompertz, unit weibull, van houtum, variance-gamma, voigt, von mises, von mises-fisher, wakeby, weibull, wigner semicircle, wilks's lambda, wishart, wrapped asymmetric laplace, wrapped cauchy, wrapped exponential, wrapped laplace, wrapped lévy, wrapped normal, yule-simon, zero-truncated poisson, zipf, zipf-mandelbrot


## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 19:17 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/probability-distribution.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- scripts/bank/obvious-draft/probability-distribution.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 213, pass B kept 217 of 784 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 17/17 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 73/75 (97%); 0 Inbox-only, 2 added to the Inbox; misses: zero-inflated Poisson, zero-inflated negative binomial (design/recall/probability-distribution-probe.md) |
| link coverage | PASS | 208/225 answers have an article (208 found now) (92%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 225 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 28 | 28 |
| Race condition | 57 | 57 |
| Heisenbug | 123 | 123 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 33.

Source gaps (report only, adopting a source is the owner's call): 2 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/probability-distribution.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## probability-distribution
_Name a probability distribution_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 29 |
| harvest | done | 2 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 59 |
| merge | done | 1 |
| aliases | done | 43 |
| recall | done | 62 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:01 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (31): one-hot categorical, Crystal Ball function, Box–Cox distribution, circular uniform, complex inverse Wishart, continuous binomial, discrete phase-type, displaced Poisson, generalized integer gamma, generalized multivariate log-gamma, grouped Dirichlet, inverse matrix gamma, log-t, generalized log-series, matrix gamma, matrix variate Dirichlet, matrix F, modified Kumaraswamy, noncentral chi, parabolic fractal, poly-Weibull, shifted log-logistic, skew elliptical, continuous-categorical, Epanechnikov distribution, biweight distribution, triweight distribution, Kaniadakis distribution, Taleb distribution, zero-inflated Poisson, zero-inflated negative binomial.
- Folded into an existing answer as an alias (1): four-parameter beta -> beta.
- Rejected to design/inbox-rejected/probability-distribution.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).
