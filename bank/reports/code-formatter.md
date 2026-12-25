# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: formatter, format.

## code-formatter

144 candidates; 135 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Black | 5 | 14 | 203 | 1.00 | off-by-one | counts | off-by-one | — |
| air ⚠ counts said npe | 0 | 61 | 106 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| styler | 0 | 2 | 1 | 0.48 | heisenbug | judge | heisenbug | — |
| syntax_tree ⚠ counts said leak | 0 | 0 | 26 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| panache | 0 | 1 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| rustfmt | 7 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| clang-format ⚠ counts said heisenbug | 47 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| darker | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Prettier ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| gofmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| astyle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| uncrustify ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| yapf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| scalafmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| autopep8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| gofumpt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| goimports ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| google-java-format ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Biome ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ocamlformat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fprettify ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dprint ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sqlfluff ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| elm-format ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| shfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| stylua ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ktfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| csharpier ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| js-beautify ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| swift-format ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| php-cs-fixer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| perltidy | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| pg_format ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| buildifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cmake-format ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stylish-haskell | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| nixpkgs-fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| latexindent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| qmlformat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| verible ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nimpretty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oxfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| djlint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| docformatter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fish_indent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cabal-fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ormolu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fourmolu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hindent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zprint | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| nixfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| alejandra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gdformat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fantomas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ocp-indent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| asmfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bpfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bean-format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| blade-formatter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cbfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| djangofmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dockerfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| docstrfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| easy-coding-standard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| efmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| erb-format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| erlfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| findent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fixjson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fnlfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ghokin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gluon_fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| golines ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hledger-fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| htmlbeautifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hurlfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| janet-format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jsonnetfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kdlfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kulala-fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| leptosfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| liquidsoap-prettier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| markdownfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mdsf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mdslw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nginxfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nufmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| odinfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| openapi-format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| palantir-java-format ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pasfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pretty-php ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prettypst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| typstfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| typstyle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| purs-tidy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pyink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pyproject-fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| racketfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| reformat-gherkin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rstfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rubyfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rufo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| runic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sleek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| smlfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| snakefmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sql-formatter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sqlfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| standard-clj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| taplo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tclfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tex-fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tombi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| txtpbfmt | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| ufmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xmlformatter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yamlfix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yamlfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yew-fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cljstyle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gersemi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GNU indent ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cljfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mdformat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lua-format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Laravel Pint ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Spotless ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| beautysh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bibtex-tidy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| treefmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| twig-cs-fixer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gdscript-formatter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bsfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| caramel_fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| crlfmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imba_fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| luafmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xmlformat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sqruff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| terraform fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| phpcbf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): clang-format (counts said heisenbug, now off-by-one), syntax_tree (counts said leak, now heisenbug), air (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## code-formatter
_Name a code formatter_

Works on my machine:
- [ ] perltidy
- [ ] stylish-haskell
- [ ] fprettify
- [ ] zprint
- [ ] ocp-indent
- [ ] other: 

Bit Flip:
- [ ] bpfmt
- [ ] txtpbfmt
- [ ] ghokin
- [ ] Runic
- [ ] Verible
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 12 |
| filter | done | 134 |
| compare | done | 0 |
| escalate | done | 47 |
| merge | done | 8 |
| obvious | done | 22 |
| recall | done | 74 |
| dupes | done | 0 |
| links | done | 58 |
| precision | failed | 23 |
| report | pending |  |

## code-formatter
_Name a code formatter_

Works on my machine:
- [ ] perltidy
- [ ] stylish-haskell
- [ ] fprettify
- [ ] zprint
- [ ] ocp-indent
- [ ] other: 

Bit Flip:
- [ ] bpfmt
- [ ] txtpbfmt
- [ ] ghokin
- [ ] Runic
- [ ] Verible
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 12 |
| filter | done | 134 |
| compare | done | 0 |
| escalate | done | 47 |
| merge | done | 8 |
| obvious | done | 22 |
| recall | done | 74 |
| dupes | done | 0 |
| links | done | 58 |
| precision | failed | 0 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 15:31 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/code-formatter.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (txtpbfmt; perltidy, stylish-haskell, zprint): the owner vets them
- scripts/bank/obvious-draft/code-formatter.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 135, pass B kept 139 of 285 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | 52/59 real probe answers playable (88%); 0 Inbox-only, 7 added to the Inbox; misses: Eclipse code formatter, Scalariform, Brittany, JuliaFormatter, gnatpp, hackfmt, pug-beautify (design/recall/code-formatter-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 96/142 answers have a verified link (68%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 142 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 15 | 15 |
| Race condition | 12 | 12 |
| Heisenbug | 95 | 95 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## code-formatter
_Name a code formatter_

Works on my machine:
- [ ] perltidy
- [ ] stylish-haskell
- [ ] fprettify
- [ ] zprint
- [ ] ocp-indent
- [ ] other: 

Bit Flip:
- [ ] bpfmt
- [ ] txtpbfmt
- [ ] ghokin
- [ ] Runic
- [ ] Verible
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 12 |
| filter | done | 134 |
| compare | done | 0 |
| escalate | done | 47 |
| merge | done | 8 |
| obvious | done | 22 |
| recall | done | 74 |
| dupes | done | 0 |
| links | done | 58 |
| precision | done | 17 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): sqruff, Eclipse code formatter, Scalariform, Brittany, JuliaFormatter, gnatpp, hackfmt.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/code-formatter.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:41 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): jq.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/code-formatter.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:18 UTC (Sonnet; precision check 8/10, second sample 7/10; flagged (stayed in the Inbox): gci (gci controls Go import ordering, not a general layout formatter; it only sorts imports, which is not layout rewriting in the sense of the spec.); terraform fmt (Subcommand of terraform; scope Out lists subcommands, though 'terraform's fmt subcommand as a program' appears in sub-kinds. Evidence is conform's terraform_fmt file name, a config id. Treated as an invocation, not a distinct named tool.); JSONA (mdsf line 'jsona' is a JSONA toolkit (TOML/JSON schema tool) with a formatter feature, but it is not primarily a code formatter; unsure, reject.); pug-beautify (No source evidence; from model memory only. Unsure it exists as a distinct named formatter (pug-beautify is an editor extension), so reject.); format-all (Emacs package that wraps other formatters; it dispatches to formatters rather than being one itself, so not a formatter of its own.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): beautifier.io -> js-beautify, Biome check -> Biome, Biome format -> Biome.
- Rejected to design/inbox-rejected/code-formatter.md: 30.
- Left for you in the Inbox: 113 (113 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:01 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): terraform fmt (Scope lists terraform's fmt subcommand as a program under build/config formatters, but Out excludes subcommands like 'cargo fmt'/'go fmt'. The evidence is the conform.nvim name terraform_fmt, a wrapper for the subcommand. Treat as a subcommand, not a named tool.))

- Accepted into their suggested tiers as (auto), no source names them (61): phpcbf, NArrange, PHP_Beautifier, Unibeautify, beancount-black, blacken-docs, blue, brunette, bsrefmt, c3fmt, cabal-gild, cabal-prettify, CSScomb, dartfmt, djade, dockfmt, erb-formatter, Floskell, haxe-formatter, hclfmt, hfmt, json5format, jsonpp, JuliaFormatter.jl, mbake, nasmfmt, nginx-config-formatter, nginxbeautifier, pindent, purty, pydocstringformatter, qmlfmt, formatR, refmt, Ruff, stylefmt, SuperHTML, templ, HTML Tidy, Topiary, verusfmt, vhdl-style-guide, VBSBeautifier, atsfmt, black-macchiato, hongdown, iStyle, jqfmt, kdoc-formatter, mh_style, phpStylist, BCPP, CSSTidy, Jalopy, JSPPP, Jindent, Poor Man's T-SQL Formatter, Tornado Async Transformer, conform.nvim, add-trailing-comma, phpCB.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/code-formatter.md: 7.
- Left for you in the Inbox: 61 (61 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:36 UTC (Sonnet; precision check 6/8; flagged (stayed in the Inbox): pug-beautify (No source evidence; from memory only. A pug-beautify npm/editor package exists but I am unsure it is a standalone named formatter, so not accepted.); Pretty Diff (Pretty Diff is a real tool (beautifier plus diff, Wikipedia article), but the evidence says the article may be a namesake; it is primarily a diff and minification tool, so the formatter fit is uncertain.))

- Accepted into their suggested tiers as (auto), no source names them (6): terraform fmt, dart format, deno fmt, sqlformat, Terragrunt hclfmt, OpenTofu fmt.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/code-formatter.md: 8.
- Left for you in the Inbox: 48 (48 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:09 UTC (Sonnet; its 39 unsure to Opus, which answered 39; precision check 8/10, second sample 7/8; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): XML Indent ('XML Indent' reads as a generic description rather than a clearly named tool, even though it appears on the awesome-code-formatters list. It is probably the generic name of a plugin or feature, so I reject it.); rumdl (rumdl is primarily a Markdown linter, though it has a fmt mode and appears in formatter lists. The scope excludes linters with autofix, so I judge it not a formatter.); dcm:format (This is a subcommand invocation of DCM (Dart Code Metrics), not a standalone tool name. Excluded as a subcommand.))

- Accepted into their suggested tiers as (auto), no source names them (15): pug-beautify, Atom Beautify, buf, format-all, gci, goimports-reviser, isort, Mago, reorder-python-imports, toml-sort, usort, xmllint, md-padding, shed, Pretty Diff.
- Folded into an existing answer as an alias (1): Gdtoolkit -> gdformat.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/code-formatter.md: 29.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:13 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): BSD indent, Rome, cb, pgindent.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/code-formatter.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:36 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): prettier-plugin-solidity (A Prettier plugin adding Solidity support, a binding of Prettier rather than a distinct formatter; evidence line is None.); @prettier/plugin-php (A plugin for Prettier (PHP support), not a separate formatter; binding of Prettier. Alias of prettier-plugin-php variants; evidence line is None.); dotnet format (A subcommand of the dotnet CLI, which the scope spec excludes (like cargo fmt, go fmt).))

- Accepted into their suggested tiers as (auto), no source names them (32): @prettier/plugin-ruby, @prettier/plugin-xml, ABAP Pretty Printer, ABAP cleaner, ApexSQL Refactor, CodeMaid, DelForEx, GNATformat, GRINDEF, GreatCode, Instant SQL Formatter, JEDI Code Format, MBeautifier, NEATER2, Polystyle, PythonTidy, SPAG, SQL Prompt, SQLinForm, Smart Indenter, XAML Styler, esformatter, formatter-maven-plugin, jsfmt, phptidy, prettier-plugin-apex, prettier-plugin-java, prettier-plugin-sh, prettier-plugin-svelte, prettier-plugin-toml, pxp, spring-javaformat.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/code-formatter.md: 4.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:37 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 8/10, second sample 7/8; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): prettier-plugin-solidity (A Prettier plugin adding Solidity support; it runs inside Prettier, so it is a binding of Prettier rather than its own kind. No source evidence.); @prettier/plugin-php (A plugin for Prettier (PHP support), not a standalone formatter; an alias/binding of Prettier. Evidence is only a model's memory.); SQL Pretty Printer (Generic descriptive phrase for many tools; it is not a single named formatter. The 'sqlpp' alias is not confirmed. The source line is empty ('None').))

- Accepted into their suggested tiers as (auto), no source names them (15): prettier-java, CockroachDB sqlfmt, DelForExp, HTML-CSS-JS Prettify, Jacobe, JsFormat, JxBeauty, PowerShell-Beautifier, SourceFormatX, SublimeAStyleFormatter, UniversalIndentGUI, VHDLFormatter, phpfmt, ruby-beautify, verilog-format.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/code-formatter.md: 1.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/code-formatter.md: 6.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
