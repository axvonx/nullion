# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: documentation.

## documentation-generator

44 candidates; 33 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Javadoc | 0 | 2 | 20 | 0.80 | npe | counts | off-by-one | — |
| Doxygen | 1 | 0 | 5 | 0.60 | off-by-one | judge | off-by-one | — |
| Sphinx | 63 | 0 | 4 | 0.60 | npe | counts | off-by-one | — |
| RDoc | 0 | 2 | 1 | 0.57 | heisenbug | judge | heisenbug | — |
| Haddock | 0 | 1 | 0 | 0.40 | womm | pin | race | — |
| NDoc | 0 | 0 | 3 | 0.34 | leak | judge | leak | — |
| MkDocs | 0 | 0 | 2 | 0.27 | off-by-one | judge | off-by-one | — |
| rustdoc ⚠ counts said heisenbug | 16 | 0 | 0 | 0.20 | npe | judge (override) | npe | — |
| YARD | 0 | 0 | 1 | 0.17 | npe | judge | npe | — |
| JSDoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| HeaderDoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Natural Docs | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| pdoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pydoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| phpDocumentor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ROBODoc | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Sandcastle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VBdocman | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| help2man ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| txt2man ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xmltoman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mandown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scdoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mdBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DITA Open Toolkit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DocFX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Imagix 4D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TestDox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noweb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Epydoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gtk-doc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Widdershins ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Redoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TypeDoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| godoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Docusaurus ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| VitePress ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Antora ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Docsify ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pod2man ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ronn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DocBook XSL stylesheets ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| makeinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pve-doc-generator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): rustdoc (counts said heisenbug, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## documentation-generator
_Name a documentation generator_

Works on my machine:
- [ ] Haddock
- [ ] Natural Docs
- [ ] ROBODoc
- [ ] Noweb
- [ ] other: 

Bit Flip:
- [ ] scdoc
- [ ] xmltoman
- [ ] VBdocman
- [ ] Imagix 4D
- [ ] TestDox
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 21 |
| harvest | done | 14 |
| filter | done | 59 |
| compare | done | 0 |
| escalate | done | 42 |
| merge | done | 9 |
| obvious | done | 16 |
| recall | failed | 59 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 02:57 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/documentation-generator.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (VBdocman; Haddock, Natural Docs, ROBODoc): the owner vets them
- scripts/bank/obvious-draft/documentation-generator.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 24, pass B kept 43 of 141 harvested lines |
| obvious coverage | PASS | 13/13 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: QuickBook (design/recall/documentation-generator-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 24/69 answers have a verified link (35%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 69 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 13 | 13 |
| Race condition | 17 | 17 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## documentation-generator
_Name a documentation generator_

Works on my machine:
- [ ] Haddock
- [ ] Natural Docs
- [ ] ROBODoc
- [ ] Noweb
- [ ] other: 

Bit Flip:
- [ ] scdoc
- [ ] xmltoman
- [ ] VBdocman
- [ ] Imagix 4D
- [ ] TestDox
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 21 |
| harvest | done | 14 |
| filter | done | 59 |
| compare | done | 0 |
| escalate | done | 42 |
| merge | done | 9 |
| obvious | done | 16 |
| recall | done | 8 |
| dupes | done | 0 |
| links | done | 27 |
| precision | done | 29 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): QuickBook (No source line supports it; judged from memory. QuickBook is Boost's documentation markup language, which converts to BoostBook (DocBook XML). The scope excludes formats and markup languages, so it is out. Race fits a Boost-specialist name.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/documentation-generator.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:09 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Scalar (The only evidence is a Wikipedia disambiguation page that may refer to a namesake, not an API documentation tool, and no source line names Scalar as a documentation generator. Because existence here rests on memory and the evidence does not confirm it, membership cannot be established. If it were kept, its tier would not be race; an API-spec renderer of this kind is closer to npe or leak.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/documentation-generator.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:18 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): perldoc (perldoc is a viewer for Perl documentation (POD), not a generator that builds documentation from source code. Its only evidence is a Comparison of documentation generators listing, but the tool displays existing docs. pod2man is the generator in the scope spec.))

- Accepted into their suggested tiers as (auto), no source names them (11): QuickBook, Scalar, apiDoc, ESDoc, Magidoc, SpectaQL, Swag, SwiftDoc, fpdoc, GraphDoc, GraphQLDocs.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/documentation-generator.md: 1.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:13 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): CWEB, perldoc, documentation.js, protoc-gen-doc.
- Folded into an existing answer as an alias (1): Maven Javadoc Plugin -> Javadoc.
- Rejected to design/inbox-rejected/documentation-generator.md: 2.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:35 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): dartdoc_modern (Appears to be a package/fork variant of dartdoc (the Dart documentation generator), not a distinct, commonly named tool; an alias of dartdoc. Listed on awesome-documentation, but the name is a variant of another answer.))

- Accepted into their suggested tiers as (auto), no source names them (1): Mkd.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/documentation-generator.md: 1.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:12 UTC (Sonnet; its 6 unsure to Opus, which answered 3; precision check 5/6; flagged (stayed in the Inbox): JDiff (Listed in Wikipedia's Documentation generators category, but JDiff only compares and reports differences between two Javadoc API versions; it does not build reference documentation from source comments. It is a diff tool, not a documentation generator in the scope's sense. Tier is plausible if it were kept.))

- Accepted into their suggested tiers as (auto), no source names them (5): NSwag, drf-yasg, dartdoc_modern, SourceKitten, xyd.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/documentation-generator.md: 3.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:23 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (22): ApiGen, Breathe, Codox, Compodoc, Ddoc, Doc++, Documenter.jl, Groc, HappyDoc, Hawkmoth, JSDuck, Kdoc, OCamldoc, PasDoc, QDoc, Scribble, VSdocman, Valadoc, appledoc, cldoc, gi-docgen, roxygen2.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/documentation-generator.md: 1.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:05 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): API Documenter, API Extractor, AutoGSDoc, DelphiCodeToDoc, Dgeni, DocFlex/Javadoc, Doctave, Docz, Literate.jl, Marginalia, React Styleguidist, Rocco, SassDoc, Shocco, Spectacle, Sphinx-Gallery, ansible-doctor, dumi, Handsdown, helm-docs, jsdoc-to-markdown, lazydocs, pkgdown, Portray, shdoc, terraform-docs.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/documentation-generator.md: 1.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:49 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): AutoDuck, Document! X, PlDoc, Puppet Strings, SourceDocs, Zensical, postgresql_autodoc, raml2html, tbls.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/documentation-generator.md: 2.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:19 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/documentation-generator.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
