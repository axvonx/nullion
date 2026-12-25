# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: npm.

## npm-command

65 candidates; 28 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| update | 0 | 6 | 31 | 0.80 | npe | counts | npe | — |
| explore ⚠ counts said npe | 0 | 4 | 20 | 0.75 | race | judge (override) | race | — |
| version | 0 | 3 | 34 | 0.74 | npe | counts | leak | — |
| bugs | 0 | 4 | 10 | 0.68 | npe | counts | leak | — |
| install | 0 | 2 | 27 | 0.66 | npe | counts | off-by-one | — |
| link | 0 | 3 | 10 | 0.62 | npe | counts | leak | — |
| access ⚠ counts said npe | 0 | 2 | 16 | 0.60 | race | judge (override) | race | — |
| completion | 0 | 2 | 11 | 0.56 | leak | counts | race | — |
| help | 0 | 1 | 21 | 0.53 | leak | counts | leak | — |
| search | 0 | 1 | 10 | 0.45 | leak | counts | leak | — |
| token | 0 | 1 | 7 | 0.41 | leak | judge | leak | — |
| test ⚠ counts said leak | 0 | 0 | 33 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| set | 0 | 0 | 30 | 0.40 | leak | counts | race | — |
| get | 0 | 1 | 5 | 0.38 | race | judge | race | — |
| outdated | 0 | 1 | 5 | 0.38 | leak | judge | leak | — |
| publish | 0 | 0 | 18 | 0.34 | leak | counts | npe | — |
| run ⚠ counts said leak | 0 | 0 | 16 | 0.33 | off-by-one | judge (override) | off-by-one | — |
| uninstall ⚠ counts said race | 0 | 0 | 13 | 0.30 | npe | judge (override) | npe | — |
| install-scripts | 0 | 1 | 2 | 0.30 | heisenbug | judge | heisenbug | — |
| patch | 0 | 0 | 11 | 0.29 | race | counts | heisenbug | — |
| audit ⚠ counts said race | 0 | 0 | 10 | 0.28 | npe | judge (override) | npe | — |
| start | 0 | 0 | 9 | 0.27 | off-by-one | judge | off-by-one | — |
| list | 0 | 0 | 8 | 0.25 | npe | judge | npe | — |
| edit | 0 | 0 | 6 | 0.22 | race | judge | race | — |
| explain | 0 | 0 | 6 | 0.22 | race | judge | race | — |
| ci | 0 | 0 | 5 | 0.21 | npe | judge | npe | — |
| profile | 0 | 0 | 5 | 0.21 | race | judge | race | — |
| query | 0 | 0 | 5 | 0.21 | race | judge | race | — |
| team | 0 | 0 | 5 | 0.21 | race | judge | race | — |
| view | 0 | 0 | 5 | 0.21 | leak | judge | leak | — |
| deprecate | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| sbom | 0 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| org | 0 | 0 | 3 | 0.16 | race | judge | race | — |
| root | 0 | 0 | 3 | 0.16 | race | judge | race | — |
| stop | 0 | 0 | 3 | 0.16 | leak | judge | leak | — |
| owner | 0 | 0 | 2 | 0.13 | race | judge | race | — |
| cache | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| diff | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| prefix | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| prune | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| repo | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| restart | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| unpublish | 0 | 0 | 1 | 0.08 | bitflip | pin | leak | — |
| approve-scripts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| config ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dedupe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| deny-scripts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dist-tag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| docs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| doctor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| exec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| find-dupes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fund ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| help-search ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| init ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| install-ci-test ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| install-test ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| login ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| logout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ping ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pkg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rebuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| undeprecate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| whoami ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): access (counts said npe, now race), audit (counts said race, now npe), explore (counts said npe, now race), run (counts said leak, now off-by-one), test (counts said leak, now off-by-one), uninstall (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 15/20 also have an acceptable tier. Not members: patch (A patch.js file in the source line is not a subcommand in the npm docs index; npm has no patch command (npm version patch is an argument). Not in the spec's list.).

## Pipeline report

Generated 2026-12-06 09:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/npm-command.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (unpublish; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/npm-command.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 65, pass B kept 65 of 67 harvested lines |
| obvious coverage | PASS | 21/21 obvious answers accepted |
| head recall | PASS | head 9/9 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 59/66 (89%); 0 Inbox-only, 7 added to the Inbox; misses: shrinkwrap, star, unstar, xmas, set-script, bin, hook (design/recall/npm-command-probe.md) |
| link coverage | WARN | 9/65 answers have an article (9 found now) (14%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 15/20 with acceptable tier |
| answer count | PASS | 65 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | WARN | common-password: 19/65 (29%) already score there, e.g. init, start, test, bugs, install (a near-duplicate day: keep it only as a deliberate narrower or sibling category) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 21 | 21 |
| Race condition | 22 | 22 |
| Heisenbug | 8 | 8 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 7.

Source gaps (report only, adopting a source is the owner's call): 7 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/npm-command.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: unpublish**: cautionary: In March 2016 Azer Koçulu unpublished his packages from npm, including the 11-line left-pad, which broke builds across the JavaScript ecosystem and led npm to restrict unpublishing.
- **Works on my machine: none**: Nothing here is a famous in-joke or shibboleth. doctor, ping and dedupe are ordinary sincere answers, and fund is better known for the install-time nag than as a deliberate show-off pick.

Contenders:

- Bit Flip: query: oddity: npm query searches your dependency tree using CSS selector syntax, such as :attr(scripts, [postinstall]) to find packages with install scripts.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## npm-command
_Name an npm command_

Works on my machine:
- [ ] doctor
- [ ] fund
- [ ] ping
- [ ] dedupe
- [ ] other: 

Bit Flip:
- [ ] find-dupes
- [ ] undeprecate
- [ ] install-ci-test
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 29 |
| aliases | done | 19 |
| recall | done | 71 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): shrinkwrap, star, unstar, xmas, set-script, bin, hook.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/npm-command.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): birthday, build, bundle, tag.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/npm-command.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
